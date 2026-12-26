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

test('straight, detail and depth offer distinct geometry from the same capture', t => {
  const layouts = [undefined, 'detail', 'depth'].map(preset => {
    const run = render(t, ['iphone69'], [{ ...frame, preset }]);
    assert.equal(run.status, 0, run.stderr);
    return run.html('iphone69');
  });
  assert.match(layouts[0], /transform:rotateZ\(0deg\)/);
  assert.match(layouts[1], /class="detail"/);
  assert.doesNotMatch(layouts[1], /class="dev"/);
  assert.match(layouts[2], /rotateY\(-19deg\)/);
  assert.equal(render(t, ['iphone69'], [{ ...frame, preset:'typo' }]).status, 1);
});

test('landscape requires a separate landscape capture with matching ratio', t => {
  const missing = render(t, ['playLandscape'], [frame]);
  assert.match(missing.stderr, /supply screenshots.playLandscape/);
  const wrong = render(t, ['playLandscape'], [{ screenshots: { playLandscape:'android.png' } }]);
  assert.match(wrong.stderr, /expected landscape capture/);
  const raw = render(t, ['iphone69'], [{ screenshot:'phone.png', preset:'raw' }]);
  assert.match(raw.stderr, /aspect ratio/);
});

test('preview groups by device and locale and escapes untrusted labels and paths', async t => {
  const { writeReview } = await import('../skills/storefront-screenshots/template/preview.mjs');
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'storefront-preview-'));
  t.after(() => fs.rmSync(cwd, { recursive:true, force:true }));
  const dirs=['A #1','B','C'].map((name,i)=>{
    const dir=path.join(cwd,name);
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir,'sample.png'),pixel);
    fs.writeFileSync(path.join(dir,'review.json'),JSON.stringify({
      label:'</script><script>unexpected()</script>',locale:i===2?'sv':'en',app:{},
      sets:[{ size:'iphone69', frames:[{src:'sample.png',number:1,warnings:[]}] }],
    }));
    return dir;
  });
  const target=path.join(cwd,'compare.html');
  writeReview(target,dirs);
  const html=fs.readFileSync(target,'utf8');
  assert.doesNotMatch(html,/<script>unexpected/);
  const groups=JSON.parse(html.match(/const groups = (.*);/)[1]);
  assert.deepEqual(groups.map(g=>g.length),[2,1]);
  assert.equal(groups[0][0].frames[0].src,'A%20%231/sample.png');
  fs.unlinkSync(path.join(dirs[0],'sample.png'));
  assert.throws(()=>writeReview(target,dirs),/ENOENT|Missing asset/);
});

const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
test('Chrome checks caption legibility without changing pixels or reusing stale frames', {
  skip: !fs.existsSync(chrome) || !globalThis.WebSocket ? 'Requires Chrome and Node 22+' : false,
}, t=>{
  const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'storefront-chrome-test-'));
  t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}));
  fs.writeFileSync(path.join(cwd,'android.png'),pixel);
  const sample={name:'01',screenshots:{play:'android.png'},headline:'Check each value',sub:'Inspect the details',
    ground:'flat',preset:'detail',dy:85,headlineSize:56};
  fs.writeFileSync(path.join(cwd,'config.json'),JSON.stringify({
    sizes:['play'],grounds:{flat:{bg:'#fff',ink:'#eee',sub:'#888'}},
    frames:[sample,{...sample,name:'02',headline:'Other'}],
  }));
  function run(args) {
    const result=spawnSync(process.execPath,[renderer,'config.json',...args],{cwd,encoding:'utf8',timeout:60000});
    assert.equal(result.status,0,result.stderr);
    return JSON.parse(fs.readFileSync(path.join(cwd,'out/review.json'))).sets[0].frames;
  }
  const file=path.join(cwd,'out/play/01.png');
  const first=run([]);
  assert.equal(first.length,2);
  assert.match(first[0].warnings.join(' '),/Supporting text/);
  assert.match(first[0].warnings.join(' '),/contrast/);
  const bytes=fs.readFileSync(file);
  const second=run(['--stress','--only','1']);
  assert.deepEqual(second.map(f=>f.number),[1]);
  assert.deepEqual(fs.readFileSync(file),bytes);
});
