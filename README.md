# Veloste

[Veloste](https://www.veloste.com/) is a Brisbane web design and development
studio creating custom websites, motion-led interfaces, and interactive 3D web
experiences.

## Website

- [Brisbane web developer services](https://www.veloste.com/web-developer-brisbane/)
- [Juniper Hotel website case study](https://www.veloste.com/case-studies/juniper-hotel/)
- [Golden Electrical website case study](https://www.veloste.com/case-studies/golden-electrical/)
- [Veloste.com website case study](https://www.veloste.com/case-studies/veloste/)
- [Free website brief builder for Brisbane businesses](https://www.veloste.com/resources/website-brief-brisbane/)
- [Contact Veloste](mailto:contact@veloste.com)

## Technology

The interactive homepage uses React, TypeScript, Vite, React Three Fiber, and
Three.js. Search-focused service, case-study, and resource routes are delivered
as lightweight semantic HTML with shared CSS.

## Local development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run build
npm run lint
npm run check:seo
```

The SEO audit checks canonical pages, titles, robots directives, structured
data syntax, sitemap coverage, internal links, consolidated legacy routes, and
the website-brief builder’s required behavior.


## Release

The [contact API](https://github.com/millerjack52/veloste-mailer) deploys separately on Vercel. Both forms accept the same success response. The static form enables Send after its handler attaches and offers email as a fallback.

Run `npm run check:contact` with the local mock SMTP transport before releasing. `npm run deploy` publishes the built site to GitHub Pages and waits for the public route checks. `npm run check:release` repeats those checks against the public site, or pass a local static server origin with `npm run check:release -- http://localhost:8000`.

The build includes a document-level Content Security Policy for GitHub Pages. The full response policy, including framing protection and MIME sniffing protection, is defined in `vercel.json` for deployments that use that host. While GitHub Pages serves the domain directly, those HTTP headers require a configurable proxy or hosting change.
