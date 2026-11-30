import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");

const pages = [
  {
    path: "index.html",
    canonical: "https://www.veloste.com/",
    title: "Veloste | Custom Web Design Studio in Brisbane",
  },
  {
    path: "web-developer-brisbane/index.html",
    canonical: "https://www.veloste.com/web-developer-brisbane/",
    title: "Web Developer Brisbane | Custom Websites by Veloste",
    minWords: 1200,
  },
  {
    path: "case-studies/juniper-hotel/index.html",
    canonical: "https://www.veloste.com/case-studies/juniper-hotel/",
    title: "Juniper Hotel Website Case Study | Veloste",
    minWords: 650,
  },
  {
    path: "case-studies/golden-electrical/index.html",
    canonical: "https://www.veloste.com/case-studies/golden-electrical/",
    title: "Golden Electrical Website Case Study | Veloste",
    minWords: 650,
  },
  {
    path: "case-studies/veloste/index.html",
    canonical: "https://www.veloste.com/case-studies/veloste/",
    title: "Veloste.com Website Case Study | Veloste",
    minWords: 650,
  },
  {
    path: "resources/website-brief-brisbane/index.html",
    canonical: "https://www.veloste.com/resources/website-brief-brisbane/",
    title: "Free Website Brief Template for Brisbane Businesses | Veloste",
    minWords: 900,
  },
  {
    path: "privacy/index.html",
    canonical: "https://www.veloste.com/privacy/",
    title: "Privacy Policy | Veloste",
  },
  {
    path: "terms/index.html",
    canonical: "https://www.veloste.com/terms/",
    title: "Website Terms | Veloste",
  },
  {
    path: "accessibility/index.html",
    canonical: "https://www.veloste.com/accessibility/",
    title: "Accessibility | Veloste",
  },
];

const errors = [];
const pageDocuments = new Map();

const removedPreviews = [
  'banff-culture-collection', 'banff-preview', 'banff-preview-v3',
  'goldenelectric-preview', 'uptown-workroom',
];
for (const directory of removedPreviews) {
  if (existsSync(resolve(dist, directory))) {
    errors.push(`Removed preview must not be published: ${directory}`);
  }
}

function textContent(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

for (const page of pages) {
  const file = resolve(dist, page.path);
  if (!existsSync(file)) {
    errors.push(`${page.path}: missing from dist`);
    continue;
  }

  const html = readFileSync(file, "utf8");
  pageDocuments.set(page.path, html);
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const canonical = html.match(
    /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i,
  )?.[1];
  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  const robots = html.match(
    /<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i,
  )?.[1];

  if (title !== page.title) {
    errors.push(`${page.path}: unexpected title "${title ?? "missing"}"`);
  }
  if (canonical !== page.canonical) {
    errors.push(`${page.path}: unexpected canonical "${canonical ?? "missing"}"`);
  }
  if (h1Count !== 1) {
    errors.push(`${page.path}: expected 1 H1, found ${h1Count}`);
  }
  if (!robots?.includes("index") || !robots.includes("follow")) {
    errors.push(`${page.path}: expected index, follow robots directive`);
  }

  if (page.minWords) {
    const words = textContent(html).split(/\s+/).filter(Boolean).length;
    if (words < page.minWords) {
      errors.push(`${page.path}: expected at least ${page.minWords} visible words, found ${words}`);
    }
  }

  const jsonLdBlocks = [
    ...html.matchAll(
      /<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi,
    ),
  ];
  for (const [index, match] of jsonLdBlocks.entries()) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      errors.push(`${page.path}: invalid JSON-LD block ${index + 1} (${error.message})`);
    }
  }
}

const sitemapFile = resolve(dist, "sitemap.xml");
if (!existsSync(sitemapFile)) {
  errors.push("sitemap.xml: missing from dist");
} else {
  const sitemap = readFileSync(sitemapFile, "utf8");
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );

  for (const pathname of locations) {
    const relative = pathname === "/" ? "index.html" : `${pathname.slice(1)}index.html`;
    if (!existsSync(resolve(dist, relative))) {
      errors.push(`sitemap.xml: ${pathname} does not resolve to ${relative}`);
    }
  }

  const expectedLocations = pages.map((page) => new URL(page.canonical).pathname);
  for (const pathname of expectedLocations) {
    if (!locations.includes(pathname)) {
      errors.push(`sitemap.xml: missing canonical page ${pathname}`);
    }
  }
  for (const pathname of locations) {
    if (!expectedLocations.includes(pathname)) {
      errors.push(`sitemap.xml: unexpected indexable URL ${pathname}`);
    }
  }
}

const titles = pages.map((page) => page.title);
if (new Set(titles).size !== titles.length) {
  errors.push("canonical pages must not share duplicate titles");
}

for (const page of pages) {
  const html = pageDocuments.get(page.path);
  if (!html) continue;

  const hrefs = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)].map(
    (match) => match[1],
  );

  for (const href of hrefs) {
    if (
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("javascript:")
    ) {
      continue;
    }

    const destination = new URL(href, page.canonical);
    if (destination.hostname !== "www.veloste.com") continue;

    const pathname = destination.pathname;
    const relative =
      pathname === "/"
        ? "index.html"
        : pathname.endsWith("/")
          ? `${pathname.slice(1)}index.html`
          : pathname.slice(1);
    if (!existsSync(resolve(dist, relative))) {
      errors.push(`${page.path}: broken internal link ${href}`);
    }
  }
}

