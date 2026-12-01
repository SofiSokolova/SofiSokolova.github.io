// Renders the React app to static HTML at build time and puts it into dist/index.html.
// The page then shows its content before any JavaScript runs; React hydrates it in the browser.
//
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.

import { readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const serverEntry = resolve(root, 'dist-ssr/entry-server.js');
const pagePath = resolve(root, 'dist/index.html');

const { render } = await import(pathToFileURL(serverEntry).href);
const page = await readFile(pagePath, 'utf8');
if (!page.includes('<!--app-->')) {
  throw new Error('dist/index.html has no <!--app--> placeholder');
}

await writeFile(pagePath, page.replace('<!--app-->', render()));
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log('Prerendered dist/index.html');
