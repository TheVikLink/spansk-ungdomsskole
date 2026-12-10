import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

function listTypographyFiles() {
  if (typeof fs.globSync === 'function') {
    return fs.globSync([
      '*.{html,js,webmanifest}', '{src,eksamen,laerer}/**/*.{js,html,css}',
      'api/*.js', 'data/**/*.json',
      '{docs,undervisning}/**/*.{html,css,js,txt}', '{docs/kultur,docs/a1}/**/*.md',
      'scripts/build-*.{py,mjs}', 'images/**/*.svg'
    ]);
  }
  const results = [];
  const walk = (dir, match) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = dir === '.' ? entry.name : path.posix.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (dir !== '.' && !entry.name.startsWith('.')) walk(rel, match);
      } else if (match(rel)) {
        results.push(rel);
      }
    }
  };
  walk('.', rel => /^[^/]+\.(?:html|js|webmanifest)$/.test(rel));
  walk('src', rel => /\.(?:js|html|css)$/.test(rel));
  walk('eksamen', rel => /\.(?:js|html|css)$/.test(rel));
  walk('laerer', rel => /\.(?:js|html|css)$/.test(rel));
  walk('api', rel => /^api\/[^/]+\.js$/.test(rel));
  walk('data', rel => /\.json$/.test(rel));
  walk('docs', rel => /\.(?:html|css|js|txt)$/.test(rel));
  walk('undervisning', rel => /\.(?:html|css|js|txt)$/.test(rel));
  walk('docs/kultur', rel => /\.md$/.test(rel));
  walk('docs/a1', rel => /\.md$/.test(rel));
  walk('scripts', rel => /^scripts\/build-[^/]+\.(?:py|mjs)$/.test(rel));
  walk('images', rel => /\.svg$/.test(rel));
  return [...new Set(results)];
}

test('site and printable lesson sources use punctuation other than U+00B7', () => {
  const files = listTypographyFiles();
  assert.ok(
    files.includes('index.html')
      && files.includes('api/license.js')
      && files.includes('api/undervisning.js')
      && files.includes('eksamen/index.html')
      && files.includes('laerer/index.html'),
  );
  const forbidden = /\u00b7|&(?:middot|centerdot|#0*183|#x0*b7);|\\(?:u00b7|x[bB]7|u\{0*b7\})/iu;
  const violations = files.filter(file => forbidden.test(fs.readFileSync(file, 'utf8')));
  assert.deepEqual(violations, [], 'Remove U+00B7 from ' + violations.join(', '));
});
