import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const sourcePath = 'src/styles/app.css';
const outputPath = 'dist/app.css';

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>+~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim() + '\n';
}

function assertBalancedBraces(css) {
  let depth = 0;
  let inComment = false;
  let line = 1;
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === '\n') line++;
    if (!inComment && ch === '/' && css[i + 1] === '*') { inComment = true; i++; continue; }
    if (inComment && ch === '*' && css[i + 1] === '/') { inComment = false; i++; continue; }
    if (inComment) continue;
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth < 0) throw new Error(`CSS syntax error in ${sourcePath}: unexpected '}' near line ${line}`);
    }
  }
  if (depth !== 0) {
    throw new Error(`CSS syntax error in ${sourcePath}: ${depth} unclosed '{' block(s) at EOF`);
  }
}

const source = readFileSync(sourcePath, 'utf8');
assertBalancedBraces(source);
const minified = minifyCss(source);

if (process.argv.includes('--check')) {
  const existing = readFileSync(outputPath, 'utf8');
  if (existing !== minified) {
    throw new Error(`${outputPath} is out of date. Run npm run build:css.`);
  }
  console.log(`CSS build OK: ${outputPath} (${(Buffer.byteLength(minified) / 1024).toFixed(1)} KB)`);
} else {
  mkdirSync(path.dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, minified, 'utf8');
  console.log(`Built ${outputPath} (${(Buffer.byteLength(minified) / 1024).toFixed(1)} KB from ${(Buffer.byteLength(source) / 1024).toFixed(1)} KB source)`);
}
