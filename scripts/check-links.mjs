import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const base = new URL('https://dghilardi.github.io/megaphone-website/');
const pages = new Map();
for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('index.html')) continue;
  const html = readFileSync(join('dist', file), 'utf8');
  const path = file.replaceAll('\\', '/').slice(0, -'index.html'.length);
  const url = new URL(path, base);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in ${url}`);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), `Missing canonical URL in ${url}`);
  pages.set(url.pathname, { ids, html });
}

// URLs already present in published packages must keep working without JavaScript.
for (const id of ['quickstart', 'sdk-js', 'sdk-rust', 'kubernetes-operator', 'integration',
                  'channels', 'architecture', 'api-endpoints']) {
  assert.ok(pages.get(new URL('docs/', base).pathname)?.ids.includes(id), `Missing docs/#${id}`);
}
assert.ok(existsSync('dist/brand/v1/readme.png'));
for (const [path, { html }] of pages) {
  for (const [, ref] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const target = new URL(ref, new URL(path, base));
    if (target.origin !== base.origin) continue;
    const message = `Broken reference on ${path} to ${ref}`;
    assert.ok(target.pathname.startsWith(base.pathname), message);
    const page = pages.get(target.pathname);
    if (page) {
      if (target.hash) assert.ok(page.ids.includes(decodeURIComponent(target.hash.slice(1))), message);
    } else {
      assert.ok(!target.pathname.endsWith('/') && existsSync(join('dist', target.pathname.slice(base.pathname.length))), message);
    }
  }
}
console.log(`Verified internal links on ${pages.size} pages.`);
