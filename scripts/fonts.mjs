// 按站内实际用到的文字裁剪字体，输出到 src/assets/fonts/。
// 作为 Vite 插件：内容没变时什么都不做；内容变了就重新裁剪。
// 也可以直接运行 `npm run fonts` 强制重新生成。
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src/assets/fonts');
const cacheDir = path.join(root, 'node_modules/.cache/proof-fonts');
const cssFile = path.join(outDir, 'fonts.css');
const cdn = 'https://cdn.jsdelivr.net';
const noto = `${cdn}/npm/@fontsource/noto-serif-sc@5.3.1/files/noto-serif-sc`;

// text 决定这个字体文件收哪些字：
//   body    src 里出现过的所有字
//   display 组件里的界面文字 + site.js 中 displayKeys 字段
//   hand    site.js 中 handKeys 字段（红笔批注）
//   latin   可打印 ASCII + src 里出现过的西文标点
const faces = [
  { file: 'song-500', family: 'Proof Song', weight: '500', text: 'body',
    source: `${noto}-chinese-simplified-500-normal.woff2`,
    sha256: 'bb3f7f5830d75c78987de1993ac572e94ff81289ff271ebff5aca4a337594783' },
  { file: 'song-900', family: 'Proof Song Black', weight: '900', text: 'display',
    source: `${noto}-chinese-simplified-900-normal.woff2`,
    sha256: '0c7048b14c7c687c1b45976914c5ab079933bd98426a1b29b58c06eac12d363e' },
  { file: 'kai-400', family: 'Proof Kai', weight: '400', text: 'hand',
    source: `${cdn}/gh/lxgw/LxgwWenKai-Lite@v1.330/fonts/TTF/LXGWWenKaiLite-Regular.ttf`,
    sha256: 'c33c784f590906910387a45e5d992b8a0591c22ce883492a43549b1bf519f311' },
  { file: 'bodoni', family: 'Proof Bodoni', weight: '400 900', text: 'latin',
    source: `${cdn}/npm/@fontsource-variable/bodoni-moda@5.3.0/files/bodoni-moda-latin-opsz-normal.woff2`,
    sha256: 'c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c' },
  { file: 'bodoni-italic', family: 'Proof Bodoni', weight: '400 900', style: 'italic', text: 'latin',
    source: `${cdn}/npm/@fontsource-variable/bodoni-moda@5.3.0/files/bodoni-moda-latin-opsz-italic.woff2`,
    sha256: 'b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f' },
  { file: 'mono-400', family: 'Proof Mono', weight: '400', text: 'latin',
    source: `${cdn}/npm/@fontsource/ibm-plex-mono@5.3.0/files/ibm-plex-mono-latin-400-normal.woff2`,
    sha256: '08949f728dc52d528e69b1667d15c89a5686a4ee9a296ff90983985f99c380f7' },
];

const displayKeys = new Set(['name', 'headline', 'title', 'head', 'tail', 'stop', 'before']);
const handKeys = new Set(['hand', 'decision']);

async function sourceFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'assets') found.push(...await sourceFiles(file));
    } else if (/\.jsx?$/.test(entry.name)) found.push(file);
  }
  return found;
}

function collect(value, keys, key, into = []) {
  if (typeof value === 'string') {
    if (keys.has(key)) into.push(value);
  } else if (Array.isArray(value)) value.forEach(item => collect(item, keys, key, into));
  else if (value && typeof value === 'object') {
    for (const [name, item] of Object.entries(value)) collect(item, keys, name, into);
  }
  return into;
}

const printable = text => [...new Set(text)].filter(char => char.codePointAt(0) >= 0x20).sort().join('');

async function neededText() {
  const files = await sourceFiles(path.join(root, 'src'));
  const sources = await Promise.all(files.map(async file => [file, await readFile(file, 'utf8')]));
  const all = sources.map(([, text]) => text).join('');
  const ui = sources.filter(([file]) => !file.includes(`${path.sep}data${path.sep}`)).map(([, text]) => text).join('');
  const siteFile = path.join(root, 'src/data/site.js');
  const site = await import(`${pathToFileURL(siteFile).href}?v=${createHash('sha1').update(await readFile(siteFile)).digest('hex')}`);
  const ascii = Array.from({ length: 95 }, (_, index) => String.fromCodePoint(32 + index)).join('');
  return {
    body: printable(all),
    display: printable(ui + collect(site, displayKeys).join('')),
    hand: printable(collect(site, handKeys).join('') + ascii),
    latin: printable(ascii + [...all].filter(char => char.codePointAt(0) < 0x2e80).join('')),
  };
}

