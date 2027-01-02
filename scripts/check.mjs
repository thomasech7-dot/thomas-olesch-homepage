import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('dist');
const files = [];
const canonicalOrigin = 'https://thomasoleschcopywriting.de';
const legacyOrigin = 'https://thomas-olesch-homepage.vercel.app';
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p); else files.push(p);
  }
}
await walk(root);
let references = 0;
const fail = [];
for (const file of files.filter(f => f.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  if (html.includes(legacyOrigin)) fail.push(`${file}: legacy Vercel URL remains`);
  if (html.includes('rel="canonical"') && !html.includes(`rel="canonical" href="${canonicalOrigin}`)) fail.push(`${file}: canonical URL does not use the custom domain`);
  if ((html.match(/<h1[ >]/g)||[]).length !== 1) fail.push(`${file}: expected one h1`);
  if (!html.includes('lang="de"') || !html.includes('name="viewport"')) fail.push(`${file}: language or viewport missing`);
  for (const [,json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { fail.push(`${file}: invalid structured data`); }
  }
  for (const [,attrs] of html.matchAll(/<img ([^>]+)>/g)) {
    if (!/alt="[^"]*"/.test(attrs)||!attrs.includes('width=')||!attrs.includes('height=')) fail.push(`${file}: image accessibility/dimensions missing`);
  }
  for (const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
    const [routeWithQuery,fragment] = ref.split('#');
    const route = routeWithQuery.split('?')[0];
    let target = route ? path.join(root,route.replace(/^\//,'')) : file;
    try {
      if ((await stat(target)).isDirectory()) target=path.join(target,'index.html');
      await stat(target);
      if(fragment){const doc=await readFile(target,'utf8');if(!doc.includes(`id="${fragment}"`)) fail.push(`${file}: missing fragment ${ref}`);}
      references++;
    } catch { fail.push(`${file}: broken reference ${ref}`); }
  }
  if (/Mittelgroßer Klartext|ich ich|© 2025 Unternehmen/.test(html)) fail.push(`${file}: original placeholder remains`);
}
// Publication SEO guard: only eligible, canonical content URLs belong in the sitemap.
const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const listed = new Set(sitemapUrls);
const expected = new Set();
const titles = new Map(), descriptions = new Map();
if (listed.size !== sitemapUrls.length) fail.push('sitemap.xml: duplicate URLs');
for (const file of files.filter(f => f.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  const relative = path.relative(root, file).split(path.sep).join('/');
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1] || '';
  if (!robots) fail.push(`${relative}: missing robots meta`);
  const noindex = /(?:^|[,\s])noindex(?:$|[,\s])/i.test(robots);
  if (noindex) {
    if (canonical && listed.has(canonical)) fail.push(`${relative}: noindex URL in sitemap`);
    continue;
  }
  if (!relative.endsWith('index.html')) { fail.push(`${relative}: unexpected indexable utility page`); continue; }
  const url = canonicalOrigin + '/' + relative.slice(0, -'index.html'.length);
  expected.add(url);
  if (canonical !== url) fail.push(`${relative}: canonical must match ${url}`);
  if (!listed.has(url)) fail.push(`${relative}: indexable URL missing from sitemap`);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1]?.trim();
  for (const [label, value, map] of [['title', title, titles], ['description', desc, descriptions]]) {
    if (!value) fail.push(`${relative}: missing ${label}`);
    else if (map.has(value)) fail.push(`${relative}: duplicate ${label} with ${map.get(value)}`);
    else map.set(value,relative);
  }
}
for (const url of listed) {
  if (!expected.has(url)) fail.push(`sitemap.xml: not an eligible canonical page: ${url}`);
}
if (fail.length) {console.error(fail.join('\n')); process.exit(1);}
console.log(`${listed.size} sitemap URLs match indexable canonical HTML pages; unique titles and descriptions verified.`);
console.log(`${files.filter(f=>f.endsWith('.html')).length} pages checked; ${references} internal links and assets resolve; structured data valid.`);

