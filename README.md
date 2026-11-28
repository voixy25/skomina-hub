# skomina.si

Personal home page of Domen Skomina: a short introduction, a link to the portfolio and contact details, in Slovenian with an English toggle. The background is a glass prism that splits light.

**Live:** https://skomina.si

## Stack

- HTML with inline CSS and vanilla JavaScript, no build step
- WebGL2 and Canvas 2D in plain ES modules, no JavaScript dependencies
- Geist, Geist Mono and Newsreader from Google Fonts

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000. A server is required because the prism is loaded as ES modules.

## Structure

- `index.html` - content, styles, meta tags and JSON-LD
- `js/hub.js` - language toggle and email copy button
- `js/prism/` - prism and light rendering
- `og.png` - social sharing image
- `404.html`, `robots.txt`, `sitemap.xml`, `CNAME`

Slovenian text appears both in `index.html` and in `js/hub.js`. Change both. `js/hub.js` is cache-busted with a manual `?v=` string in `index.html`.

## Deploy

GitHub Pages publishes the `main` branch to the domain in `CNAME`. A push to `main` goes live. GitHub Pages does not apply the `_headers` file.

## Credits

Most of the prism rendering is ported from [vercel-labs/vgpu](https://github.com/vercel-labs/vgpu) (MIT License, Copyright (c) Vercel, Inc.). See `js/prism/LICENSE-vgpu`.
