// Functions serialized into the renderer's local Chrome context. No network or dependencies.
function measure(stress) {
  const cap = document.querySelector('.cap');
  if (!cap?.textContent.trim()) return null;
  const frame = document.querySelector('.fr').getBoundingClientRect();
  const subject = document.querySelector('.dev, .detail').getBoundingClientRect();
  const overflow = () =>
    cap.scrollWidth > cap.clientWidth ||
    cap.getBoundingClientRect().bottom > Math.min(subject.top, frame.bottom);
  if (overflow()) throw new Error('caption overflow or caption reaches image, shorten copy or increase dy');

  const bounds = cap.getBoundingClientRect();
  const area = (100 * bounds.width * bounds.height) / (frame.width * frame.height);
  const width = frame.width > frame.height ? 356 : 114;
  const runs = [];
  const walker = document.createTreeWalker(cap, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode;
    if (!text.data.trim()) continue;
    const style = getComputedStyle(text.parentElement);
    const range = document.createRange();
    range.selectNodeContents(text);
    for (const rect of range.getClientRects()) {
      runs.push({
        x: rect.x,
        y: rect.y,
        w: rect.width,
        h: rect.height,
        color: style.color,
        px: (parseFloat(style.fontSize) * width) / frame.width,
        sub: !!text.parentElement.closest('p'),
      });
    }
  }
  let expanded = false;
  if (stress) {
    const clone = cap.cloneNode(true);
    cap.after(clone);
    for (const el of clone.querySelectorAll('h1,p')) {
      if (el.textContent) el.append(' ' + 'extra '.repeat(Math.ceil((el.textContent.length * 0.3) / 6)));
    }
    expanded =
      clone.scrollWidth > clone.clientWidth ||
      clone.getBoundingClientRect().bottom > Math.min(subject.top, frame.bottom);
    clone.remove();
  }
  cap.style.visibility = 'hidden';
  return { runs, area, expanded, width, bottom: Math.ceil(bounds.bottom) };
}

async function contrast(background, runs, width) {
  const img = new Image();
  img.src = 'data:image/png;base64,' + background;
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const scale = img.width / width;
  const luminance = (x, y) => {
    const [r, g, b] = ctx
      .getImageData(x, y, 1, 1)
      .data.slice(0, 3)
      .reduce((a, c) => {
        const v = c / 255;
        a.push(v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return a;
      }, []);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  let minimum = Infinity;
  for (const run of runs) {
    ctx.fillStyle = run.color;
    for (const fraction of [0.1, 0.5, 0.9]) {
      const x = Math.floor((run.x + run.w * fraction) * scale),
        y = Math.floor((run.y + run.h * 0.5) * scale);
      const bg = luminance(x, y);
      const pixel = ctx.getImageData(x, y, 1, 1);
      ctx.fillRect(x, y, 1, 1);
      const fg = luminance(x, y);
      ctx.putImageData(pixel, x, y);
      minimum = Math.min(minimum, (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05));
    }
  }
  return minimum;
}

export async function inspectCaption(send, width, play, stress) {
  async function evaluate(expression) {
    const response = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (response.exceptionDetails)
      throw new Error(response.exceptionDetails.exception?.description || 'Caption inspection failed');
    return response.result.value;
  }
  const metrics = await evaluate('(' + measure.toString() + ')(' + Boolean(stress) + ')');
  if (!metrics) return { summary: 'No caption', warnings: [] };
  const { runs, area, expanded, bottom } = metrics;
  let ratio;
  try {
    const { data } = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width, height: bottom, scale: 0.5 },
    });
    ratio = await evaluate(
      '(' +
        contrast.toString() +
        ')(' +
        JSON.stringify(data) +
        ',' +
        JSON.stringify(runs) +
        ',' +
        width +
        ')',
    );
  } finally {
    await evaluate("document.querySelector('.cap').style.visibility=''");
  }
  const warnings = [];
  const parts = [metrics.width + 'px reference width'];
  for (const sub of [false, true]) {
    const px = Math.min(...runs.filter((r) => r.sub === sub).map((r) => r.px));
    if (!Number.isFinite(px)) continue;
    const label = sub ? 'Supporting text' : 'Headline';
    parts.push(label + ' ' + px.toFixed(1) + 'px');
    if (px < 8) warnings.push(label + ' under 8px. Check at thumbnail size.');
  }
  parts.push('caption box ' + area.toFixed(1) + '%');
  if (play && area > 20) warnings.push('Caption box over 20%. Inspect actual tagline coverage.');
  if (Number.isFinite(ratio)) {
    parts.push('sampled contrast ' + ratio.toFixed(1) + ':1');
    if (ratio < 4.5) warnings.push('Low sampled contrast. Check text over the background.');
  }
  if (expanded) warnings.push('Longer copy may overlap. Check translations.');
  return { summary: parts.join(' · '), warnings };
}
