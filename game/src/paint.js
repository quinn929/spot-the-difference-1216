import { FONT_SANS, FONT_SERIF, PALETTE } from './config.js';
export function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
export function fillRoundRect(ctx, x, y, w, h, r, fill) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}
export function strokeRoundRect(ctx, x, y, w, h, r, stroke, lw = 1) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}
export function fillV(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}
export function radialGlow(ctx, x, y, r, inner, outer = 'rgba(0,0,0,0)') {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
export function circle(ctx, x, y, r, fill, stroke = null, lw = 1) {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}
export function ellipse(ctx, x, y, rx, ry, fill, stroke = null, lw = 1, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}
export function ring(ctx, x, y, r, lw, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}
export function line(ctx, x1, y1, x2, y2, stroke, lw = 1, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = cap;
  ctx.stroke();
}
export function starPath(ctx, cx, cy, spikes, outerR, innerR, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i += 1) {
    const radius = i % 2 === 0 ? outerR : innerR;
    const angle = rot + (i * Math.PI) / spikes;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}
export function drawStar(ctx, cx, cy, spikes, outerR, innerR, fill, rot = -Math.PI / 2, stroke = null, lw = 1) {
  starPath(ctx, cx, cy, spikes, outerR, innerR, rot);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}
export function drawCheck(ctx, x, y, size, color = '#fff', lw = 3) {
  ctx.beginPath();
  ctx.moveTo(x - size * 0.5, y + size * 0.02);
  ctx.lineTo(x - size * 0.12, y + size * 0.4);
  ctx.lineTo(x + size * 0.55, y - size * 0.36);
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}
export function text(ctx, str, x, y, opts = {}) {
  const {
    size = 16,
    weight = 600,
    color = PALETTE.ink,
    align = 'left',
    baseline = 'middle',
    family = FONT_SANS,
    tracking = 0,
    alpha = 1,
  } = opts;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillStyle = color;
  if (!tracking) {
    ctx.fillText(str, x, y);
  } else {
    const chars = [...str];
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);
    let cursor = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
    ctx.textAlign = 'left';
    for (let i = 0; i < chars.length; i += 1) {
      ctx.fillText(chars[i], cursor, y);
      cursor += widths[i] + tracking;
    }
  }
  ctx.restore();
}
export function vignette(ctx, w, h, strength = 0.35) {
  const grad = ctx.createRadialGradient(w / 2, h * 0.46, Math.min(w, h) * 0.25, w / 2, h * 0.5, Math.max(w, h) * 0.72);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, `rgba(4, 8, 18, ${strength})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}
export function drawFoundMarker(ctx, x, y, r, pulse = 1) {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 1.22);
  halo.addColorStop(0, 'rgba(255, 209, 102, 0.06)');
  halo.addColorStop(0.78, 'rgba(255, 209, 102, 0.24)');
  halo.addColorStop(1, 'rgba(255, 209, 102, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.22, 0, Math.PI * 2);
  ctx.fill();
  ring(ctx, x, y, r, 9, 'rgba(4, 8, 16, 0.7)');
  ctx.save();
  ctx.shadowColor = 'rgba(255, 190, 70, 0.85)';
  ctx.shadowBlur = 9;
  ring(ctx, x, y, r, 5.2, PALETTE.gold);
  ctx.restore();
  ring(ctx, x, y, r + 2.6, 1.6, 'rgba(255, 255, 255, 0.72)');
  ring(ctx, x, y, r - 7.6, 1.5, 'rgba(255, 233, 176, 0.58)');
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2;
    const sx = x + Math.cos(a) * r;
    const sy = y + Math.sin(a) * r;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(a);
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(2.6, 0);
    ctx.lineTo(0, 4);
    ctx.lineTo(-2.6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  if (pulse < 0.75) {
    const k = pulse / 0.75;
    ring(ctx, x, y, r + 6 + k * 24, 4 * (1 - k) + 0.6, `rgba(255, 224, 150, ${0.9 * (1 - k)})`);
  }
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  circle(ctx, bx, by, 12.5, 'rgba(6, 10, 20, 0.68)');
  circle(ctx, bx, by, 11, '#101827', PALETTE.gold, 2.3);
  drawCheck(ctx, bx, by + 0.5, 11, '#ffe9b0', 2.8);
  ctx.restore();
}
export function drawHintPulse(ctx, x, y, r, phase) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, r * 0.25, x, y, r * 1.65);
  glow.addColorStop(0, 'rgba(125, 249, 255, 0.28)');
  glow.addColorStop(0.7, 'rgba(125, 249, 255, 0.10)');
  glow.addColorStop(1, 'rgba(125, 249, 255, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.65, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i += 1) {
    const k = (phase + i / 3) % 1;
    const radius = r * (0.88 + k * 0.72);
    const alpha = 0.9 * (1 - k);
    ring(ctx, x, y, radius, 3.4 * (1 - k * 0.5), `rgba(125, 249, 255, ${alpha})`);
  }
  ring(ctx, x, y, r * 0.86, 2, 'rgba(255, 255, 255, 0.85)');
  ctx.setLineDash([7, 6]);
  ring(ctx, x, y, r * 1.12, 2, 'rgba(255, 255, 255, 0.65)');
  ctx.setLineDash([]);
  for (let i = 0; i < 4; i += 1) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    const ix = x + Math.cos(a) * r * 1.36;
    const iy = y + Math.sin(a) * r * 1.36;
    drawStar(ctx, ix, iy, 4, 6.5, 2.2, '#e6feff', a);
  }
  ctx.restore();
}
export function drawMissCross(ctx, x, y, progress) {
  const k = Math.min(1, progress);
  const alpha = 1 - k;
  const arm = 13 + k * 12;
  ctx.save();
  ctx.globalAlpha = alpha * 0.95;
  ring(ctx, x, y, arm + 6, 2.5, 'rgba(255, 107, 107, 0.75)');
  line(ctx, x - arm, y - arm, x + arm, y + arm, '#ff6b6b', 5);
  line(ctx, x + arm, y - arm, x - arm, y + arm, '#ff6b6b', 5);
  ctx.restore();
}
export function drawKeyCap(ctx, x, y, label, opts = {}) {
  const { w = 26, h = 26, color = PALETTE.ink, border = 'rgba(255,255,255,0.35)', fill = 'rgba(255,255,255,0.08)', size = 14 } = opts;
  fillRoundRect(ctx, x, y, w, h, 6, fill);
  strokeRoundRect(ctx, x, y, w, h, 6, border, 1.4);
  text(ctx, label, x + w / 2, y + h / 2 + 1, { size, weight: 700, color, align: 'center' });
}
export function drawButton(ctx, rect, opts = {}) {
  const {
    label = '',
    key = '',
    accent = PALETTE.gold,
    hover = false,
    active = false,
    disabled = false,
    sub = '',
  } = opts;
  const { x, y, w, h } = rect;
  ctx.save();
  ctx.globalAlpha = disabled ? 0.45 : 1;
  if (hover && !disabled) {
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18;
  }
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, active ? '#2a3550' : hover ? '#23304a' : '#1a2338');
  grad.addColorStop(1, active ? '#1a2238' : '#121a2b');
  fillRoundRect(ctx, x, y, w, h, 12, grad);
  ctx.shadowBlur = 0;
  strokeRoundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 12, hover || active ? accent : 'rgba(255, 226, 150, 0.28)', hover || active ? 2 : 1.3);
  let tx = x + w / 2;
  if (key) {
    drawKeyCap(ctx, x + 14, y + (h - 28) / 2, key, { color: accent, border: 'rgba(255, 209, 102, 0.5)', size: 15 });
    tx = x + 14 + 28 + (w - 42) / 2;
  }
  text(ctx, label, tx, y + (sub ? h / 2 - 8 : h / 2 + 1), {
    size: 16,
    weight: 700,
    color: disabled ? PALETTE.inkDim : PALETTE.ink,
    align: 'center',
    tracking: 0.5,
  });
  if (sub) {
    text(ctx, sub, tx, y + h / 2 + 12, { size: 13, weight: 600, color: accent, align: 'center' });
  }
  ctx.restore();
}
export function brandWordmark(ctx, x, y, size, color = PALETTE.gold) {
  text(ctx, 'ODD CURIO', x, y, { size, weight: 700, color, family: FONT_SERIF, tracking: size * 0.12 });
}