const targetPath = "web-developer-brisbane/index.html";
const targetHtml = pageDocuments.get(targetPath) ?? "";
if (!targetHtml.includes('href="/resources/website-brief-brisbane/"')) {
  errors.push(`${targetPath}: must link to the Brisbane website brief resource`);
}

for (const supportingPath of [
  "case-studies/juniper-hotel/index.html",
  "case-studies/golden-electrical/index.html",
  "case-studies/veloste/index.html",
  "resources/website-brief-brisbane/index.html",
]) {
  const html = pageDocuments.get(supportingPath) ?? "";
  if (!html.includes('href="/web-developer-brisbane/"')) {
    errors.push(`${supportingPath}: must link to the primary Brisbane service page`);
  }
}

const resourceScript = resolve(
  dist,
  "resources/website-brief-brisbane/brief-builder.js",
);
if (!existsSync(resourceScript)) {
  errors.push("website brief builder: missing brief-builder.js");
} else {
  const source = readFileSync(resourceScript, "utf8");
  for (const behavior of ["navigator.clipboard.writeText", "window.print", "form.addEventListener"]) {
    if (!source.includes(behavior)) {
      errors.push(`website brief builder: missing expected behavior ${behavior}`);
    }
  }
}

const resourceHtml =
  pageDocuments.get("resources/website-brief-brisbane/index.html") ?? "";
if (
  !resourceHtml.includes(
    'src="/resources/website-brief-brisbane/brief-builder.js"',
  ) ||
  !resourceHtml.includes("<noscript>")
) {
  errors.push("website brief builder: missing script reference or no-JavaScript guidance");
}

for (const [oldPage, destination] of [
  ["service-areas/calgary-region/index.html", "/web-developer-brisbane/"],
  ["web-developer-calgary/index.html", "/web-developer-brisbane/"],
  ["resources/website-brief-calgary/index.html", "/resources/website-brief-brisbane/"],
]) {
  const file = resolve(dist, oldPage);
  const redirect = existsSync(file) ? readFileSync(file, "utf8") : "";
  if (!redirect.includes('content="noindex, follow"') ||
      !redirect.includes(`href="https://www.veloste.com${destination}"`) ||
      !redirect.includes(`content="0; url=${destination}"`)) {
    errors.push(`${oldPage}: missing redirect to ${destination}`);
  }
}

const home = pageDocuments.get("index.html") ?? "";
if (/<link[^>]+(?:three-|drei-|r3f-|vstar\.glb)/i.test(home)) {
  errors.push("The static homepage must not preload the optional 3D scene.");
}

const retiredProjectFiles = [
  "case-studies/uptown-workroom/index.html",
  "uptown-workroom/index.html",
  "uptown-workroom/assets/images/UWLogo.html",
];
for (const relative of retiredProjectFiles) {
  const file = resolve(dist, relative);
  if (existsSync(file)) {
    const html = readFileSync(file, "utf8");
    if (!/name=["']robots["'][^>]+noindex/i.test(html)) {
      errors.push(`${relative}: retired project page must remain noindex`);
    }
    if (/rel=["']canonical["']/i.test(html) || /http-equiv=["']refresh["']/i.test(html)) {
      errors.push(`${relative}: unrelated retired project must not canonicalize or redirect`);
    }
  }
}

for (const [relative, html] of pageDocuments.entries()) {
  if (/href=["'][^"']*uptown-workroom/i.test(html)) {
    errors.push(`${relative}: canonical pages must not link to the retired Uptown project`);
  }
}

const caseStudies = [
  {
    path: "case-studies/juniper-hotel/index.html",
    url: "https://www.veloste.com/case-studies/juniper-hotel/",
    assets: [
      "case-studies/juniper-hotel/assets/juniper-hero.webp",
      "case-studies/juniper-hotel/assets/juniper-deluxe-king.webp",
      "case-studies/juniper-hotel/assets/juniper-patio.webp",
    ],
  },
  {
    path: "case-studies/golden-electrical/index.html",
    url: "https://www.veloste.com/case-studies/golden-electrical/",
    assets: [
      "case-studies/golden-electrical/assets/ge-home-hero.webp",
      "case-studies/golden-electrical/assets/ge-home-panels.webp",
      "case-studies/golden-electrical/assets/ge-contact-form.webp",
    ],
  },
  {
    path: "case-studies/veloste/index.html",
    url: "https://www.veloste.com/case-studies/veloste/",
    assets: [
      "case-studies/veloste/assets/veloste-landing.webp",
      "case-studies/veloste/assets/veloste-flood.webp",
      "case-studies/veloste/assets/veloste-star-detail.webp",
      "case-studies/veloste/assets/veloste-blender.webp",
      "case-studies/veloste/assets/veloste-normal-map.webp",
      "case-studies/veloste/assets/veloste-about.webp",
      "case-studies/veloste/assets/veloste-work.webp",
      "case-studies/veloste/assets/veloste-mobile.webp",
    ],
  },
];

for (const study of caseStudies) {
  const html = pageDocuments.get(study.path) ?? "";
  if (
    !html.includes(`<meta property="og:url" content="${study.url}"`) ||
    !html.includes(`"url": "${study.url}"`) ||
    !html.includes(`"item": "${study.url}"`)
  ) {
    errors.push(`${study.path}: Open Graph, Article, or breadcrumb URL is stale`);
  }

  for (const relative of study.assets) {
    if (!existsSync(resolve(dist, relative))) {
      errors.push(`${study.path}: missing project asset ${relative}`);
    }
  }
}

if (errors.length) {
  console.error(`SEO audit failed:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

console.log(`SEO audit passed for ${pages.length} canonical pages.`);
