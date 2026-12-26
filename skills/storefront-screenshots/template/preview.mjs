// Local, dependency-free storefront comparison. Only reads completed render manifests.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

export function writeReview(destination, directories) {
  const relative = (file) =>
    path.relative(path.dirname(destination), file).split(path.sep).map(encodeURIComponent).join('/');
  const groups = new Map();
  for (const dir of directories) {
    const report = JSON.parse(fs.readFileSync(path.join(dir, 'review.json'), 'utf8'));
    for (const set of report.sets) {
      const key = [set.size, report.locale].join(' · ');
      if (!groups.has(key)) groups.set(key, []);
      const src = (file) => {
        const full = path.resolve(dir, file);
        if (!fs.statSync(full).isFile()) throw new Error('Missing asset: ' + full);
        return relative(full);
      };
      groups.get(key).push({
        ...report.app,
        direction: report.direction,
        locale: report.locale,
        name: report.app.name || 'App',
        label: report.label || path.basename(dir),
        icon: report.app.icon && src(report.app.icon),
        poster: set.poster && src(set.poster),
        graphic: set.graphic && src(set.graphic),
        play: set.size.startsWith('play'),
        frames: set.frames.map((f) => ({ ...f, src: src(f.src) })),
      });
    }
  }
  if (!groups.size) throw new Error('No completed sets');
  const data = JSON.stringify([...groups.values()]).replaceAll('<', '\\u003c');
  const opts = [...groups.keys()]
    .map((key, i) => '<option value="' + i + '">' + escape(key) + '</option>')
    .join('');
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  const shell = fs.readFileSync(new URL('./review.html', import.meta.url), 'utf8');
  fs.writeFileSync(
    destination,
    shell.replace('<!--sizes-->', () => opts).replace('/*reports*/', () => data),
  );
}

if (process.argv[1] && pathToFileURL(fs.realpathSync(process.argv[1])).href === import.meta.url) {
  const [target, ...dirs] = process.argv.slice(2);
  if (!target?.endsWith('.html') || !dirs.length)
    throw new Error('usage: node preview.mjs comparison.html control-out variant-out [...]');
  writeReview(
    path.resolve(target),
    dirs.map((dir) => path.resolve(dir)),
  );
}
