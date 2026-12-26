// Run after the production Jekyll build. Uses only the Node standard library.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = fileURLToPath(new URL('../', import.meta.url));
const output = join(base, '_site');
const read = path => readFileSync(path, 'utf8');
const origin = 'https://organizer.flipfocus.nl';
const languages = ['en', 'nl', 'de', 'fr', 'es', 'it'];
const prefix = lang => lang === 'en' ? '' : `/${lang}`;
const filename = route => join(output, route, route.endsWith('/') ? 'index.html' : '');
const sitemap = read(join(output, 'sitemap.xml'));
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => {
  const url = new URL(match[1]);
  assert.equal(url.origin, origin);
  return url.pathname;
});
assert.equal(new Set(routes).size, 66, 'Expected 11 URLs per language');
assert.ok(read(join(output, 'robots.txt')).includes(`Sitemap: ${origin}/sitemap.xml`));
assert.ok(!existsSync(join(output, 'screenshot-templates')));

let checked = 0;
for (const lang of languages) {
  const root = prefix(lang);
  const index = read(filename(`${root}/guides/`));
  const articles = routes.filter(route => route.startsWith(`${root}/guides/`) && route !== `${root}/guides/`);
  assert.equal(articles.length, 6);
  for (const article of articles) assert.ok(index.includes(`href="${article}"`), article);
  for (const route of [`${root}/`, `${root}/guides/`, ...articles, `${root}/contact.html`, `${root}/privacy-policy.html`, `${root}/terms.html`]) {
    const html = read(filename(route));
    assert.ok(routes.includes(route) && html.includes(`lang="${lang}"`), route);
    assert.equal(html.match(/<h1\b/g)?.length, 1, route);
    assert.ok(html.includes(`rel="canonical" href="${origin}${route}"`), route);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.doesNotMatch(html, /{{|{%|\/Users\/|\/Volumes\/|MacAppStore\.provisionprofile/);
    for (const alt of languages) {
      const path = prefix(alt) + route.slice(root.length);
      assert.ok(html.includes(`hreflang="${alt}" href="${origin}${path}"`), `${route} → ${alt}`);
    }
    for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
      const [url, fragment] = path.split('#');
      assert.ok(existsSync(filename(url)), `${route} → ${path}`);
      if (fragment) assert.ok(read(filename(url)).includes(`id="${fragment}"`), path);
    }
    if (articles.includes(route)) {
      assert.ok(html.includes('Alex') && html.includes('Como') && html.includes('<ol>'), route);
      assert.ok(html.match(/<h2\b/g).length >= 4, route);
    }
    if (route.endsWith('contact.html')) assert.ok(html.includes('action="https://formspree.io/f/mnnpggqd" method="POST"'));
    if (route === `${root}/`) {
      assert.ok(html.includes('id6743702259') && html.includes('id6744653030'));
      assert.equal(html.match(/<track /g)?.length, 12);
      assert.equal(html.match(/data-image="/g)?.length, 5);
      assert.doesNotMatch(html, /<img [^>]*\.webp[^>]*alt=""/);
      const product = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
      assert.equal(product.softwareVersion, '2.0.0');
      for (const clip of ['preview', 'preview-conflicts']) {
        const vtt = read(join(output, `assets/media/${lang}/${clip}.vtt`));
        assert.ok(vtt.startsWith('WEBVTT') && vtt.match(/-->/g)?.length === 5);
      }
    }
    checked++;
  }
}
console.log(`Checked ${checked} pages, local links, canonical URLs, translations, guides, store links and caption tracks.`);
