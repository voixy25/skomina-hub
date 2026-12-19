import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';

const site = 'https://skomina.si';
const email = 'domen@skomina.si';
const read = file => readFileSync(file, 'utf8');
const layout = read('_blog/layout.html');
const home = read('index.html');
const region = /(<!-- posts:start -->)[\s\S]*?(<!-- posts:end -->)/;
if (!region.test(home)) throw new Error('V index.html manjkata oznaki posts:start in posts:end.');

function escape(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function escapeXml(text) {
  return escape(text).replaceAll("'", '&apos;');
}

function parseIsoDate(iso, label, file) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new Error(`${file}: neveljaven ${label} (${iso}).`);
  }
  const day = new Date(`${iso}T00:00:00Z`);
  if (!Number.isFinite(day.getTime()) || !day.toISOString().startsWith(iso)) {
    throw new Error(`${file}: neveljaven ${label} (${iso}).`);
  }
  return day;
}

function formatSlDate(day) {
  return `${day.getUTCDate()}. ${day.getUTCMonth() + 1}. ${day.getUTCFullYear()}`;
}

function stripQuotes(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed
      .slice(1, -1)
      .replaceAll('\\"', '"')
      .replaceAll("\\'", "'");
  }
  return trimmed;
}

function parseFrontmatter(source, file) {
  if (!source.startsWith('---\n')) {
    return { meta: {}, markdown: source };
  }
  const endMatch = /\n---(?:\n|$)/.exec(source.slice(4));
  if (!endMatch) {
    throw new Error(`${file}: nezaključen YAML frontmatter.`);
  }
  const rawMeta = source.slice(4, 4 + endMatch.index);
  const markdown = source.slice(4 + endMatch.index + endMatch[0].length).trimStart();
  const meta = {};
  const lines = rawMeta.split('\n');
  let activeListKey = null;
  let activeFaqItem = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    if (activeListKey === 'faq') {
      const faqStart = /^\s*-\s+(q|question|a|answer):\s*(.*)$/.exec(line);
      if (faqStart) {
        if (faqStart[1] === 'q' || faqStart[1] === 'question') {
          activeFaqItem = { q: stripQuotes(faqStart[2]), a: '' };
          meta.faq.push(activeFaqItem);
        } else if (activeFaqItem) {
          activeFaqItem.a = stripQuotes(faqStart[2]);
        } else {
          throw new Error(`${file}: odgovor v faq: mora slediti vprašanju.`);
        }
        continue;
      }
      const faqProp = /^\s+(q|question|a|answer):\s*(.*)$/.exec(line);
      if (faqProp && activeFaqItem) {
        const key = faqProp[1] === 'q' || faqProp[1] === 'question' ? 'q' : 'a';
        activeFaqItem[key] = stripQuotes(faqProp[2]);
        continue;
      }
      throw new Error(`${file}: neveljavna vrstica v faq: ${line}`);
    }

    const listItem = /^\s*-\s+(.+)$/.exec(line);
    if (listItem && activeListKey && Array.isArray(meta[activeListKey])) {
      meta[activeListKey].push(stripQuotes(listItem[1]));
      continue;
    }

    const kv = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line);
    if (!kv) {
      throw new Error(`${file}: neveljavna vrstica v frontmatterju: ${line}`);
    }
    const [, key, rawValue] = kv;
    activeFaqItem = null;

    if (key === 'faq') {
      meta.faq = [];
      activeListKey = 'faq';
      continue;
    }

    if (key === 'keywords') {
      if (!rawValue) {
        meta.keywords = [];
        activeListKey = 'keywords';
      } else if (rawValue.startsWith('[') && rawValue.endsWith(']')) {
        meta.keywords = rawValue
          .slice(1, -1)
          .split(',')
          .map(item => stripQuotes(item))
          .filter(Boolean);
        activeListKey = null;
      } else {
        meta.keywords = rawValue
          .split(',')
          .map(item => stripQuotes(item))
          .filter(Boolean);
        activeListKey = null;
      }
      continue;
    }

    activeListKey = null;
    meta[key] = stripQuotes(rawValue);
  }

  return { meta, markdown };
}

