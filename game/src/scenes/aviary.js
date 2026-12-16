import { fillV, fillRoundRect, radialGlow, circle, ellipse, ring, drawStar, line, vignette } from '../paint.js';
function gearPath(ctx, teeth, rRoot, rTip, halfBase, halfTip) {
  const step = (Math.PI * 2) / 12;
  ctx.beginPath();
  for (let i = 0; i < teeth.length; i += 1) {
    const angle = teeth[i] * step;
    for (const [r, half, sign] of [[rRoot, halfBase, -1], [rTip, halfTip, -1], [rTip, halfTip, 1], [rRoot, halfBase, 1]]) {
      const a = angle + sign * (half / rRoot);
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0 && sign === -1 && r === rRoot && half === halfBase) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
}
function drawGear(ctx, cx, cy, rOuter, rRing, teeth, colors) {
  const rHole = Math.max(6, rRing * 0.34);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-Math.PI / 2);
  gearPath(ctx, teeth, rRing - 1, rOuter, 11, 6.5);
  ctx.fillStyle = colors.light;
  ctx.fill();
  ctx.strokeStyle = colors.dark;
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, rRing - 2, 0, Math.PI * 2, false);
  ctx.arc(0, 0, rHole, 0, Math.PI * 2, true);
  ctx.fillStyle = colors.body;
  ctx.fill('evenodd');
  ctx.strokeStyle = colors.dark;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  for (let i = 0; i < 5; i += 1) {
    const a = (i * Math.PI * 2) / 5;
    ctx.save();
    ctx.rotate(a);
    fillRoundRect(ctx, rHole * 0.5, -3.2, rRing - rHole - 1, 6.4, 2.5, colors.body);
    ctx.restore();
  }
  circle(ctx, 0, 0, rHole * 0.85, colors.light, colors.dark, 1.6);
  circle(ctx, 0, 0, rHole * 0.32, colors.dark);
  ctx.restore();
}
const GEAR_COLORS = {
  light: '#e0ac4e',
  body: '#c58f38',
  dark: '#7a521b',
};
function drawBrassBird(ctx, x, y, dir, bodyColor, t) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 0.8);
  ctx.scale(dir, 1);
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(-32, -7);
  ctx.lineTo(-30, 2);
  ctx.lineTo(-33, 9);
  ctx.closePath();
  ctx.fillStyle = '#c58f38';
  ctx.fill();
  ctx.strokeStyle = '#7a521b';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ellipse(ctx, 0, 0, 19, 13, bodyColor, '#5a3d1a', 1.6);
  ellipse(ctx, -1, 4, 11, 6, 'rgba(255, 233, 176, 0.4)');
  line(ctx, -4, 12, -5, 24, '#7a521b', 2.2);
  line(ctx, 5, 12, 6, 24, '#7a521b', 2.2);
  line(ctx, -9, 24, -1, 24, '#7a521b', 2);
  line(ctx, 2, 24, 10, 24, '#7a521b', 2);
  circle(ctx, 15, -11, 10.5, bodyColor, '#5a3d1a', 1.6);
  ctx.beginPath();
  ctx.moveTo(24, -12);
  ctx.lineTo(37, -8);
  ctx.lineTo(24, -5);
  ctx.closePath();
  ctx.fillStyle = '#e0ac4e';
  ctx.fill();
  ctx.strokeStyle = '#7a521b';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  circle(ctx, 17, -13, 3.2, '#1c2f33', '#ffd166', 1.3);
  circle(ctx, 17.8, -13.8, 1, '#fff3c4');
  ctx.beginPath();
  ctx.moveTo(11, -20);
  ctx.quadraticCurveTo(4, -27, 0, -21);
  ctx.strokeStyle = '#c58f38';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();
  ellipse(ctx, -3, -1, 11, 8, '#1f7a74', '#0f4a46', 1.4, -0.15);
  ctx.restore();
}
export const aviary = {
  id: 'aviary',
  roman: 'III',
  name: 'Clockwork Aviary',
  short: 'Aviary',
  caption: 'Every wing wound by brass',
  accent: '#f1c873',
  differences: [
    {
      id: 'cloud-shape',
      x: 76,
      y: 72,
      r: 34,
      draw(ctx, variant) {
        ctx.save();
        if (variant === 'A') {
          circle(ctx, 60, 76, 16, '#f7d7c4');
          circle(ctx, 78, 68, 20, '#f7d7c4');
          circle(ctx, 96, 77, 15, '#f7d7c4');
          fillRoundRect(ctx, 56, 72, 44, 18, 9, '#f7d7c4');
          ctx.globalAlpha = 0.45;
          fillRoundRect(ctx, 60, 83, 36, 6, 3, '#b98a94');
        } else {
          ellipse(ctx, 74, 74, 30, 10, '#f2cabc');
          ellipse(ctx, 92, 64, 13, 6.5, '#f2cabc');
          ctx.globalAlpha = 0.45;
          fillRoundRect(ctx, 56, 82, 34, 4.5, 2, '#b98a94');
        }
        ctx.restore();
      },
    },
    {
      id: 'gear-teeth',
      x: 424,
      y: 62,
      r: 30,
      hits: [
        { x: 424, y: 62, r: 32 },
        { x: 400, y: 100, r: 56 },
      ],
      draw(ctx, variant) {
        const teeth = variant === 'A' ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : [3, 4, 5, 6, 7, 8, 9, 10, 11];
        drawGear(ctx, 400, 100, 50, 34, teeth, GEAR_COLORS);
      },
    },
    {
      id: 'wind-key',
      x: 72,
      y: 330,
      r: 30,
      draw(ctx, variant) {
        ctx.save();
        line(ctx, 118, 330, 82, 330, '#c58f38', 7);
        line(ctx, 118, 328, 82, 328, '#f1c873', 2.4);
        if (variant === 'A') {
          ring(ctx, 70, 330, 13, 7, '#e0ac4e');
          ring(ctx, 70, 330, 13, 2, '#7a521b');
          circle(ctx, 70, 330, 7.5, '#1f3d3a');
        } else {
          drawStar(ctx, 70, 330, 5, 18, 8, '#e0ac4e', -Math.PI / 2 + 0.1, '#7a521b', 2);
          circle(ctx, 70, 330, 5.5, '#1f3d3a');
        }
        circle(ctx, 86, 330, 5, '#f1c873', '#7a521b', 1.4);
        ctx.restore();
      },
    },
    {
      id: 'cage-door',
      x: 308,
      y: 260,
      r: 38,
      hits: [
        { x: 306, y: 260, r: 38 },
        { x: 296, y: 262, r: 34 },
        { x: 330, y: 262, r: 34 },
        { x: 332, y: 288, r: 24 },
      ],
      draw(ctx, variant) {
        ctx.save();
        if (variant === 'A') {
          fillRoundRect(ctx, 278, 222, 34, 72, 5, '#1f3d3a');
          ctx.strokeStyle = '#e0ac4e';
          ctx.lineWidth = 4;
          ctx.strokeRect(278, 222, 34, 72);
          ctx.strokeStyle = 'rgba(241, 200, 115, 0.75)';
          ctx.lineWidth = 2;
          for (const bx of [290, 300]) {
            line(ctx, bx, 226, bx, 290, 'rgba(241, 200, 115, 0.7)', 2);
          }
          line(ctx, 282, 258, 308, 258, 'rgba(241, 200, 115, 0.8)', 2.4);
          circle(ctx, 287, 270, 4.2, '#ffd166', '#7a521b', 1.4);
        } else {
          fillRoundRect(ctx, 278, 222, 34, 72, 5, 'rgba(8, 20, 24, 0.75)');
          ctx.strokeStyle = 'rgba(224, 172, 78, 0.5)';
          ctx.lineWidth = 2;
          ctx.strokeRect(278, 222, 34, 72);
          ctx.beginPath();
          ctx.moveTo(312, 222);
          ctx.lineTo(344, 232);
          ctx.lineTo(344, 302);
          ctx.lineTo(312, 294);
          ctx.closePath();
          ctx.fillStyle = 'rgba(31, 61, 58, 0.9)';
          ctx.fill();
          ctx.strokeStyle = '#e0ac4e';
          ctx.lineWidth = 3.4;
          ctx.stroke();
          line(ctx, 328, 229, 328, 297, 'rgba(241, 200, 115, 0.75)', 2);
          line(ctx, 314, 258, 343, 263, 'rgba(241, 200, 115, 0.8)', 2.2);
          circle(ctx, 337, 274, 3.8, '#ffd166', '#7a521b', 1.3);
        }
        ctx.restore();
      },
    },
    {
      id: 'perch-color',
      x: 222,
      y: 300,
      r: 48,
      draw(ctx, variant) {
        const a = variant === 'A' ? '#8f5a32' : '#d94f3d';
        const b = variant === 'A' ? '#b97a45' : '#ff7b6b';
        fillRoundRect(ctx, 180, 295, 84, 10, 5, a);
        fillRoundRect(ctx, 182, 296, 80, 3.2, 2, b);
        circle(ctx, 180, 300, 6, a);
        circle(ctx, 264, 300, 6, a);
      },
    },
    {
      id: 'bird-orientation',
      x: 194,
      y: 268,
      r: 28,
      hits: [
        { x: 194, y: 268, r: 30 },
        { x: 170, y: 266, r: 24 },
        { x: 222, y: 268, r: 24 },
      ],
      draw(ctx, variant, t) {
        drawBrassBird(ctx, 196, 270, variant === 'A' ? 1 : -1, '#2f8f8a', t);
      },
    },
    {
      id: 'wing-pattern',
      x: 450,
      y: 236,
      r: 26,
      draw(ctx, variant) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(470, 232);
        ctx.lineTo(486, 236);
        ctx.lineTo(470, 241);
        ctx.closePath();
        ctx.fillStyle = '#e0ac4e';
        ctx.fill();
        ctx.strokeStyle = '#7a521b';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ellipse(ctx, 459, 236, 17, 12, '#c58f38', '#5a3d1a', 1.5);
        circle(ctx, 473, 229, 9.5, '#c58f38', '#5a3d1a', 1.5);
        circle(ctx, 476, 227, 2.6, '#1c2f33', '#ffd166', 1.1);
        line(ctx, 452, 247, 450, 260, '#7a521b', 2);
        line(ctx, 462, 247, 464, 260, '#7a521b', 2);
        if (variant === 'A') {
          ellipse(ctx, 451, 236, 12, 8.5, '#1f7a74', '#0f4a46', 1.4, -0.15);
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(451, 236, 11, 7.5, -0.15, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = '#ffd166';
          ctx.lineWidth = 2.4;
          for (const dx of [-10, -3, 4, 11]) {
            ctx.beginPath();
            ctx.moveTo(451 + dx, 226);
            ctx.lineTo(451 + dx + 6, 246);
            ctx.stroke();
          }
          ctx.restore();
        } else {
          ellipse(ctx, 451, 236, 12, 8.5, '#b84a4a', '#7a2a2a', 1.4, -0.15);
          for (const [dx, dy] of [[-6, -1], [0, -2.5], [5, 0], [0, 3]]) {
            circle(ctx, 451 + dx, 236 + dy, 2.4, '#ffe9b0');
          }
        }
        ctx.restore();
      },
    },
  ],
  paintScene(ctx, variant, t) {
    fillV(ctx, 0, 0, 576, 480, [
      [0, '#163a44'],
      [0.45, '#1f5560'],
      [0.75, '#3c7d7c'],
      [1, '#1a3b3d'],
    ]);
    ctx.fillStyle = 'rgba(247, 196, 140, 0.16)';
    ctx.fillRect(0, 210, 576, 70);
    ctx.save();
    ctx.strokeStyle = 'rgba(214, 170, 92, 0.5)';
    ctx.lineWidth = 5;
    for (const x of [28, 132, 350, 546]) {
      ctx.beginPath();
      ctx.moveTo(x, 22);
      ctx.lineTo(x, 402);
      ctx.stroke();
    }
    ctx.lineWidth = 4;
    for (const y of [104, 236, 356]) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(576, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 233, 176, 0.18)';
    ctx.lineWidth = 1.6;
    for (const x of [31, 356]) {
      ctx.beginPath();
      ctx.moveTo(x, 22);
      ctx.lineTo(x, 402);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#d6f6ee';
    ctx.beginPath();
    ctx.moveTo(44, 22);
    ctx.lineTo(88, 22);
    ctx.lineTo(40, 402);
    ctx.lineTo(0, 402);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    fillV(ctx, 0, 0, 576, 22, [
      [0, '#3a2a22'],
      [1, '#1e1614'],
    ]);
    ctx.fillStyle = '#c58f38';
    ctx.fillRect(0, 20, 576, 3);
    drawGear(ctx, 520, 168, 24, 16, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { light: '#b98c42', body: '#9a7433', dark: '#5e4319' });
    drawGear(ctx, 344, 186, 20, 13, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], { light: '#b98c42', body: '#9a7433', dark: '#5e4319' });
    drawGear(ctx, 536, 250, 15, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { light: '#a9803c', body: '#8c6a30', dark: '#5e4319' });
    fillV(ctx, 0, 402, 576, 78, [
      [0, '#1a3234'],
      [1, '#0e1e22'],
    ]);
    ctx.strokeStyle = 'rgba(197, 143, 56, 0.3)';
    ctx.lineWidth = 2;
    line(ctx, 0, 402, 576, 402, 'rgba(224, 172, 78, 0.55)', 3);
    for (const x of [0, 144, 288, 432, 576]) {
      line(ctx, x, 402, x - 60 + x * 0.1, 480, 'rgba(197, 143, 56, 0.18)', 2);
    }
    line(ctx, 0, 442, 576, 442, 'rgba(197, 143, 56, 0.16)', 2);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(24, 428);
    ctx.lineTo(78, 428);
    ctx.lineTo(70, 470);
    ctx.lineTo(32, 470);
    ctx.closePath();
    ctx.fillStyle = '#7a4a35';
    ctx.fill();
    fillRoundRect(ctx, 20, 422, 62, 9, 3, '#9a6246');
    for (const [ang, len] of [[-1.9, 42], [-1.5, 48], [-1.1, 44], [-2.2, 34], [-0.8, 32]]) {
      ctx.save();
      ctx.translate(51, 424);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(len * 0.5, 0, len * 0.52, 7, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#2f7f66';
      ctx.fill();
      ctx.strokeStyle = '#1c5847';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(len, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    line(ctx, 218, 0, 218, 96, '#c58f38', 3);
    for (let y = 8; y < 94; y += 12) {
      ellipse(ctx, 218, y + 5, 4, 6, null, '#e0ac4e', 2.2);
    }
    ring(ctx, 218, 104, 9, 4, '#e0ac4e');
    const cagePath = new Path2D();
    cagePath.moveTo(118, 160);
    cagePath.ellipse(218, 160, 100, 46, 0, Math.PI, Math.PI * 2);
    cagePath.lineTo(318, 160);
    cagePath.lineTo(318, 350);
    cagePath.quadraticCurveTo(318, 360, 308, 360);
    cagePath.lineTo(128, 360);
    cagePath.quadraticCurveTo(118, 360, 118, 350);
    cagePath.closePath();
    ctx.save();
    ctx.fillStyle = 'rgba(10, 30, 33, 0.55)';
    ctx.fill(cagePath);
    ctx.clip(cagePath);
    radialGlow(ctx, 218, 264, 110, 'rgba(247, 196, 120, 0.16)');
    ctx.strokeStyle = 'rgba(197, 143, 56, 0.35)';
    ctx.lineWidth = 1.5;
    for (let x = 130; x <= 310; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 112);
      ctx.lineTo(x, 360);
      ctx.stroke();
    }
    ctx.strokeStyle = '#d6a045';
    ctx.lineWidth = 2.6;
    for (let x = 128; x <= 308; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 112);
      ctx.lineTo(x, 358);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 233, 176, 0.5)';
    ctx.lineWidth = 1;
    for (let x = 131; x <= 311; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 112);
      ctx.lineTo(x, 358);
      ctx.stroke();
    }
    for (const [y, rx] of [[160, 100], [240, 100], [320, 100]]) {
      ctx.beginPath();
      ctx.ellipse(218, y, rx, 10, 0, 0, Math.PI);
      ctx.strokeStyle = '#e0ac4e';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = '#e0ac4e';
    ctx.lineWidth = 5;
    ctx.stroke(cagePath);
    ctx.strokeStyle = 'rgba(255, 233, 176, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.stroke(cagePath);
    line(ctx, 218, 114, 218, 134, '#c58f38', 2);
    ctx.beginPath();
    ctx.moveTo(210, 146);
    ctx.quadraticCurveTo(210, 132, 218, 132);
    ctx.quadraticCurveTo(226, 132, 226, 146);
    ctx.closePath();
    ctx.fillStyle = '#e0ac4e';
    ctx.fill();
    ctx.strokeStyle = '#7a521b';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    circle(ctx, 218, 149, 3, '#ffd166', '#7a521b', 1.2);
    fillRoundRect(ctx, 106, 354, 224, 20, 8, '#c58f38');
    fillRoundRect(ctx, 110, 356, 216, 7, 4, '#e9bb62');
    ctx.strokeStyle = '#7a521b';
    ctx.lineWidth = 2;
    roundRectStroke(ctx, 106, 354, 224, 20, 8);
    for (let x = 126; x <= 310; x += 26) {
      circle(ctx, x, 364, 3.2, '#7a521b');
    }
    fillRoundRect(ctx, 122, 374, 26, 12, 4, '#9a7433');
    fillRoundRect(ctx, 288, 374, 26, 12, 4, '#9a7433');
    line(ctx, 458, 0, 458, 254, '#c58f38', 2.6);
    ring(ctx, 458, 258, 6, 3, '#e0ac4e');
    const smallPath = new Path2D();
    smallPath.moveTo(410, 290);
    smallPath.ellipse(458, 290, 48, 26, 0, Math.PI, Math.PI * 2);
    smallPath.lineTo(506, 290);
    smallPath.lineTo(506, 382);
    smallPath.quadraticCurveTo(506, 390, 498, 390);
    smallPath.lineTo(418, 390);
    smallPath.quadraticCurveTo(410, 390, 410, 382);
    smallPath.closePath();
    ctx.save();
    ctx.fillStyle = 'rgba(10, 30, 33, 0.55)';
    ctx.fill(smallPath);
    ctx.clip(smallPath);
    radialGlow(ctx, 458, 338, 60, 'rgba(247, 196, 120, 0.14)');
    for (let x = 418; x <= 498; x += 16) {
      line(ctx, x, 260, x, 390, 'rgba(214, 160, 69, 0.85)', 2.2);
    }
    ctx.beginPath();
    ctx.ellipse(458, 340, 48, 6, 0, 0, Math.PI);
    ctx.strokeStyle = '#e0ac4e';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#e0ac4e';
    ctx.lineWidth = 4;
    ctx.stroke(smallPath);
    fillRoundRect(ctx, 400, 386, 116, 15, 6, '#c58f38');
    fillRoundRect(ctx, 404, 388, 108, 5, 3, '#e9bb62');
    ctx.strokeStyle = '#7a521b';
    ctx.lineWidth = 1.6;
    roundRectStroke(ctx, 400, 386, 116, 15, 6);
    ellipse(ctx, 462, 378, 12, 4, '#e0ac4e', '#7a521b', 1.2);
    for (const d of this.differences) d.draw(ctx, variant, t);
    vignette(ctx, 576, 480, 0.34);
  },
};
function roundRectStroke(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.stroke();
}
