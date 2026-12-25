import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
// 兼容 --base=./ 产物的 ./assets/ 与 /assets/ 两种写法
const jsName = html.match(/src="(\.?\/assets\/[^"]+\.js)"/)[1].replace(/^\./, '');
const js = readFileSync(resolve(root, 'dist' + jsName), 'utf8');

// 去掉外壳标签，产物是 body-only 片段（发布时会自动补全 html/head/body）
const styleMatch = html.match(/<style>[\s\S]*?<\/style>/);
const bodyMatch = html.match(/<body>([\s\S]*)<\/body>/);

const out = [
  styleMatch[0],
  bodyMatch[1].trim(),
  `<script type="module">\n${js}\n</script>`,
].join('\n\n');

writeFileSync(resolve(root, 'sci-fi-fps-single.html'), out);
console.log('written', out.length, 'chars');