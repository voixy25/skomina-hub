# Agent Instructions — Skomina Hub

## Mandatory Blog Post Workflow (Never One-Shot)

NEVER one-shot a new blog post or a substantial rewrite of an existing post under `_blog/`. Every blog post MUST be written or revised collaboratively with the author:

1. **Interview First:** Before drafting or rewriting, interview the author to gather real personal experiences, concrete stories, specific technical opinions, real examples, and the intended reader. Never invent anecdotes, experiences, metrics, client claims, or generic textbook filler.
2. **Section-by-Section Loop:** Work through the post **one section at a time**. Propose or draft a single section, then wait for the author's review, factual corrections, and voice adjustments before moving to the next section.
3. **Four-Point Check on Every Section:**
   - **Accuracy & Compliance (ZPDZC-1):** Every fact, technical detail, and project description must be verified with the author. Keep all posts educational/personal — never publish commercial price lists, hourly rates, or unregistered business claims (collaboration is strictly via *študentska napotnica* for companies/s.p.-s).
   - **Author's Voice:** Direct, personal, grounded engineering prose in Slovenian with consistent **tikanje** (*ko naročaš*, *lahko preveriš sam*, *najdeš*), matching the style of `_blog/2026-12-15-prenova-spletne-strani-vina-skomina.md`.
   - **Humanizer:** Zero AI tells (no *not-X-but-Y* contrasts, no em/en dashes as sentence connectors, no bold-labeled bullet lists, no forced triads, no one-line closers, no AI buzzwords or sales language).
   - **`site-kit` Standards:** Comply with `sl-lint.mjs`, `copy-lint.mjs`, `docs/sl-lint-pravila.md`, and `docs/psihologija-strani.md` (Slovenian quotes `„…“`, decimal comma before `€`, space before `%`, spaced dates, no calques, direct sentence-1 FAQ answers).
4. **Build & Verify:** After editing `_blog/*.md`, run `npm run build` (`node _blog/build.mjs`), verify `<title>` (≤60 chars), `<meta description>` (≤155 chars), JSON-LD, `sitemap.xml`, `feed.xml`, and `site-kit` lints pass cleanly.
