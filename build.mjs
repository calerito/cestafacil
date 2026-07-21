import { mkdir, readFile, writeFile } from 'node:fs/promises';

const sourceFiles = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/fix.css': ['fix.css', 'text/css; charset=utf-8'],
  '/script.js': ['script.js', 'text/javascript; charset=utf-8'],
};

const files = Object.fromEntries(
  await Promise.all(Object.entries(sourceFiles).map(async ([path, [file, type]]) => [
    path,
    { body: await readFile(file, 'utf8'), type },
  ])),
);

const worker = `const files = ${JSON.stringify(files)};
export default {
  async fetch(request) {
    const path = new URL(request.url).pathname;
    const file = files[path];
    if (!file) return new Response('Página no encontrada', { status: 404 });
    return new Response(file.body, {
      headers: {
        'content-type': file.type,
        'cache-control': path === '/' ? 'no-cache' : 'public, max-age=3600',
      },
    });
  },
};
`;

await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/index.js', worker);
