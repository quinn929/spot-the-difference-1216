import { fillV, fillRoundRect, strokeRoundRect, radialGlow, circle, ellipse, drawStar, line, vignette } from '../paint.js';
function drawBook(ctx, x, bottomY, w, h, color, band) {
  fillRoundRect(ctx, x, bottomY - h, w, h, 3, color);
  fillRoundRect(ctx, x, bottomY - h + 5, w, 3, 1.5, 'rgba(255, 230, 180, 0.55)');
  fillRoundRect(ctx, x, bottomY - 5, w, 3, 1.5, 'rgba(255, 230, 180, 0.5)');
  if (band) {
    fillRoundRect(ctx, x + w * 0.2, bottomY - h * 0.62, w * 0.6, 2.4, 1.2, band);
  }
}
function drawBottle(ctx, x, y, variant, t) {
  const isA = variant === 'A';
  const liquid = isA ? '#4ade80' : '#f472b6';
  const glow = isA ? 'rgba(74, 222, 128, 0.4)' : 'rgba(244, 114, 182, 0.4)';
  ctx.save();
  radialGlow(ctx, x, y + 4, 34, glow);
  fillRoundRect(ctx, x - 5, y - 48, 10, 8, 2, '#c98b4e');
  fillRoundRect(ctx, x - 6, y - 42, 12, 22, 4, 'rgba(190, 230, 235, 0.55)');
  ctx.strokeStyle = 'rgba(230, 250, 255, 0.7)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x - 6, y - 42, 12, 22);
  circle(ctx, x, y, 22, 'rgba(190, 230, 235, 0.22)', 'rgba(230, 250, 255, 0.75)', 2);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 19.5, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = liquid;
  ctx.fillRect(x - 22, y + 1, 44, 24);
  ellipse(ctx, x, y + 1, 19.5, 4, isA ? '#a7f3c8' : '#ffc0de');
  for (let i = 0; i < 3; i += 1) {
    const by = y + 8 + i * 4 + Math.sin(t * 2 + i) * 1.2;
    circle(ctx, x - 6 + i * 6, by, 1.8 + (i % 2) * 0.8, 'rgba(255,255,255,0.55)');
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, 15, 3.5, 4.25);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();
}
function drawBalance(ctx, variant) {
  const cx = 424;
  const baseY = 310;
  const pivotY = 242;
  const tilt = variant === 'A' ? -0.2 : 0.2;
  ctx.save();
  ellipse(ctx, cx, baseY, 38, 8, '#b98535', '#7a521b', 1.8);
  ellipse(ctx, cx, baseY - 4, 30, 6, '#d9a64c');
  fillRoundRect(ctx, cx - 5, pivotY, 10, baseY - pivotY, 4, '#c58f38');
  fillRoundRect(ctx, cx - 2, pivotY + 4, 3, baseY - pivotY - 8, 1.5, '#f1c873');
  circle(ctx, cx, pivotY, 8, '#e0ac4e', '#7a521b', 2);
  ctx.save();
  ctx.translate(cx, pivotY);
  ctx.rotate(tilt);
  fillRoundRect(ctx, -50, -4, 100, 8, 4, '#e0ac4e');
  fillRoundRect(ctx, -48, -3, 96, 2.4, 1.2, '#ffe9b0');
  for (const side of [-44, 44]) {
    circle(ctx, side, 2, 4, '#7a521b');
    line(ctx, side, 4, side - 12, 32, '#c98b2e', 1.6);
    line(ctx, side, 4, side + 12, 32, '#c98b2e', 1.6);
    ctx.beginPath();
    ctx.ellipse(side, 34, 18, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e0ac4e';
    ctx.fill();
    ctx.strokeStyle = '#7a521b';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(side, 34, 15, 4, 0, 0, Math.PI);
    ctx.fillStyle = '#8a5f22';
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}
export const cellar = {
  id: 'cellar',
  roman: 'V',
  name: "Alchemist's Cellar",
  short: 'Cellar',
  caption: 'Mind the bubbling vials',
  accent: '#b794f6',
  differences: [
    {
      id: 'potion-color',
      x: 82,
      y: 128,
      r: 32,
      draw(ctx, variant, t) {
        drawBottle(ctx, 82, 128, variant, t);
      },
    },
    {
      id: 'skull-teeth',
      x: 176,
      y: 138,
      r: 28,
      draw(ctx, variant) {
        ctx.save();
        circle(ctx, 176, 118, 19, '#ece4d0');
        circle(ctx, 176, 118, 19, null, '#9a8f7a', 1.6);
        ellipse(ctx, 160, 128, 5, 7, '#d6ccb6');
        ellipse(ctx, 192, 128, 5, 7, '#d6ccb6');
        ellipse(ctx, 169, 120, 5.4, 6.2, '#2a2224');
        ellipse(ctx, 183, 120, 5.4, 6.2, '#2a2224');
        circle(ctx, 170, 121, 1.3, '#6b5cff');
        circle(ctx, 184, 121, 1.3, '#6b5cff');
        ctx.beginPath();
        ctx.moveTo(176, 125);
        ctx.lineTo(172.5, 132);
        ctx.lineTo(179.5, 132);
        ctx.closePath();
        ctx.fillStyle = '#3a3033';
        ctx.fill();
        fillRoundRect(ctx, 158, 131, 36, 23, 6, '#e4dbc4');
        fillRoundRect(ctx, 161, 136, 30, 14, 3, '#2a2224');
        const toothX = variant === 'A' ? [163, 170.4, 177.8, 185.2] : [163, 170.4];
        for (const tx of toothX) {
          fillRoundRect(ctx, tx, 138, 6.2, 12, 2, '#f7f1e2');
        }
        ctx.restore();
      },
    },
    {
      id: 'candle-flame',
      x: 308,
      y: 114,
      r: 30,
      draw(ctx, variant, t) {
        const xs = [268, 288, 308];
        xs.forEach((x, i) => {
          const lit = variant === 'A' || i < 2;
          if (!lit) {
            line(ctx, x, 116, x + 1, 110, '#2a2224', 2);
            return;
          }
          const flick = Math.sin(t * 6 + i * 1.7) * 1.5;
          radialGlow(ctx, x, 112, 26, 'rgba(255, 190, 90, 0.35)');
          ctx.beginPath();
          ctx.moveTo(x, 104 + flick);
          ctx.quadraticCurveTo(x + 7, 112, x, 121);
          ctx.quadraticCurveTo(x - 7, 112, x, 104 + flick);
          ctx.fillStyle = '#ffb347';
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(x, 110 + flick * 0.4);
          ctx.quadraticCurveTo(x + 3.4, 114, x, 120);
          ctx.quadraticCurveTo(x - 3.4, 114, x, 110 + flick * 0.4);
          ctx.fillStyle = '#fff2b0';
          ctx.fill();
        });
      },
    },
    {
      id: 'constellation-link',
      x: 475,
      y: 108,
      r: 34,
      draw(ctx, variant) {
        const stars = [[390, 78], [424, 130], [458, 84], [492, 132], [516, 92]];
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 226, 150, 0.85)';
        ctx.lineWidth = 2.4;
        for (let i = 0; i < stars.length - 1; i += 1) {
          if (variant === 'B' && i === 2) continue;
          const [x1, y1] = stars[i];
          const [x2, y2] = stars[i + 1];
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        for (const [sx, sy] of stars) {
          radialGlow(ctx, sx, sy, 12, 'rgba(255, 230, 160, 0.45)');
          drawStar(ctx, sx, sy, 4, 6, 2.2, '#ffe9b0', 0.3);
          circle(ctx, sx, sy, 2.4, '#fff7dc');
        }
        for (const [sx, sy] of [[414, 72], [448, 156], [504, 156], [382, 160], [496, 62]]) {
          circle(ctx, sx, sy, 1.6, 'rgba(255, 236, 190, 0.7)');
        }
        ctx.restore();
      },
    },
    {
      id: 'balance-tilt',
      x: 424,
      y: 264,
      r: 70,
      draw(ctx, variant) {
        drawBalance(ctx, variant);
      },
    },
    {
      id: 'book-symbol',
      x: 132,
      y: 296,
      r: 26,
      draw(ctx, variant) {
        if (variant === 'A') {
          drawStar(ctx, 132, 296, 5, 9.5, 4.2, '#ffd166', -Math.PI / 2, '#7a521b', 1.2);
        } else {
          ctx.beginPath();
          ctx.arc(132, 296, 9, 0.55, Math.PI * 2 - 0.55);
          ctx.quadraticCurveTo(126, 296, 132 + Math.cos(0.55) * 9, 296 + Math.sin(0.55) * 9);
          ctx.closePath();
          ctx.fillStyle = '#ffd166';
          ctx.fill();
          ctx.strokeStyle = '#7a521b';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      },
    },
    {
      id: 'cauldron-bubble',
      x: 286,
      y: 334,
      r: 26,
      draw(ctx, variant, t) {
        if (variant !== 'A') return;
        ctx.save();
        for (const [bx, by, br, ph] of [[288, 330, 8.5, 0], [297, 347, 5.5, 1.4], [278, 351, 4.2, 2.6]]) {
          const bob = Math.sin(t * 2.2 + ph) * 2;
          circle(ctx, bx, by + bob, br, 'rgba(150, 245, 170, 0.28)', 'rgba(190, 255, 200, 0.85)', 1.6);
          circle(ctx, bx - br * 0.3, by + bob - br * 0.3, br * 0.24, 'rgba(255,255,255,0.8)');
        }
        ctx.restore();
      },
    },
    {
      id: 'mouse-tail',
      x: 526,
      y: 436,
      r: 28,
      draw(ctx, variant) {
        ctx.save();
        ctx.strokeStyle = '#c98a9a';
        ctx.lineWidth = 3.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(501, 447);
        if (variant === 'A') {
          ctx.bezierCurveTo(520, 452, 540, 442, 536, 424);
          ctx.quadraticCurveTo(532, 412, 524, 418);
        } else {
          ctx.quadraticCurveTo(512, 453, 518, 448);
        }
        ctx.stroke();
        ctx.restore();
      },
    },
  ],
  paintScene(ctx, variant, t) {
    fillV(ctx, 0, 0, 576, 480, [
      [0, '#2a1f3d'],
      [0.55, '#241a35'],
      [1, '#160f24'],
    ]);
    ctx.save();
    ctx.strokeStyle = 'rgba(140, 110, 180, 0.13)';
    ctx.lineWidth = 1.4;
    for (let row = 0; row < 14; row += 1) {
      const y = row * 28 + 6;
      const offset = row % 2 ? 28 : 0;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(576, y);
      ctx.stroke();
      for (let x = offset; x < 576; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 28);
        ctx.stroke();
      }
    }
    ctx.restore();
    fillV(ctx, 0, 0, 576, 22, [
      [0, '#3a2a44'],
      [1, '#1d1429'],
    ]);
    ctx.fillStyle = 'rgba(255, 220, 160, 0.14)';
    ctx.fillRect(0, 21, 576, 2);
    line(ctx, 34, 22, 34, 74, '#9a8458', 2);
    ctx.save();
    ctx.translate(34, 74);
    for (const [ang, len, col] of [[-0.5, 30, '#7a6a9a'], [-0.2, 36, '#5c7a6e'], [0.2, 32, '#8a6a8a'], [0.5, 26, '#6a8a7a']]) {
      ctx.save();
      ctx.rotate(ang);
      ellipse(ctx, 0, len / 2, 5, len / 2, col);
      ctx.restore();
    }
    fillRoundRect(ctx, -8, 30, 16, 6, 2, '#c98b4e');
    ctx.restore();
    fillV(ctx, 0, 386, 576, 94, [
      [0, '#2a2438'],
      [1, '#120e1e'],
    ]);
    line(ctx, 0, 386, 576, 386, 'rgba(170, 140, 210, 0.25)', 2.4);
    ctx.strokeStyle = 'rgba(170, 140, 210, 0.12)';
    ctx.lineWidth = 1.6;
    for (const y of [412, 442, 466]) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(576, y);
      ctx.stroke();
    }
    for (let i = 0; i < 8; i += 1) {
      const x = 20 + i * 78;
      ctx.beginPath();
      ctx.moveTo(x, 386);
      ctx.lineTo(x - 14, 480);
      ctx.stroke();
    }
    for (const shelfY of [156, 236, 316]) {
      fillRoundRect(ctx, 28, shelfY, 306, 10, 3, '#5a3a2a');
      fillRoundRect(ctx, 28, shelfY, 306, 3.4, 2, '#8a5e3e');
      ctx.fillStyle = '#3f2620';
      ctx.fillRect(44, shelfY + 10, 8, 14);
      ctx.fillRect(310, shelfY + 10, 8, 14);
    }
    for (const cx of [268, 288, 308]) {
      fillRoundRect(ctx, cx - 7, 148, 14, 8, 3, '#c58f38');
      fillRoundRect(ctx, cx - 4.5, 116, 9, 34, 3, '#f1e6cf');
      fillRoundRect(ctx, cx - 4.5, 116, 3, 34, 1.5, '#fff7e6');
      line(ctx, cx, 116, cx, 111, '#3a2c28', 1.8);
    }
    ellipse(ctx, 176, 155, 24, 4, 'rgba(0,0,0,0.25)');
    for (let i = 0; i < 3; i += 1) {
      ellipse(ctx, 124, 151 - i * 4, 10, 3.6, '#d9a64c', '#7a521b', 1.1);
    }
    ctx.save();
    fillRoundRect(ctx, 52, 196, 28, 40, 5, 'rgba(190, 220, 230, 0.25)');
    strokeRoundRect(ctx, 52, 196, 28, 40, 5, 'rgba(220, 240, 250, 0.6)', 1.6);
    fillRoundRect(ctx, 55, 216, 22, 17, 3, '#8a6ad0');
    fillRoundRect(ctx, 49, 192, 34, 6, 2, '#c98b4e');
    fillRoundRect(ctx, 96, 204, 22, 32, 4, 'rgba(190, 220, 230, 0.25)');
    strokeRoundRect(ctx, 96, 204, 22, 32, 4, 'rgba(220, 240, 250, 0.6)', 1.6);
    fillRoundRect(ctx, 98, 218, 18, 15, 3, '#4aa6a0');
    fillRoundRect(ctx, 93, 200, 28, 6, 2, '#c98b4e');
    ctx.beginPath();
    ctx.moveTo(146, 218);
    ctx.lineTo(184, 218);
    ctx.quadraticCurveTo(180, 236, 165, 236);
    ctx.quadraticCurveTo(150, 236, 146, 218);
    ctx.closePath();
    ctx.fillStyle = '#9a94b0';
    ctx.fill();
    ctx.strokeStyle = '#5f5a78';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    line(ctx, 170, 220, 188, 198, '#7a7494', 6);
    for (const [sx, sy, sw] of [[216, 220, 44], [222, 228, 38], [230, 210, 30]]) {
      fillRoundRect(ctx, sx, sy, sw, 12, 6, '#e2d3b4');
      circle(ctx, sx + sw, sy + 6, 6, '#cbb894', '#9a8862', 1.3);
    }
    fillRoundRect(ctx, 276, 210, 24, 26, 4, '#5a7a6e');
    fillRoundRect(ctx, 280, 206, 16, 6, 2, '#c98b4e');
    ctx.restore();
    const books = [
      [42, 38, '#54407a', '#c9a0ff'],
      [66, 34, '#2f6b70', '#8fe0d4'],
      [90, 40, '#7a4a3a', '#f1c873'],
      [120, 40, '#c23b4a', null],
      [150, 36, '#3a5a8a', '#9fc4ff'],
      [174, 42, '#6b5a2f', '#ffe9b0'],
    ];
    for (const [bx, bh, col, band] of books) {
      const bw = bx === 120 ? 24 : 20;
      drawBook(ctx, bx, 316, bw, bh, col, band);
    }
    ellipse(ctx, 268, 304, 20, 16, '#4a3a62');
    ellipse(ctx, 268, 302, 12, 9, '#9a7aff');
    circle(ctx, 264, 300, 2, '#e6dbff');
    circle(ctx, 274, 304, 1.6, '#e6dbff');
    ctx.save();
    fillRoundRect(ctx, 350, 44, 186, 150, 6, '#3a2a2a');
    fillRoundRect(ctx, 354, 48, 178, 142, 4, '#6b5236');
    fillRoundRect(ctx, 360, 54, 166, 130, 2, '#2f2a4a');
    const chartGlow = ctx.createLinearGradient(360, 54, 526, 184);
    chartGlow.addColorStop(0, 'rgba(120, 100, 200, 0.35)');
    chartGlow.addColorStop(1, 'rgba(30, 24, 60, 0.1)');
    ctx.fillStyle = chartGlow;
    ctx.fillRect(360, 54, 166, 130);
    ctx.strokeStyle = 'rgba(180, 160, 255, 0.12)';
    ctx.lineWidth = 1;
    for (let gx = 382; gx < 526; gx += 28) line(ctx, gx, 54, gx, 184, 'rgba(180, 160, 255, 0.12)', 1);
    for (let gy = 74; gy < 184; gy += 26) line(ctx, 360, gy, 526, gy, 'rgba(180, 160, 255, 0.12)', 1);
    for (const [px, py] of [[362, 56], [524, 56], [362, 182], [524, 182]]) circle(ctx, px, py, 3.4, '#c98b2e');
    ctx.restore();
    fillV(ctx, 352, 316, 156, 100, [
      [0, '#4a2f36'],
      [1, '#2c1a24'],
    ]);
    fillRoundRect(ctx, 346, 306, 168, 12, 4, '#7a4a3a');
    fillRoundRect(ctx, 346, 306, 168, 4, 2, '#a86b4e');
    ctx.strokeStyle = 'rgba(20, 8, 14, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(364, 330, 62, 70);
    ctx.strokeRect(434, 330, 60, 70);
    circle(ctx, 426, 364, 4, '#c98b2e');
    circle(ctx, 432, 364, 4, '#c98b2e');
    ellipse(ctx, 362, 301, 8, 6, '#8a6ad0');
    ctx.save();
    radialGlow(ctx, 252, 360, 110, 'rgba(90, 230, 130, 0.18)');
    radialGlow(ctx, 252, 458, 80, 'rgba(255, 140, 60, 0.4)');
    fillRoundRect(ctx, 196, 464, 112, 11, 5, '#4a3022');
    fillRoundRect(ctx, 208, 458, 90, 9, 4, '#5f3e2a');
    for (const [fx, fh, ph] of [[218, 28, 0], [240, 36, 1.2], [264, 32, 2.1], [286, 26, 0.6]]) {
      const sway = Math.sin(t * 5 + ph) * 3;
      ctx.beginPath();
      ctx.moveTo(fx, 464);
      ctx.quadraticCurveTo(fx - 12, 464 - fh * 0.5, fx + sway, 464 - fh);
      ctx.quadraticCurveTo(fx + 12, 464 - fh * 0.5, fx, 464);
      ctx.fillStyle = '#ff8a3c';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fx, 462);
      ctx.quadraticCurveTo(fx - 6, 462 - fh * 0.35, fx + sway * 0.5, 462 - fh * 0.66);
      ctx.quadraticCurveTo(fx + 6, 462 - fh * 0.35, fx, 462);
      ctx.fillStyle = '#ffd166';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(190, 380);
    ctx.quadraticCurveTo(190, 446, 252, 450);
    ctx.quadraticCurveTo(314, 446, 314, 380);
    ctx.closePath();
    const iron = ctx.createLinearGradient(190, 380, 314, 450);
    iron.addColorStop(0, '#3a3648');
    iron.addColorStop(0.55, '#211d2e');
    iron.addColorStop(1, '#0f0c18');
    ctx.fillStyle = iron;
    ctx.fill();
    ctx.strokeStyle = '#4a465c';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(190, 392, 12, Math.PI * 0.5, Math.PI * 1.5);
    ctx.strokeStyle = '#4a465c';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(314, 392, 12, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    ellipse(ctx, 252, 380, 63, 14, '#2a2638', '#5a5670', 2.4);
    ellipse(ctx, 252, 381, 55, 10, '#2f6b45');
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(252, 381, 53, 9, 0, 0, Math.PI * 2);
    ctx.clip();
    ellipse(ctx, 252, 380, 53, 9, '#52c97a');
    ellipse(ctx, 238, 381, 22, 5, '#8ef09c');
    ellipse(ctx, 274, 383, 16, 4, '#7be38a');
    for (const [bx, by, br] of [[224, 380, 4], [244, 384, 3], [266, 379, 4.5], [284, 383, 3]]) {
      circle(ctx, bx, by, br, 'rgba(220, 255, 220, 0.75)', 'rgba(255,255,255,0.8)', 1);
    }
    ctx.restore();
    for (const [bx, by, br, ph] of [[222, 344, 5, 0.4], [231, 322, 3.6, 1.8], [214, 360, 3, 2.6], [250, 304, 3.2, 0.9]]) {
      const bob = Math.sin(t * 2 + ph) * 2.4;
      circle(ctx, bx, by + bob, br, 'rgba(150, 245, 170, 0.22)', 'rgba(190, 255, 200, 0.7)', 1.4);
    }
    ctx.restore();
    ctx.save();
    ellipse(ctx, 486, 447, 17, 10, '#9a96a8');
    ellipse(ctx, 490, 451, 13, 6, '#827e94');
    circle(ctx, 468, 443, 8, '#a8a4b6');
    circle(ctx, 473, 434, 5.5, '#b6b2c4', '#7a7690', 1.2);
    circle(ctx, 472, 434, 3, '#e2a4b4');
    circle(ctx, 466, 441, 1.8, '#181420');
    circle(ctx, 459, 445, 2.2, '#e2a4b4');
    line(ctx, 458, 445, 446, 441, 'rgba(230, 230, 240, 0.6)', 1.2);
    line(ctx, 458, 446, 446, 447, 'rgba(230, 230, 240, 0.6)', 1.2);
    ellipse(ctx, 476, 456, 4, 2.2, '#b6b2c4');
    ellipse(ctx, 494, 456, 4, 2.2, '#b6b2c4');
    ctx.restore();
    for (const d of this.differences) d.draw(ctx, variant, t);
    vignette(ctx, 576, 480, 0.38);
  },
};
