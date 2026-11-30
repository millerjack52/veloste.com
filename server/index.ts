import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import type { CorsOptions } from 'cors';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { rateLimit } from 'express-rate-limit';

const app = express();
const PORT = Number(process.env.PORT || 3001);
const DEBUG_ENDPOINTS_ENABLED =
  process.env.ENABLE_DEBUG_ENDPOINTS === 'true' && process.env.NODE_ENV === 'development';

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});
app.use(express.json({ limit: '32kb' }));

const allowedOrigins = new Set(
  [
    'http://localhost:5173',
    'https://www.veloste.com',
    'https://veloste.com',
    ...(process.env.CORS_ORIGINS || '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
  ],
);

const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Not allowed by CORS'));
  },
  methods: ['POST', 'GET'],
};

app.use(cors(corsOptions));

// --- ENV GUARDS ---
const required = [
  'SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'MAIL_FROM', 'MAIL_TO'
] as const;

const missing = required.filter((k) => !process.env[k] || String(process.env[k]).trim() === '');
if (missing.length) {
  console.error('Missing required env vars:', missing);
  // fail fast: you can throw or keep running with errors; throwing is clearer
  throw new Error(`Missing required env vars: ${missing.join(', ')}`);
}

function maskEmail(email?: string) {
  if (!email) return '';
  const [u, d] = email.split('@');
  return d ? `${u.slice(0, 2)}***@${d}` : email;
}

type MailError = {
  message?: string;
  code?: string | number;
  response?: string;
  responseCode?: number;
  command?: string;
};

function asMailError(err: unknown): MailError {
  if (err && typeof err === 'object') return err as MailError;
  if (typeof err === 'string') return { message: err };
  return {};
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return char;
    }
  });
}

const schema = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(100).regex(/^[^\r\n]+$/, 'Enter a single-line name'),
  email: z.string().trim().max(254).email('Enter a valid email'),
  message: z.string().trim().min(5, 'Message must be at least 5 characters').max(5000),
});

function createTransport() {
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST!,      // MUST be set; otherwise fallback is localhost
    port,
    secure: port === 465,              // SSL for 465; STARTTLS for 587
    auth: { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASS! },
    requireTLS: port !== 465,          // require STARTTLS on every non-TLS port
  });
}

if (DEBUG_ENDPOINTS_ENABLED) {
  // --- DEBUG: env snapshot (non-sensitive) ---
  app.get('/api/_env', (_req, res) => {
    res.json({
      PORT,
      SMTP_HOST: process.env.SMTP_HOST,
      SMTP_PORT: process.env.SMTP_PORT,
      SMTP_USER: maskEmail(process.env.SMTP_USER),
      MAIL_FROM: process.env.MAIL_FROM,
      MAIL_TO: process.env.MAIL_TO,
    });
  });

  // --- DEBUG: nodemailer verify ---
  app.get('/api/_verify', async (_req, res) => {
    try {
      const t = createTransport();
      const ok = await t.verify();
      res.json({ ok, host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT) });
    } catch (err: unknown) {
      const mailError = asMailError(err);
      res.status(400).json({
        error: mailError.message || 'verify failed',
        code: mailError.code,
        response: mailError.response,
        hostTried: process.env.SMTP_HOST,
        portTried: Number(process.env.SMTP_PORT),
      });
    }
  });
}

const contactLimit = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Please wait before sending another message.' },
});

app.post('/api/contact', (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid input' });
  req.body = parsed.data;
  next();
}, contactLimit, async (req, res) => {
  try {
    const { name, email, message } = req.body as z.infer<typeof schema>;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const transporter = createTransport();

    await transporter.sendMail({
      from: process.env.MAIL_FROM!,  // must be your Zoho user or a verified sender
      to: process.env.MAIL_TO!,
      replyTo: { name, address: email },
      subject: `Veloste contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${safeName}</p>
             <p><strong>Email:</strong> ${safeEmail}</p>
             <p style="white-space:pre-wrap">${safeMessage}</p>`,
    });

    res.status(200).json({ ok: true });
  } catch {
    // Provider errors can contain addresses or message content. Keep them out
    // of public responses and ordinary application logs.
    console.error('Contact email delivery failed');
    return res.status(502).json({
      error: 'Unable to send message. Please try again or email contact@veloste.com.',
    });
  }
});

// Express's default development error page can expose request/parser details.
app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (res.headersSent) return next(err);
  const status = typeof err === 'object' && err !== null && 'status' in err ? err.status : undefined;
  res.status(status === 413 ? 413 : 400).json({ error: status === 413 ? 'Message is too large.' : 'Invalid request.' });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
