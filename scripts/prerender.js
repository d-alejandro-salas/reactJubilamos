// scripts/prerender.js
// Genera un HTML estático completo por cada ruta tras el build de Vite.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { STATIC_PATHS } from '../src/config/site.js';
import { SERVICES, servicePath } from '../src/data/services.js';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(rootDir, 'dist');
const ssrDir = join(rootDir, 'dist-ssr');
const ssrJs = join(ssrDir, 'entry-server.js');
const ssrMjs = join(ssrDir, 'entry-server.mjs');
const ssrEntry = existsSync(ssrJs) ? ssrJs : ssrMjs;

const template = readFileSync(join(distDir, 'index.html'), 'utf-8');

if (!template.includes('</head>') || !/<div id="root">\s*<\/div>/.test(template)) {
  throw new Error('dist/index.html no tiene la estructura esperada para prerenderizar.');
}

const { render } = await import(pathToFileURL(ssrEntry).href);
const routes = [...STATIC_PATHS, ...SERVICES.map((service) => servicePath(service))];

try {
  for (const route of routes) {
    const { html, head } = render(route);

    const pageHtml = template
      .replace(/<title[\s\S]*?<\/title>\s*/i, '')
      .replace(/<meta[^>]*name=["']description["'][^>]*>\s*/i, '')
      .replace('</head>', () => '    ' + head + '\n  </head>')
      .replace(/<div id="root">\s*<\/div>/, () => '<div id="root">' + html + '</div>');

    const fileName = route === '/' ? 'index.html' : route.slice(1) + '.html';
    const outPath = join(distDir, fileName);

    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, pageHtml, 'utf-8');
    console.log('Prerenderizado: ' + route + ' -> dist/' + fileName);
  }
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
