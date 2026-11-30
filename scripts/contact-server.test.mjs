import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';

// Exercise the HTTP boundary with a fake transport: no real SMTP connection,
// credentials, customer data, or outgoing messages are used.
const reservation = createServer();
reservation.listen(0, '127.0.0.1');
await once(reservation, 'listening');
const port = reservation.address().port;
await new Promise((resolve) => reservation.close(resolve));
const child = spawn(process.execPath, ['--import', 'tsx', '--input-type=module', '-e', `
  import assert from 'node:assert/strict';
  import nodemailer from 'nodemailer';
  nodemailer.createTransport = () => ({
    async sendMail(mail) {
      if (mail.text.includes('simulate-failure')) {
        throw new Error('PRIVATE SMTP RESPONSE private@example.test');
      }
      assert.equal(mail.replyTo.address, 'person@example.test');
      assert.ok(mail.html.includes('&lt;script&gt;'));
      assert.ok(!mail.html.includes('<script>'));
      assert.ok(!mail.text.includes('private-extra-field'));
      return { messageId: 'test-only' };
    }
  });
  await import('./server/index.ts');
`], {
  cwd: new URL('..', import.meta.url),
  env: { ...process.env, PORT: String(port), NODE_ENV: 'production', ENABLE_DEBUG_ENDPOINTS: 'true',
    SMTP_HOST: '127.0.0.1', SMTP_PORT: '1', SMTP_USER: 'test', SMTP_PASS: 'test',
    MAIL_FROM: 'test@example.test', MAIL_TO: 'inbox@example.test' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let logs = '';
child.stdout.on('data', (value) => { logs += value; });
child.stderr.on('data', (value) => { logs += value; });
const base = `http://127.0.0.1:${port}`;
const send = (body, origin = 'https://www.veloste.com') => fetch(`${base}/api/contact`, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin },
  body: typeof body === 'string' ? body : JSON.stringify(body),
});
try {
  for (let attempt = 0; ; attempt++) {
    try { await fetch(base); break; } catch {
      if (attempt >= 300 || child.exitCode !== null) throw new Error(`Test server failed to start: ${logs}`);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  for (const route of ['_env', '_verify']) {
    assert.equal((await fetch(`${base}/api/${route}`)).status, 404);
  }
  const valid = { name: 'A', email: 'person@example.test', message: 'A <script>project</script>' };
  const ok = await send({ ...valid, ignored: 'private-extra-field' });
  assert.equal(ok.status, 200);
  assert.deepEqual(await ok.json(), { ok: true });
  assert.equal(ok.headers.get('cache-control'), 'no-store');
  assert.equal(ok.headers.get('x-powered-by'), null);
  assert.equal(ok.headers.get('access-control-allow-origin'), 'https://www.veloste.com');
  for (const body of [
    { ...valid, name: ' ' }, { ...valid, name: 'a'.repeat(101) },
    { ...valid, name: 'Header\r\nInjection' }, { ...valid, email: 'invalid' },
    { ...valid, message: 'a'.repeat(5001) }, { ...valid, message: '    ' }, '{invalid-json',
  ]) {
    const response = await send(body);
    assert.equal(response.status, 400);
    assert.match(response.headers.get('content-type'), /application\/json/);
  }
  assert.equal((await send({ ...valid, message: 'x'.repeat(40000) })).status, 413);
  const forbidden = await send(valid, 'https://untrusted.example');
  assert.equal(forbidden.status, 400);
  assert.equal(forbidden.headers.get('access-control-allow-origin'), null);
  const failed = await send({ ...valid, message: 'simulate-failure' });
  assert.equal(failed.status, 502);
  const error = await failed.text();
  assert.ok(!error.includes('PRIVATE') && !error.includes('private@example.test'));
  assert.ok(!logs.includes('PRIVATE') && !logs.includes('private@example.test'));
  for (let i = 0; i < 3; i++) assert.equal((await send(valid)).status, 200);
  const limited = await send(valid);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('retry-after')) > 0);
  console.log('Contact API checks passed: rate limiting, validation, output escaping, CORS, privacy-safe errors, no caching, production debug disabled.');
} finally {
  child.kill();
  if (child.exitCode === null) await once(child, 'exit');
}