function stripMarkdownForText(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/www\.\S+/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_~>#|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function countProseWords(lead, body) {
  const cleaned = `${lead}\n${body}`
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, (_, code) => {
      const trimmed = code.trim();
      if (/^(?:\/|https?:\/\/|www\.)/.test(trimmed)) return ' ';
      return ` ${trimmed.replace(/[<>]/g, ' ')} `;
    })
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/www\.\S+/g, ' ')
    .replace(/^\|?(?:\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}(?:#{1,6}|>|[-*+]|\d+\.)\s+/gm, ' ')
    .replace(/[*_~`|]/g, ' ');
  return cleaned
    .trim()
    .split(/\s+/)
    .filter(token => /[\p{L}\p{N}]/u.test(token)).length;
}

function extractFaqFromBody(body) {
  const faqHeading = /^##\s+Pogosta vprašanja\s*$/im.exec(body);
  if (!faqHeading) return [];
  const afterHeading = body.slice(faqHeading.index + faqHeading[0].length);
  const nextSection = /\n(?:##\s+|(?:---|\*\*\*|___)\s*$)/m.exec(afterHeading);
  const sectionBody = nextSection ? afterHeading.slice(0, nextSection.index) : afterHeading;
  const items = [];
  const qRegex = /^###\s+([^\n]+)\n+([\s\S]*?)(?=\n###\s+|$)/gm;
  let match;
  while ((match = qRegex.exec(sectionBody.trim())) !== null) {
    const q = stripMarkdownForText(match[1]);
    const a = stripMarkdownForText(match[2]);
    if (q && a) items.push({ q, a });
  }
  return items;
}

const marker = '<!doctype html>\n<!-- Generated by _blog/build.mjs -->';
const posts = [];
const slugs = new Set();

for (const file of readdirSync('_blog').sort().reverse()) {
  const match = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(file);
  if (!match) continue;
  const [, date, slug] = match;
  const day = parseIsoDate(date, 'datum objave', file);
  if (slugs.has(slug)) throw new Error(`${file}: naslov /blog/${slug}/ je že v uporabi.`);
  slugs.add(slug);

  const rawSource = read('_blog/' + file).trim().replaceAll('\r\n', '\n');
  const { meta, markdown } = parseFrontmatter(rawSource, file);
  const parts = /^# ([^\n]+)\n\n+([^\n]+)\n\n+([\s\S]+)$/.exec(markdown);
  if (!parts) throw new Error(`${file}: loči naslov, uvod in besedilo s praznimi vrsticami.`);
  const [, title, lead, body] = parts;

  const updated = meta.updated || date;
  const updatedDay = parseIsoDate(updated, 'datum posodobitve', file);
  if (updatedDay.getTime() < day.getTime()) {
    throw new Error(`${file}: datum posodobitve (${updated}) je starejši od datuma objave (${date}).`);
  }

  const time = `<time datetime="${date}">${formatSlDate(day)}</time>`;
  const updatedTime = updated !== date
    ? `<time datetime="${updated}">${formatSlDate(updatedDay)}</time>`
    : '';
  const wordCount = countProseWords(lead, body);
  const rawDocTitle = meta.seoTitle || `${title} · Domen Skomina`;
  if (rawDocTitle.length > 60) {
    console.warn(`Opozorilo (${file}): <title> presega 60 znakov (${rawDocTitle.length}): "${rawDocTitle}"`);
  }

  const faq = Array.isArray(meta.faq) && meta.faq.length
    ? meta.faq.filter(item => item.q && item.a)
    : extractFaqFromBody(body);

  const parsedHtml = marked
    .parse(body)
    .replace(/<table>[\s\S]*?<\/table>/g, table => `<div class="table-wrap">${table}</div>`);

  posts.push({
    slug,
    date,
    updated,
    time,
    updatedTime,
    wordCount,
    path: `/blog/${slug}/`,
    rawTitle: title,
    rawLead: lead,
    rawDocTitle,
    docTitle: escape(rawDocTitle),
    title: escape(title),
    lead: escape(lead),
    section: meta.section || 'Spletni razvoj',
    keywords: Array.isArray(meta.keywords) ? meta.keywords : [],
    faq,
    html: parsedHtml
  });
}

function list(items, heading) {
  if (!items.length) return '<p>Trenutno ni objav.</p>';
  const entries = items.map(post => `    <a class="entry" href="${post.path}">
      ${post.time}
      <div><${heading}>${post.title}</${heading}><p>${post.lead}</p></div>
      <span aria-hidden="true">↗</span>
    </a>`);
  return `<div class="posts">\n${entries.join('\n')}\n  </div>`;
}

function jsonLd(data) {
  return `\n  <script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;
}

function page(path, docTitle, description, main, type = 'website', headExtra = '') {
  const values = { url: site + path, docTitle, description, main, type, headExtra };
  const output = layout.replace(/{{(\w+)}}/g, (_, key) => values[key]);
  mkdirSync('.' + path, { recursive: true });
  writeFileSync('.' + path + 'index.html', output);
}

// Validate every destination before replacing any pages.
for (const path of ['/blog/', ...posts.map(post => post.path)]) {
  const output = '.' + path + 'index.html';
  if (existsSync(output) && !read(output).startsWith(marker)) {
    throw new Error(output + ' ni ustvaril generator bloga. Izberi drug naslov.');
  }
}

const postCta = `<section class="cta" aria-label="Kontakt">
      <p>Imaš vprašanje o tem zapisu? Piši mi na ${email}. Če te zanima sodelovanje, lahko delam prek študentske napotnice.</p>
      <div class="links">
        <a class="primary" href="mailto:${email}">Napiši mi
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
        </a>
        <a href="https://portfolio.skomina.si/">Ogled portfolia ↗</a>
      </div>
    </section>`;
const personRef = { '@type': 'Person', '@id': `${site}/#person`, name: 'Domen Skomina', url: `${site}/` };
const blogDesc = 'Pišem o tem, kako sem prenovil spletno stran naše kleti, kaj pripraviti pred izdelavo strani in kako jo najdejo iskalniki.';
const blogDocTitle = 'Blog o spletnem razvoju, SEO in GEO · Domen Skomina';

page('/blog/', escape(blogDocTitle), escape(blogDesc),
  `<main id="main" class="wrap archive">
    <nav class="breadcrumbs" aria-label="Drobtinice">
      <a href="/">Domov</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Blog</span>
    </nav>
    <h1>Blog</h1>
    ${list(posts, 'h2')}
  </main>`,
  'website',
  jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${site}/blog/#blog`,
        url: `${site}/blog/`,
        name: 'Blog · Domen Skomina',
        description: blogDesc,
        inLanguage: 'sl',
        author: personRef,
        blogPost: posts.map(post => ({
          '@type': 'BlogPosting',
          '@id': `${site}${post.path}#article`,
          url: `${site}${post.path}`,
          headline: post.rawTitle,
          datePublished: post.date,
          dateModified: post.updated
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Domov', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site}/blog/` }
        ]
      }
    ]
  }));

for (const post of posts) {
  const postUrl = site + post.path;
  const articleNode = {
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
    headline: post.rawTitle,
    description: post.rawLead,
    datePublished: post.date,
    dateModified: post.updated,
    inLanguage: 'sl',
    articleSection: post.section,
    ...(post.keywords.length ? { keywords: post.keywords } : {}),
    wordCount: post.wordCount,
    image: {
      '@type': 'ImageObject',
      url: `${site}/og.png?v=20261214d`,
      width: 1200,
      height: 630
    },
    author: personRef,
    publisher: { '@id': `${site}/#person` }
  };

  const graph = [
    articleNode,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Domov', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site}/blog/` },
        { '@type': 'ListItem', position: 3, name: post.rawTitle, item: postUrl }
      ]
    }
  ];

  if (post.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${postUrl}#faq`,
      mainEntity: post.faq.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  }

  const articleMeta = `\n  <meta property="article:published_time" content="${post.date}">\n  <meta property="article:modified_time" content="${post.updated}">\n  <meta property="article:author" content="Domen Skomina">` +
    jsonLd({ '@context': 'https://schema.org', '@graph': graph });

  const datesHtml = post.updatedTime
    ? `<span>Objavljeno: ${post.time}</span>\n            <span class="meta-sep" aria-hidden="true">·</span>\n            <span>Posodobljeno: ${post.updatedTime}</span>`
    : `<span>Objavljeno: ${post.time}</span>`;

  page(post.path, post.docTitle, post.lead, `<main id="main" class="wrap reading">
    <nav class="breadcrumbs" aria-label="Drobtinice">
      <a href="/">Domov</a>
      <span aria-hidden="true">/</span>
      <a href="/blog/">Blog</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${post.title}</span>
    </nav>
    <article>
      <div class="post-meta">
        <div class="post-dates">
          ${datesHtml}
        </div>
        <p class="post-author">Avtor: <a href="/#o-meni">Domen Skomina</a>, študent računalništva na UL FRI</p>
      </div>
      <h1>${post.title}</h1>
      <p class="lead">${post.lead}</p>
      ${post.html}
    </article>
    ${postCta}
  </main>`, 'article', articleMeta);
}