function signature(needed) {
  return createHash('sha256').update(JSON.stringify([faces, needed])).digest('hex').slice(0, 16);
}

async function download({ source, sha256 }) {
  const cached = path.join(cacheDir, createHash('sha1').update(source).digest('hex') + path.extname(source));
  if (existsSync(cached)) return readFile(cached);
  const response = await fetch(source);
  if (!response.ok) throw new Error(`${response.status} ${source}`);
  const data = Buffer.from(await response.arrayBuffer());
  const actual = createHash('sha256').update(data).digest('hex');
  if (sha256 && actual !== sha256) throw new Error(`校验失败 ${source}\n  期望 ${sha256}\n  实际 ${actual}`);
  await mkdir(cacheDir, { recursive: true });
  await writeFile(cached, data);
  return data;
}

function unicodeRange(codes) {
  const ranges = [];
  for (const code of codes) {
    const last = ranges.at(-1);
    if (last && last[1] === code - 1) last[1] = code;
    else ranges.push([code, code]);
  }
  const hex = value => value.toString(16).toUpperCase();
  return ranges.map(([from, to]) => from === to ? `U+${hex(from)}` : `U+${hex(from)}-${hex(to)}`).join(', ');
}

async function generate(needed, log) {
  const [{ default: subsetFont }, fontkit] = await Promise.all([import('subset-font'), import('fontkit')]);
  await mkdir(outDir, { recursive: true });
  const taken = new Map();
  const rules = [];
  for (const face of faces) {
    const data = await download(face);
    const supported = new Set(fontkit.create(data).characterSet);
    const group = `${face.family}/${face.weight}/${face.style ?? 'normal'}`;
    const used = taken.get(group) ?? taken.set(group, new Set()).get(group);
    const codes = [...needed[face.text]].map(char => char.codePointAt(0))
      .filter(code => supported.has(code) && !used.has(code)).sort((a, b) => a - b);
    codes.forEach(code => used.add(code));
    const font = await subsetFont(data, String.fromCodePoint(...codes), { targetFormat: 'woff2' });
    await writeFile(path.join(outDir, `${face.file}.woff2`), font);
    rules.push(`@font-face {
  font-family: "${face.family}";
  font-style: ${face.style ?? 'normal'};
  font-weight: ${face.weight};
  font-display: swap;
  src: url("./${face.file}.woff2") format("woff2");
  unicode-range: ${unicodeRange(codes)};
}`);
    log(`  ${face.file}.woff2  ${codes.length} 字  ${(font.length / 1024).toFixed(1)} KB`);
  }
  await writeFile(cssFile, `/* 由 scripts/fonts.mjs 生成，请勿手改。fonts-key: ${signature(needed)} */\n${rules.join('\n')}\n`);
}

async function upToDate(needed) {
  if (!existsSync(cssFile) || faces.some(face => !existsSync(path.join(outDir, `${face.file}.woff2`)))) return false;
  return (await readFile(cssFile, 'utf8')).includes(`fonts-key: ${signature(needed)} `);
}

export async function syncFonts({ force = false, log = console.log } = {}) {
  const needed = await neededText();
  if (!force && await upToDate(needed)) return false;
  log('[fonts] 站内文字有变化，重新裁剪字体');
  await generate(needed, log);
  return true;
}

export default function proofFonts() {
  let pending;
  const run = logger => syncFonts({ log: message => logger.info(message) });
  return {
    name: 'proof-fonts',
    async buildStart() {
      try {
        await run({ info: message => console.log(message) });
      } catch (error) {
        this.error(`[fonts] 字体与站内文字不同步，且重新生成失败：${error.message}\n联网后运行 npm run fonts`);
      }
    },
    configureServer(server) {
      server.watcher.on('change', file => {
        if (!/\.jsx?$/.test(file) || !path.resolve(file).startsWith(path.join(root, 'src'))) return;
        clearTimeout(pending);
        pending = setTimeout(() => run(server.config.logger).catch(error => {
          server.config.logger.warn(`[fonts] 重新生成失败：${error.message}`);
        }), 300);
      });
    },
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await syncFonts({ force: true });
}
