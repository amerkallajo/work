// Fixed 4:5 print composition, independent of the width or pixel ratio of the display.
export async function makeCard({ canvas, cabin, lang, model, total, serial, facts, lines, note }) {
  const rtl = lang === 'ar';
  const emblem = new Image();
  emblem.src = new URL('./media/mark.svg', import.meta.url).href;
  const type = ['500 48px Tight', '600 48px Manrope', '500 40px Plex'];
  if (rtl) type.push('500 40px Alexandria');
  await Promise.all([
    emblem.decode(),
    ...type.map((font) => document.fonts.load(font, 'Sola السيارة')),
  ]);

  const sheet = document.createElement('canvas');
  sheet.width = 2160;
  sheet.height = 2700;
  const ctx = sheet.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  const ink = '#20211f';
  const muted = '#65645e';
  const heading = rtl ? 'Alexandria, Tight' : 'Tight';
  const copy = rtl ? 'Alexandria, Manrope' : 'Manrope';
  const W = sheet.width;
  const pad = 108;
  const end = W - pad;
  const span = end - pad;
  const x = (value) => (rtl ? W - value : value);
  const left = rtl ? 'right' : 'left';
  const right = rtl ? 'left' : 'right';

  function text(
    value,
    at,
    y,
    width,
    size,
    face,
    { align = left, color = ink, weight = 500, dir } = {},
  ) {
    ctx.direction = dir || (rtl ? 'rtl' : 'ltr');
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.font = `${weight} ${size}px ${face}, sans-serif`;
    const measure = ctx.measureText(value).width;
    if (measure > width)
      ctx.font = `${weight} ${Math.floor((size * width) / measure)}px ${face}, sans-serif`;
    ctx.fillText(value, x(at), y);
  }

  function rule(start, y, length) {
    ctx.fillStyle = 'rgba(32, 33, 31, .26)';
    ctx.fillRect(x(start), y, rtl ? -length : length, 2);
  }

  // At most two balanced lines in the final row, where option names can run long.
  function options(value, width) {
    ctx.font = `500 50px ${heading}, sans-serif`;
    const measure = (string) => ctx.measureText(string).width;
    if (measure(value) <= width) return [value];
    const parts = value.split(/\s+[·•]\s+/);
    const words = parts.length > 1 ? parts : value.split(/\s+/);
    const join = parts.length > 1 ? ' · ' : ' ';
    let best = [value];
    let bestWidth = Infinity;
    for (let i = 1; i < words.length; i++) {
      const pair = [words.slice(0, i).join(join), words.slice(i).join(join)];
      const size = Math.max(...pair.map(measure));
      if (size < bestWidth) {
        best = pair;
        bestWidth = size;
      }
    }
    return best;
  }

  ctx.fillStyle = '#f8f6f1';
  ctx.fillRect(0, 0, W, sheet.height);
  ctx.drawImage(canvas, 0, 0, W, 1216);

  // The wordmark and model retain their original typesetting in all languages.
  const markX = rtl ? end - 482 : pad;
  ctx.drawImage(emblem, markX, 63, 132, 59);
  let pen = markX + 164;
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = '650 44px Manrope, sans-serif';
  ctx.fillStyle = ink;
  for (const letter of 'VANTERA') {
    ctx.fillText(letter, pen, 110);
    pen += ctx.measureText(letter).width + 16;
  }
  text(serial, end, 106, 1110, 37, 'Plex', { align: right, dir: 'ltr' });
  rule(pad, 170, span);
  text(model, pad - 6, 368, 1080, 190, 'Tight', { dir: 'ltr', weight: 450 });
  text(total, end, 361, 758, 85, heading, { align: right, weight: 450 });

  const col = span / 3;
  facts.forEach(([label, value], i) => {
    const center = pad + col * (i + 0.5);
    text(label, center, 1341, col - 58, 41, copy, { color: muted, align: 'center' });
    text(value, center, 1458, col - 58, rtl ? 76 : 88, heading, { align: 'center' });
    if (i) {
      ctx.fillStyle = 'rgba(32, 33, 31, .23)';
      ctx.fillRect(x(pad + i * col), 1301, 2, 162);
    }
  });
  rule(pad, 1545, span);

  const photoW = 1032;
  const photoH = 788;
  const cropW = Math.min(cabin.naturalWidth, (cabin.naturalHeight * photoW) / photoH);
  const cropH = (cropW * photoH) / photoW;
  ctx.drawImage(
    cabin,
    (cabin.naturalWidth - cropW) * 0.42,
    (cabin.naturalHeight - cropH) / 2,
    cropW,
    cropH,
    rtl ? end - photoW : pad,
    1625,
    photoW,
    photoH,
  );

  const start = pad + photoW + 90;
  const width = end - start;
  lines.forEach(([label, value], i) => {
    const y = 1674 + i * 194;
    if (i) rule(start, y - 70, width);
    text(label, start, y, width, 37, copy, { color: muted });
    const row = i === lines.length - 1 ? options(value, width) : [value];
    row.forEach((v, j) => text(v, start, y + 75 + j * 62, width, 50, heading));
  });

  rule(pad, 2493, span);
  text(note, pad, 2607, span - 168, 38, copy, { color: muted });
  ctx.drawImage(emblem, rtl ? pad : end - 100, 2569, 100, 44);
  return new Promise((resolve, reject) => {
    sheet.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('PNG export failed'))),
      'image/png',
    );
  });
}
