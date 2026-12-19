import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const renderer = fileURLToPath(new URL('../skills/storefront-screenshots/template/render.mjs', import.meta.url));
const frame = { name: '01', headline: 'Plan the weekend', screenshot: 'phone.png' };
const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');

function render(t, sizes, frames) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'storefront-test-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  for (const name of ['phone.png', 'android.png', 'tablet.png']) fs.writeFileSync(path.join(cwd, name), pixel);
  fs.writeFileSync(path.join(cwd, 'config.json'), JSON.stringify({ sizes, frames }));
  const result = spawnSync(process.execPath, [renderer, 'config.json', '--html'], { cwd, encoding: 'utf8' });
  return { ...result, html: size => fs.readFileSync(path.join(cwd, 'out/src', size, '01.html'), 'utf8') };
}

for (const size of ['play', 'ipad13']) {
  test(`${size} requires an explicit capture`, t => {
    const result = render(t, [size], [frame]);
    assert.equal(result.status, 1);
    assert.ok(result.stderr.includes('supply screenshots.' + size));
  });
}

test('replacements use their own device, image and crop', t => {
  const lift = { crop: [0, 0, 1, 1] };
  const result = render(t, ['iphone69', 'play', 'ipad13'], [{
    ...frame, lift, screenshots: { play: 'android.png', ipad13: 'tablet.png' }, lifts: { ipad13: lift },
  }]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.html('iphone69'), /class="island"/);
  assert.match(result.html('iphone69'), /class="fl"/);
  assert.match(result.html('play'), /android\.png/);
  assert.doesNotMatch(result.html('play'), /phone\.png|class="island"|class="fl"/);
  assert.match(result.html('ipad13'), /tablet\.png/);
  assert.match(result.html('ipad13'), /class="fl"/);
});

test('out-of-bounds lifts fail before rendering', t => {
  const result = render(t, ['iphone69'], [{ ...frame, lift: { crop: [0, 0, 2, 1] } }]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /outside 1x1/);
});

test('duplicate filenames cannot silently overwrite a frame', t => {
  const result = render(t, ['iphone69'], [frame, frame]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /duplicate output/);
});

test('straight devices can be rendered without a headline', t => {
  const result = render(t, ['iphone69'], [{ ...frame, headline: undefined, tilt: 'straight' }]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.html('iphone69'), /transform:rotateZ\(0deg\)/);
  assert.doesNotMatch(result.html('iphone69'), />undefined</);
});

test('a close-up fills the available area without device chrome', t => {
  const result = render(t, ['iphone69'], [{ ...frame, closeup: { y: 0 } }]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.html('iphone69'), /class="detail"/);
  assert.doesNotMatch(result.html('iphone69'), /class="dev"|class="island"/);
});

test('a close-up rejects invalid zoom and incompatible lifts', t => {
  const invalid = render(t, ['iphone69'], [{ ...frame, closeup: { zoom: 0.5 } }]);
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /zoom >= 1/);
  const lifted = render(t, ['iphone69'], [{ ...frame, closeup: {}, lift: { crop: [0, 0, 1, 1] } }]);
  assert.equal(lifted.status, 1);
  assert.match(lifted.stderr, /remove device lifts/);
});
