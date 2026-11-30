// 把 mockups/*.html 渲染成作品截图，并更新 compact-previews.json 里的预览图。
// 需要本机有 Edge 或 Chrome，以及临时安装的 puppeteer-core：
//   npm i --no-save puppeteer-core && node mockups/render.mjs [只渲染的 id…]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const shotsDir = path.join(here, '../src/assets/project-shots');
const previewsFile = path.join(shotsDir, 'compact-previews.json');

// id 对应 compact-previews.json 的键；file 是输出文件；page 是 mockup 页面和参数
const shots = [
  { id: 'memoryObservatory', file: 'memory-observatory-current.webp', page: 'agent-memory.html?s=observatory' },
  { id: 'memoryGalaxy', file: 'memory-galaxy-current.webp', page: 'agent-memory.html?s=graph' },
  { id: 'memorySource', file: 'memory-source-current.webp', page: 'agent-memory.html?s=source' },
  { id: 'memoryEvidence', file: 'memory-evidence-current.webp', page: 'agent-memory.html?s=evidence' },
  { id: 'memoryContext', file: 'memory-context-current.webp', page: 'agent-memory.html?s=context' },
  { id: 'factoryStudio', file: '../factory-studio.webp', page: 'content-factory.html?s=studio' },
  { id: 'factoryRelease', file: '../factory-release.webp', page: 'content-factory.html?s=release' },
  { id: 'examDaily', file: 'exam-daily-current.webp', page: 'exam-journey.html' },
  { id: 'chilemaPreferences', file: 'chilema-preferences.webp', page: 'chilema.html?s=preferences', width: 430, height: 860 },
  { id: 'chilemaExclusions', file: 'chilema-exclusions.webp', page: 'chilema.html?s=exclusions', width: 430, height: 860 },
  { id: 'chilemaHistory', file: 'chilema-history.webp', page: 'chilema.html?s=history', width: 430, height: 860 },
];

const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];
const only = process.argv.slice(2);
const previews = JSON.parse(readFileSync(previewsFile, 'utf8'));
const browser = await puppeteer.launch({ executablePath: browsers.find(existsSync), headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();

for (const shot of shots.filter(item => !only.length || only.includes(item.id))) {
  const width = shot.width ?? 1440;
  const height = shot.height ?? 900;
  const [file, query = ''] = shot.page.split('?');
  const url = `${pathToFileURL(path.join(here, file)).href}${query && `?${query}`}`;
  const scale = shot.width ? 2 : 1;
  await page.setViewport({ width, height, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  writeFileSync(path.join(shotsDir, shot.file), await page.screenshot({ type: 'webp', quality: 86 }));

  const previewWidth = shot.width ? 150 : 300;
  await page.setViewport({ width, height, deviceScaleFactor: previewWidth / width });
  const small = await page.screenshot({ type: 'webp', quality: 45 });
  previews[shot.id] = [`data:image/webp;base64,${small.toString('base64')}`, width * scale, height * scale];
  console.log(`${shot.id.padEnd(20)} ${shot.file}  ${width * scale}x${height * scale}`);
}

writeFileSync(previewsFile, JSON.stringify(previews));
await browser.close();