writeFileSync('index.html', home.replace(region, (_, start, end) =>
  `${start}\n  ${list(posts.slice(0, 3), 'h3')}\n  ${end}`));

const latestDate = posts.reduce((max, post) => (post.updated > max ? post.updated : max), '') || undefined;
const profileUpdated = '2026-12-19';
const sitemapEntries = [
  { path: '/', lastmod: latestDate > profileUpdated ? latestDate : profileUpdated },
  { path: '/blog/', lastmod: latestDate },
  ...posts.map(post => ({ path: post.path, lastmod: post.updated }))
];
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(({ path, lastmod }) => `  <url><loc>${site}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);

const latestRfc822 = latestDate ? new Date(`${latestDate}T08:00:00Z`).toUTCString() : new Date().toUTCString();
const rssItems = posts.map(post => {
  const link = `${site}${post.path}`;
  const pubDate = new Date(`${post.date}T08:00:00Z`).toUTCString();
  return `    <item>
      <title>${escapeXml(post.rawTitle)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.rawLead)}</description>
    </item>`;
}).join('\n');

writeFileSync('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Domen Skomina · Blog</title>
    <link>${site}/blog/</link>
    <description>${escapeXml(blogDesc)}</description>
    <language>sl</language>
    <lastBuildDate>${latestRfc822}</lastBuildDate>
    <atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml"/>
${rssItems}
  </channel>
</rss>
`);

// Remove only generated pages whose Markdown source has been renamed or removed.
for (const entry of readdirSync('blog', { withFileTypes: true })) {
  if (!entry.isDirectory() || slugs.has(entry.name)) continue;
  const output = `blog/${entry.name}/index.html`;
  if (existsSync(output) && read(output).startsWith(marker)) {
    unlinkSync(output);
  }
}
