import { fillV, fillRoundRect, strokeRoundRect, radialGlow, circle, ellipse, line, vignette } from '../paint.js';
function umbrellaPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(176, 156);
  ctx.quadraticCurveTo(196, 64, 285, 36);
  ctx.quadraticCurveTo(374, 64, 394, 156);
  ctx.quadraticCurveTo(376, 147, 358, 157);
  ctx.quadraticCurveTo(338, 147, 320, 157);
  ctx.quadraticCurveTo(302, 147, 285, 157);
  ctx.quadraticCurveTo(268, 147, 250, 157);
  ctx.quadraticCurveTo(232, 147, 214, 157);
  ctx.quadraticCurveTo(196, 147, 176, 156);
  ctx.closePath();
}
function drawCup(ctx, x, y) {
  ellipse(ctx, x, y + 15, 12, 4, '#e8dcc4', '#b9a583', 1.2);
  ctx.beginPath();
  ctx.moveTo(x - 8, y);
  ctx.lineTo(x + 8, y);
  ctx.lineTo(x + 6, y + 14);
  ctx.quadraticCurveTo(x, y + 18, x - 6, y + 14);
  ctx.closePath();
  ctx.fillStyle = '#f7efe0';
  ctx.fill();
  ctx.strokeStyle = '#b9a583';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ellipse(ctx, x, y + 1, 8, 2.4, '#8a6a4a');
  ctx.strokeStyle = '#5f7f9a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 7, y + 6);
  ctx.lineTo(x + 7, y + 6);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 10, y + 7, 4.5, -1.2, 1.2);
  ctx.strokeStyle = '#e8dcc4';
  ctx.lineWidth = 2.2;
  ctx.stroke();
}
function drawBambooStalk(ctx, x, topY, lean, color = '#4f9a63', leaves = true) {
  ctx.save();
  const bottomY = 438;
  ctx.beginPath();
  ctx.moveTo(x, bottomY);
  ctx.quadraticCurveTo(x + lean * 0.5, (bottomY + topY) / 2, x + lean, topY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = 'rgba(220, 245, 200, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let y = bottomY - 30; y > topY + 10; y -= 38) {
    const k = (bottomY - y) / (bottomY - topY);
    const cx = x + lean * k * k;
    ctx.beginPath();
    ctx.moveTo(cx - 5, y);
    ctx.lineTo(cx + 5, y);
    ctx.strokeStyle = '#2f6e46';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  if (leaves) {
    const fx = x + lean;
    const clusters = [
      [fx, topY + 8, -0.5, 22],
      [fx, topY + 8, 0.45, 20],
      [fx, topY + 34, -0.9, 18],
      [fx, topY + 36, 0.95, 17],
    ];
    for (const [lx, ly, ang, len] of clusters) {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.5, -7, len, 0);
      ctx.quadraticCurveTo(len * 0.5, 6, 0, 0);
      ctx.closePath();
      ctx.fillStyle = '#5bb276';
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}
function drawLanternBody(ctx) {
  fillRoundRect(ctx, 62, 340, 56, 14, 4, '#8b9994');
  fillRoundRect(ctx, 68, 334, 44, 10, 4, '#a7b5af');
  fillRoundRect(ctx, 80, 292, 20, 46, 4, '#9aa8a2');
  fillRoundRect(ctx, 83, 292, 6, 46, 3, '#bcc9c3');
  fillRoundRect(ctx, 68, 284, 44, 10, 4, '#8b9994');
  fillRoundRect(ctx, 64, 278, 52, 8, 4, '#a7b5af');
  fillRoundRect(ctx, 70, 232, 40, 48, 5, '#93a39d');
  strokeRoundRect(ctx, 70, 232, 40, 48, 5, '#5f706c', 1.8);
  fillRoundRect(ctx, 78, 242, 24, 30, 3, '#2a3338');
  ctx.beginPath();
  ctx.moveTo(54, 232);
  ctx.quadraticCurveTo(66, 226, 70, 214);
  ctx.lineTo(110, 214);
  ctx.quadraticCurveTo(114, 226, 126, 232);
  ctx.closePath();
  ctx.fillStyle = '#7f8f8a';
  ctx.fill();
  ctx.strokeStyle = '#4f5f5b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#b8c4bf';
  ctx.beginPath();
  ctx.moveTo(62, 228);
  ctx.quadraticCurveTo(72, 222, 76, 216);
  ctx.lineTo(104, 216);
  ctx.quadraticCurveTo(108, 222, 118, 228);
  ctx.closePath();
  ctx.fill();
  circle(ctx, 90, 208, 6, '#8b9994', '#4f5f5b', 1.6);
}
export const pagoda = {
  id: 'pagoda',
  roman: 'IV',
  name: 'Tea Garden Pagoda',
  short: 'Pagoda',
  caption: 'Mist, koi and plum wine',
  accent: '#ff8b7b',
  differences: [
    {
      id: 'plaque-symbol',
      x: 476,
      y: 128,
      r: 26,
      draw(ctx, variant) {
        ctx.save();
        if (variant === 'A') {
          circle(ctx, 476, 128, 7, '#ffd166');
          for (let i = 0; i < 8; i += 1) {
            const a = (i * Math.PI) / 4;
            line(ctx, 476 + Math.cos(a) * 10, 128 + Math.sin(a) * 10, 476 + Math.cos(a) * 14, 128 + Math.sin(a) * 14, '#ffd166', 2.2);
          }
        } else {
          ctx.beginPath();
          ctx.arc(476, 128, 10, 0.6, Math.PI * 2 - 0.6);
          ctx.quadraticCurveTo(470, 128, 476 + Math.cos(0.6) * 10, 128 + Math.sin(0.6) * 10);
          ctx.closePath();
          ctx.fillStyle = '#ffd166';
          ctx.fill();
          circle(ctx, 482, 122, 2, '#ffe9b0');
        }
        ctx.restore();
      },
    },
    {
      id: 'lantern-glow',
      x: 90,
      y: 258,
      r: 34,
      draw(ctx, variant) {
        ctx.save();
        if (variant === 'A') {
          radialGlow(ctx, 90, 258, 34, 'rgba(255, 210, 110, 0.55)');
          fillRoundRect(ctx, 78, 242, 24, 30, 3, '#ffcf6e');
          fillRoundRect(ctx, 81, 245, 18, 24, 2, '#fff0b8');
          line(ctx, 90, 244, 90, 270, '#8a5a16', 2.4);
          line(ctx, 79, 257, 101, 257, '#8a5a16', 2.4);
        } else {
          fillRoundRect(ctx, 78, 242, 24, 30, 3, '#20282e');
          fillRoundRect(ctx, 81, 245, 18, 24, 2, '#2c373e');
          line(ctx, 90, 244, 90, 270, '#4c5a60', 2.4);
          line(ctx, 79, 257, 101, 257, '#4c5a60', 2.4);
        }
        ctx.restore();
      },
    },
    {
      id: 'umbrella-pattern',
      x: 312,
      y: 130,
      r: 60,
      draw(ctx, variant) {
        ctx.save();
        umbrellaPath(ctx);
        ctx.clip();
        if (variant === 'A') {
          for (let i = 0; i < 5; i += 1) {
            const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
            ellipse(ctx, 318 + Math.cos(a) * 9, 124 + Math.sin(a) * 9, 7.5, 5.5, '#fff1d6', null, 1, a);
          }
          circle(ctx, 318, 124, 4.2, '#ffd166');
          ctx.strokeStyle = 'rgba(255, 241, 214, 0.85)';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(318, 132, 27, -2.35, -0.7);
          ctx.stroke();
          for (const [dx, dy] of [[288, 146], [342, 150], [296, 108]]) circle(ctx, dx, dy, 2.4, '#fff1d6');
        } else {
          ctx.strokeStyle = '#ffd166';
          ctx.lineWidth = 4;
          for (const yBase of [112, 126, 140]) {
            ctx.beginPath();
            ctx.moveTo(272, yBase);
            for (let x = 272; x <= 368; x += 12) {
              ctx.lineTo(x, yBase + (Math.floor((x - 272) / 12) % 2 === 0 ? -5 : 5));
            }
            ctx.stroke();
          }
          for (const [dx, dy] of [[292, 152], [336, 112], [352, 132]]) circle(ctx, dx, dy, 3, '#ffe9b0');
        }
        ctx.restore();
      },
    },
    {
      id: 'tea-cups',
      x: 342,
      y: 356,
      r: 26,
      draw(ctx, variant) {
        drawCup(ctx, 240, 350);
        drawCup(ctx, 316, 350);
        if (variant === 'A') drawCup(ctx, 342, 350);
      },
    },
    {
      id: 'koi-color',
      x: 156,
      y: 412,
      r: 38,
      draw(ctx, variant) {
        const body = variant === 'A' ? '#ff7a45' : '#7c8cff';
        const patch = variant === 'A' ? '#fff0dd' : '#e3e8ff';
        const fin = variant === 'A' ? '#ffb37a' : '#b6c0ff';
        ctx.save();
        ctx.translate(156, 412);
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.quadraticCurveTo(30, -12, 36, -9);
        ctx.quadraticCurveTo(30, 0, 36, 9);
        ctx.quadraticCurveTo(30, 12, 18, 0);
        ctx.closePath();
        ctx.fillStyle = fin;
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(0, 0, 23, 10, -0.12, 0, Math.PI * 2);
        ctx.fillStyle = body;
        ctx.fill();
        ctx.strokeStyle = 'rgba(40, 20, 20, 0.3)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(-4, -1, 9, 5.5, 0.2, 0, Math.PI * 2);
        ctx.fillStyle = patch;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-2, 6);
        ctx.quadraticCurveTo(4, 16, 12, 10);
        ctx.closePath();
        ctx.fillStyle = fin;
        ctx.fill();
        circle(ctx, -16, -2, 2.4, '#201418');
        line(ctx, -23, 2, -28, 5, 'rgba(255,255,255,0.7)', 1.4);
        line(ctx, -23, 4, -27, 8, 'rgba(255,255,255,0.7)', 1.4);
        ctx.restore();
      },
    },
    {
      id: 'bridge-baluster',
      x: 390,
      y: 274,
      r: 26,
      draw(ctx, variant) {
        if (variant !== 'A') return;
        fillRoundRect(ctx, 386, 260, 8, 25, 3, '#d4573f');
        fillRoundRect(ctx, 384.5, 257, 11, 5, 2.5, '#f1c873');
      },
    },
    {
      id: 'bamboo-stalk',
      x: 528,
      y: 284,
      r: 44,
      hits: [
        { x: 532, y: 196, r: 44 },
        { x: 528, y: 284, r: 44 },
        { x: 529, y: 374, r: 38 },
        { x: 530, y: 424, r: 26 },
      ],
      draw(ctx, variant) {
        if (variant === 'A') drawBambooStalk(ctx, 528, 156, 10, '#57a76d');
      },
    },
    {
      id: 'petal-drift',
      x: 160,
      y: 238,
      r: 26,
      draw(ctx, variant) {
        if (variant !== 'A') return;
        ctx.save();
        ellipse(ctx, 157, 234, 8, 4.5, '#ffc2d4', '#e78aa8', 1, -0.55);
        ellipse(ctx, 166, 247, 5.5, 3.2, '#ffd3e0', '#e78aa8', 1, 0.4);
        ctx.restore();
      },
    },
  ],
  paintScene(ctx, variant, t) {
    fillV(ctx, 0, 0, 576, 250, [
      [0, '#5aa79c'],
      [0.42, '#a9cfb4'],
      [0.75, '#f2d6ab'],
      [1, '#f8e7c8'],
    ]);
    radialGlow(ctx, 130, 176, 120, 'rgba(255, 235, 190, 0.55)');
    ctx.save();
    for (const [yBase, amp, color, seed] of [[176, 26, '#6fa39b', 1], [204, 22, '#4f8983', 2], [232, 18, '#3a746f', 3]]) {
      ctx.beginPath();
      ctx.moveTo(0, yBase + 30);
      for (let x = 0; x <= 576; x += 24) {
        const yy = yBase - Math.sin(x * 0.014 + seed) * amp * 0.55 - Math.sin(x * 0.031 + seed * 2.1) * amp * 0.35;
        ctx.lineTo(x, yy);
      }
      ctx.lineTo(576, yBase + 40);
      ctx.lineTo(0, yBase + 40);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }
    ctx.restore();
    const mist = ctx.createLinearGradient(0, 190, 0, 250);
    mist.addColorStop(0, 'rgba(255, 246, 226, 0)');
    mist.addColorStop(0.5, 'rgba(255, 246, 226, 0.35)');
    mist.addColorStop(1, 'rgba(255, 246, 226, 0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, 190, 576, 60);
    ctx.save();
    fillRoundRect(ctx, 448, 100, 128, 78, 2, '#2a1d25');
    fillRoundRect(ctx, 432, 96, 144, 12, 4, '#7e2a27');
    fillRoundRect(ctx, 432, 96, 144, 4, 2, '#b5483a');
    for (const px of [440, 560]) {
      fillRoundRect(ctx, px - 6, 102, 12, 76, 2, '#8f2f2a');
      fillRoundRect(ctx, px - 6, 102, 4, 76, 2, '#b5483a');
    }
    for (let lx = 472; lx <= 536; lx += 12) {
      line(ctx, lx, 118, lx, 162, 'rgba(214, 164, 94, 0.45)', 2);
    }
    line(ctx, 468, 140, 540, 140, 'rgba(214, 164, 94, 0.45)', 2);
    ctx.beginPath();
    ctx.moveTo(386, 92);
    ctx.quadraticCurveTo(470, 94, 576, 26);
    ctx.lineTo(576, 66);
    ctx.quadraticCurveTo(494, 118, 404, 112);
    ctx.closePath();
    ctx.fillStyle = '#245b5b';
    ctx.fill();
    ctx.strokeStyle = '#e9c46a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(390, 94);
    ctx.quadraticCurveTo(470, 94, 576, 28);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(406, 110);
    ctx.quadraticCurveTo(496, 112, 576, 64);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(12, 40, 42, 0.55)';
    ctx.lineWidth = 2;
    for (let i = 1; i < 9; i += 1) {
      const k = i / 9;
      const topX = 470 + k * 106;
      const topY = 72 - k * 42;
      const botX = 414 + k * 162;
      const botY = 110 - k * 42;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.lineTo(botX, botY);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(386, 92);
    ctx.quadraticCurveTo(374, 88, 376, 78);
    ctx.strokeStyle = '#e9c46a';
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.restore();
    line(ctx, 464, 104, 464, 112, '#c98b2e', 2.4);
    line(ctx, 488, 104, 488, 112, '#c98b2e', 2.4);
    fillRoundRect(ctx, 450, 110, 52, 36, 5, '#24161d');
    strokeRoundRect(ctx, 450, 110, 52, 36, 5, '#e9c46a', 2.6);
    strokeRoundRect(ctx, 453.5, 113.5, 45, 29, 3, 'rgba(233, 196, 106, 0.4)', 1);
    fillV(ctx, 0, 304, 576, 176, [
      [0, '#4c8a66'],
      [0.5, '#347053'],
      [1, '#1d4338'],
    ]);
    for (const [mx, my, rx, ry, c] of [[420, 360, 70, 26, '#3f7d5b'], [90, 430, 80, 30, '#2c6149'], [350, 450, 90, 26, '#2f6a50']]) {
      ellipse(ctx, mx, my, rx, ry, c);
    }
    fillV(ctx, 300, 306, 276, 40, [
      [0, '#2f7d79'],
      [1, '#1c5a5e'],
    ]);
    ctx.strokeStyle = 'rgba(200, 245, 235, 0.28)';
    ctx.lineWidth = 1.6;
    for (const [y, x0, x1] of [[318, 330, 392], [326, 480, 552], [334, 360, 440], [320, 520, 566]]) {
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.quadraticCurveTo((x0 + x1) / 2, y - 4, x1, y);
      ctx.stroke();
    }
    drawBambooStalk(ctx, 478, 196, -6, '#3f8a5a', true);
    drawBambooStalk(ctx, 500, 172, 8, '#46935f', true);
    drawBambooStalk(ctx, 556, 180, -8, '#3f8a5a', true);
    drawBambooStalk(ctx, 568, 250, 6, '#347a50', false);
    for (const [lx, ly, ang] of [[548, 392, 0.5], [560, 402, -0.4], [534, 408, 0.2], [566, 380, 0.8]]) {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 7, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#3f8a5a';
      ctx.fill();
      ctx.restore();
    }
    ctx.save();
    for (const px of [352, 464]) {
      fillRoundRect(ctx, px - 5, 312, 10, 36, 3, '#7e2a27');
    }
    ctx.beginPath();
    ctx.moveTo(336, 314);
    ctx.quadraticCurveTo(408, 232, 480, 314);
    ctx.strokeStyle = '#8f2f2a';
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(336, 312);
    ctx.quadraticCurveTo(408, 230, 480, 312);
    ctx.strokeStyle = '#c14e3a';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(336, 286);
    ctx.quadraticCurveTo(408, 204, 480, 286);
    ctx.strokeStyle = '#d4573f';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(336, 284);
    ctx.quadraticCurveTo(408, 202, 480, 284);
    ctx.strokeStyle = '#f1c873';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    for (const px of [336, 480]) {
      fillRoundRect(ctx, px - 6, 272, 12, 48, 4, '#b5402f');
      circle(ctx, px, 266, 7, '#f1c873', '#8a5a16', 1.6);
    }
    const balusterAt = (x) => {
      const tPos = (x - 336) / 144;
      const yRail = (1 - tPos) * (1 - tPos) * 286 + 2 * (1 - tPos) * tPos * 204 + tPos * tPos * 286;
      const yDeck = (1 - tPos) * (1 - tPos) * 314 + 2 * (1 - tPos) * tPos * 232 + tPos * tPos * 314;
      fillRoundRect(ctx, x - 4, yRail + 2, 8, yDeck - yRail - 2, 3, '#c14e3a');
      fillRoundRect(ctx, x - 4, yRail + 1, 8, 4, 2, '#e9c46a');
    };
    for (const bx of [354, 372, 426, 444, 462]) balusterAt(bx);
    ctx.restore();
    ctx.save();
    const pond = new Path2D();
    pond.moveTo(0, 346);
    pond.bezierCurveTo(88, 334, 220, 340, 318, 344);
    pond.lineTo(318, 480);
    pond.lineTo(0, 480);
    pond.closePath();
    const water = ctx.createLinearGradient(0, 344, 0, 480);
    water.addColorStop(0, '#2e827d');
    water.addColorStop(1, '#124650');
    ctx.fillStyle = water;
    ctx.fill(pond);
    ctx.strokeStyle = '#98a8a0';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 344);
    ctx.bezierCurveTo(88, 332, 220, 338, 318, 342);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 341);
    ctx.bezierCurveTo(88, 329, 220, 335, 318, 339);
    ctx.stroke();
    ctx.clip(pond);
    ctx.strokeStyle = 'rgba(200, 245, 235, 0.22)';
    ctx.lineWidth = 1.8;
    for (const [rx, ry, rr] of [[120, 396, 34], [228, 438, 26], [64, 456, 22], [270, 386, 18]]) {
      ctx.beginPath();
      ctx.ellipse(rx, ry, rr, rr * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (const [lx, ly, lr] of [[54, 384, 15], [98, 452, 17], [206, 452, 14], [272, 420, 12]]) {
      ctx.beginPath();
      ctx.ellipse(lx, ly, lr, lr * 0.55, 0.1, 0.4, Math.PI * 2 - 0.2);
      ctx.lineTo(lx, ly);
      ctx.closePath();
      ctx.fillStyle = '#3f9a6a';
      ctx.fill();
      ctx.strokeStyle = '#256845';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (i - 2) * 0.5;
      ellipse(ctx, 206 + Math.cos(a) * 7, 447 + Math.sin(a) * 5, 5, 2.6, '#ffd3e0', '#e78aa8', 1, a);
    }
    for (const [px, py] of [[44, 360], [150, 470], [238, 394]]) {
      ellipse(ctx, px, py, 6, 3.4, '#ffc2d4', null, 1, 0.4);
    }
    ctx.restore();
    for (const [sx, sy, rx, ry] of [[338, 420, 26, 11], [392, 438, 28, 12], [452, 428, 24, 10], [506, 446, 26, 11]]) {
      ellipse(ctx, sx, sy, rx, ry, '#7d8a80', '#4c5a55', 1.6);
      ellipse(ctx, sx - 4, sy - 3, rx * 0.55, ry * 0.5, 'rgba(255,255,255,0.14)');
    }
    drawLanternBody(ctx);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#5a3a30';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-6, 122);
    ctx.quadraticCurveTo(56, 92, 112, 106);
    ctx.quadraticCurveTo(144, 112, 170, 78);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(66, 102);
    ctx.quadraticCurveTo(84, 70, 118, 52);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(112, 106);
    ctx.quadraticCurveTo(132, 138, 162, 142);
    ctx.stroke();
    for (const [bx, by, br] of [[24, 112, 11], [58, 96, 12], [92, 74, 10], [122, 56, 11], [140, 92, 9], [160, 80, 10], [148, 132, 9], [82, 118, 8]]) {
      for (let i = 0; i < 5; i += 1) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5 + bx * 0.01;
        circle(ctx, bx + Math.cos(a) * br * 0.55, by + Math.sin(a) * br * 0.55, br * 0.46, i % 2 ? '#ffd3e0' : '#ffbccf');
      }
      circle(ctx, bx, by, br * 0.24, '#f6a23c');
    }
    ctx.restore();
    ellipse(ctx, 118, 190, 7, 4, '#ffc2d4', '#e78aa8', 1, 0.5);
    ellipse(ctx, 52, 244, 6.5, 3.6, '#ffc2d4', '#e78aa8', 1, -0.3);
    ellipse(ctx, 196, 300, 6, 3.4, '#ffd3e0', '#e78aa8', 1, 0.8);
    ctx.save();
    line(ctx, 285, 120, 294, 356, '#7a4a2a', 7);
    line(ctx, 287, 120, 296, 356, '#a06a42', 2.2);
    umbrellaPath(ctx);
    const ug = ctx.createLinearGradient(180, 50, 390, 160);
    ug.addColorStop(0, '#e25a48');
    ug.addColorStop(0.55, '#c33e35');
    ug.addColorStop(1, '#8f2827');
    ctx.fillStyle = ug;
    ctx.fill();
    ctx.strokeStyle = '#6f1f1f';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(74, 16, 16, 0.42)';
    ctx.lineWidth = 2;
    const apex = [285, 38];
    for (const [rx, ry] of [[184, 152], [214, 152], [250, 152], [285, 154], [320, 152], [356, 152], [386, 152]]) {
      line(ctx, apex[0], apex[1], rx, ry, 'rgba(74, 16, 16, 0.42)', 2);
    }
    ctx.strokeStyle = 'rgba(255, 190, 160, 0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(204, 132);
    ctx.quadraticCurveTo(238, 62, 285, 42);
    ctx.stroke();
    circle(ctx, 285, 36, 6, '#e9c46a', '#8a5a16', 1.8);
    ctx.restore();
    ctx.save();
    fillRoundRect(ctx, 204, 382, 178, 52, 10, '#7e3b46');
    fillRoundRect(ctx, 209, 387, 168, 42, 7, '#9c4a55');
    ctx.strokeStyle = 'rgba(255, 220, 190, 0.28)';
    ctx.lineWidth = 1.6;
    for (let x = 222; x < 372; x += 18) {
      ctx.beginPath();
      ctx.moveTo(x, 390);
      ctx.lineTo(x + 8, 426);
      ctx.stroke();
    }
    fillRoundRect(ctx, 226, 374, 12, 44, 4, '#5f3a26');
    fillRoundRect(ctx, 340, 374, 12, 44, 4, '#5f3a26');
    fillRoundRect(ctx, 214, 356, 150, 24, 8, '#7a4a2e');
    fillRoundRect(ctx, 210, 342, 158, 22, 10, '#c08a58');
    ellipse(ctx, 289, 346, 74, 10, '#d9a26c');
    ellipse(ctx, 272, 332, 19, 17, '#6b4038');
    ellipse(ctx, 268, 330, 12, 10, '#8f5a4e');
    ellipse(ctx, 272, 316, 9, 4, '#6b4038');
    circle(ctx, 272, 311, 3.6, '#e9c46a');
    ctx.beginPath();
    ctx.moveTo(289, 328);
    ctx.quadraticCurveTo(304, 324, 306, 312);
    ctx.strokeStyle = '#6b4038';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(251, 332, 9, 1.4, 4.9);
    ctx.strokeStyle = '#6b4038';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.4)';
    ctx.lineWidth = 2;
    for (const sx of [302, 310]) {
      ctx.beginPath();
      ctx.moveTo(sx, 302);
      ctx.bezierCurveTo(sx - 8, 288, sx + 8, 276, sx, 262);
      ctx.stroke();
    }
    ctx.restore();
    for (const d of this.differences) d.draw(ctx, variant, t);
    vignette(ctx, 576, 480, 0.3);
  },
};
