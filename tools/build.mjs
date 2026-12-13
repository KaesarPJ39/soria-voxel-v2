import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const game = new URL('../game/', import.meta.url);
const dist = new URL('dist/', game);
const html = readFileSync(new URL('index.html', game), 'utf8');
assert.match(html, /from ['"]\.\/three\.module\.min\.js['"]/);
assert.doesNotMatch(html, /file:\/\/|[a-z]:[\\/]Users[\\/]|https?:\/\/(localhost|127\.0\.0\.1)/i);
mkdirSync(dist, { recursive: true });
for (const name of ['three.module.min.js', 'index.html']) {
  const source = new URL(name, game);
  const output = new URL(name, dist);
  copyFileSync(source, output);
  assert(readFileSync(output).equals(readFileSync(source)), name);
}
console.log('Built game/dist/index.html with local Three.js');
