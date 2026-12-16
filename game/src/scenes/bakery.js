import { fillV, fillRoundRect, radialGlow, circle, ellipse, drawStar, line, vignette } from '../paint.js';
function drawLoaf(ctx, x, y, rx, ry, crust = '#c98342', score = '#f1b96b') {
  ellipse(ctx, x, y, rx, ry, crust);
  ellipse(ctx, x - rx * 0.18, y - ry * 0.3, rx * 0.6, ry * 0.42, score);
  ctx.strokeStyle = 'rgba(110, 58, 24, 0.55)';
  ctx.lineWidth = 1.6;
  for (const dx of [-rx * 0.35, 0, rx * 0.35]) {
    ctx.beginPath();
    ctx.moveTo(x + dx - 3, y - ry * 0.5);
    ctx.lineTo(x + dx + 4, y + ry * 0.1);
    ctx.stroke();
  }
}
function drawJar(ctx, x, y, w, h, content, lid = '#c98b2e') {
  fillRoundRect(ctx, x - w / 2, y - h, w, h, 4, 'rgba(214, 236, 240, 0.55)');
  fillRoundRect(ctx, x - w / 2 + 2, y - h * 0.62, w - 4, h * 0.58, 3, content);
  fillRoundRect(ctx, x - w / 2 - 1, y - h - 5, w + 2, 6, 2, lid);
}
function drawBaguette(ctx, x, y, len, angle, color = '#d79a52') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  fillRoundRect(ctx, -len / 2, -6, len, 12, 6, color);
  ctx.strokeStyle = 'rgba(120, 66, 26, 0.55)';
  ctx.lineWidth = 1.5;
  for (let i = -len / 2 + 8; i < len / 2 - 4; i += 10) {
    ctx.beginPath();
    ctx.moveTo(i, -4);
    ctx.lineTo(i + 5, 4);
    ctx.stroke();
  }
  ctx.restore();
}
function drawPretzel(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = '#b06a2c';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-8, 2, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(8, 2, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-13, -6);
  ctx.quadraticCurveTo(0, -16, 13, -6);
  ctx.stroke();
  ctx.restore();
}
export const bakery = {
  id: 'bakery',
  roman: 'II',
  name: 'Starlit Bakery',
  short: 'Bakery',
  caption: 'Open past midnight',
  accent: '#f6b26b',
  differences: [
    {
      id: 'sign-star',
      x: 312,
      y: 57,
      r: 26,
      draw(ctx, variant) {
        if (variant === 'A') {
          drawStar(ctx, 312, 57, 5, 13, 5.4, '#ffd166', -Math.PI / 2, '#8a5a16', 1.4);
        }
      },
    },
    {
      id: 'plaque-number',
      x: 68,
      y: 84,
      r: 26,
      draw(ctx, variant) {
        ctx.save();
        ctx.fillStyle = '#2a1a36';
        ctx.font = "700 26px Georgia, 'Times New Roman', serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(variant === 'A' ? '7' : '2', 68, 86);
        ctx.restore();
      },
    },
    {
      id: 'extra-croissant',
      x: 276,
      y: 152,
      r: 26,
      draw(ctx, variant) {
        if (variant !== 'A') return;
        ctx.save();
        ctx.translate(276, 152);
        ctx.rotate(-0.12);
        ellipse(ctx, 0, 0, 21, 11, '#e2a24f');
        ellipse(ctx, -9, -1, 9, 10, '#edb568');
        ellipse(ctx, 9, -1, 9, 10, '#edb568');
        ellipse(ctx, 0, -4, 8, 8, '#f6c987');
        ctx.strokeStyle = 'rgba(120, 62, 20, 0.5)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-8, 6);
        ctx.quadraticCurveTo(-10, 0, -6, -5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(8, 6);
        ctx.quadraticCurveTo(10, 0, 6, -5);
        ctx.stroke();
        ctx.restore();
      },
    },
    {
      id: 'clock-hands',
      x: 292,
      y: 112,
      r: 26,
      draw(ctx, variant) {
        ctx.save();
        const cx = 292;
        const cy = 112;
        const hand = (clockDeg, len, width, color) => {
          const angle = (clockDeg - 90) * (Math.PI / 180);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.lineCap = 'round';
          ctx.stroke();
        };
        if (variant === 'A') {
          hand((10 + 10 / 60) * 30, 11, 4, '#2b1a10');
          hand(10 * 6, 15, 2.6, '#2b1a10');
        } else {
          hand((3 + 45 / 60) * 30, 11, 4, '#2b1a10');
          hand(45 * 6, 15, 2.6, '#2b1a10');
        }
        circle(ctx, cx, cy, 2.6, '#ffd166');
        ctx.restore();
      },
    },
    {
      id: 'lamp-pattern',
      x: 348,
      y: 256,
      r: 52,
      draw(ctx, variant) {
        ctx.save();
        radialGlow(ctx, 348, 288, 52, 'rgba(255, 214, 140, 0.28)');
        if (variant === 'A') {
          ctx.beginPath();
          ctx.moveTo(316, 238);
          ctx.lineTo(380, 238);
          ctx.lineTo(396, 272);
          ctx.lineTo(300, 272);
          ctx.closePath();
          ctx.fillStyle = '#1f6b5c';
          ctx.fill();
          ctx.strokeStyle = '#e9c46a';
          ctx.lineWidth = 2.4;
          ctx.stroke();
          for (const dx of [-24, 0, 24]) {
            ctx.beginPath();
            ctx.moveTo(348 + dx, 244);
            ctx.lineTo(353 + dx, 252);
            ctx.lineTo(348 + dx, 260);
            ctx.lineTo(343 + dx, 252);
            ctx.closePath();
            ctx.fillStyle = '#ffd166';
            ctx.fill();
          }
        } else {
          ctx.beginPath();
          ctx.moveTo(316, 238);
          ctx.lineTo(380, 238);
          ctx.lineTo(396, 272);
          ctx.lineTo(300, 272);
          ctx.closePath();
          ctx.fillStyle = '#7c2d3a';
          ctx.fill();
          ctx.strokeStyle = '#e9c46a';
          ctx.lineWidth = 2.4;
          ctx.stroke();
          ctx.strokeStyle = 'rgba(255, 220, 150, 0.8)';
          ctx.lineWidth = 2;
          for (const dx of [-26, -13, 0, 13, 26]) {
            ctx.beginPath();
            ctx.moveTo(348 + dx * 0.72, 241);
            ctx.lineTo(348 + dx, 269);
            ctx.stroke();
          }
        }
        fillRoundRect(ctx, 321, 234, 54, 6, 3, '#e2ad45');
        ellipse(ctx, 348, 274, 8, 4, '#ffe9b0');
        ctx.restore();
      },
    },
    {
      id: 'cake-cherry',
      x: 434,
      y: 262,
      r: 26,
      draw(ctx, variant) {
        if (variant !== 'A') return;
        const cx = 433;
        const cy = 261;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx, cy - 6);
        ctx.quadraticCurveTo(cx + 2, cy - 14, cx + 9, cy - 15);
        ctx.strokeStyle = '#3f7d3a';
        ctx.lineWidth = 2;
        ctx.stroke();
        circle(ctx, cx, cy, 7.5, '#c92a3a');
        circle(ctx, cx - 2.5, cy - 2.5, 2.4, 'rgba(255,255,255,0.6)');
        ctx.restore();
      },
    },
    {
      id: 'cat-eyes',
      x: 524,
      y: 286,
      r: 26,
      draw(ctx, variant) {
        const color = variant === 'A' ? '#ffd166' : '#7dd3fc';
        for (const ex of [517, 531]) {
          ellipse(ctx, ex, 286, 5.2, 4.2, color);
          ellipse(ctx, ex, 286, 1.5, 4, '#141018');
          circle(ctx, ex - 1.6, 284.4, 1.1, 'rgba(255,255,255,0.85)');
        }
      },
    },
  ],
  paintScene(ctx, variant, t) {
    fillV(ctx, 0, 0, 576, 480, [
      [0, '#241c3d'],
      [0.55, '#2a2044'],
      [1, '#1b142c'],
    ]);
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 2;
    for (let x = 10; x < 576; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 336);
      ctx.stroke();
    }
    for (let i = 0; i < 22; i += 1) {
      const sx = (i * 83 + 17) % 560 + 8;
      const sy = (i * 47 + 23) % 250 + 12;
      circle(ctx, sx, sy, 1.4, 'rgba(255, 220, 150, 0.16)');
    }
    ctx.restore();
    ctx.fillStyle = '#2f1c2e';
    ctx.fillRect(0, 296, 576, 40);
    ctx.fillStyle = 'rgba(255, 220, 160, 0.08)';
    ctx.fillRect(0, 298, 576, 2);
    ctx.fillRect(0, 332, 576, 2);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(366, 232);
    ctx.lineTo(366, 124);
    ctx.arc(450, 124, 84, Math.PI, 0);
    ctx.lineTo(534, 232);
    ctx.closePath();
    ctx.fillStyle = '#6f4227';
    ctx.fill();
    ctx.save();
    ctx.clip();
    const sky = ctx.createLinearGradient(0, 40, 0, 232);
    sky.addColorStop(0, '#0e1638');
    sky.addColorStop(0.55, '#252766');
    sky.addColorStop(1, '#5b3a6b');
    ctx.fillStyle = sky;
    ctx.fillRect(366, 40, 168, 192);
    for (let i = 0; i < 26; i += 1) {
      const sx = 378 + ((i * 53) % 144);
      const sy = 58 + ((i * 37) % 120);
      const twinkle = 0.55 + 0.35 * Math.sin(t * 2 + i);
      circle(ctx, sx, sy, i % 4 === 0 ? 1.8 : 1.1, `rgba(255, 244, 214, ${twinkle})`);
    }
    radialGlow(ctx, 498, 96, 30, 'rgba(255, 244, 200, 0.3)');
    circle(ctx, 498, 96, 19, '#fff3c4');
    circle(ctx, 492, 90, 4, 'rgba(214, 190, 130, 0.5)');
    circle(ctx, 504, 103, 5, 'rgba(214, 190, 130, 0.45)');
    ctx.fillStyle = '#13102a';
    ctx.fillRect(366, 206, 168, 26);
    for (const [rx, rw, rh] of [[374, 30, 18], [408, 24, 26], [438, 34, 16], [476, 26, 22], [506, 32, 18]]) {
      ctx.fillRect(rx, 206 - rh, rw, rh);
      ctx.beginPath();
      ctx.moveTo(rx - 3, 206 - rh);
      ctx.lineTo(rx + rw / 2, 206 - rh - 10);
      ctx.lineTo(rx + rw + 3, 206 - rh);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 209, 102, 0.8)';
      ctx.fillRect(rx + 6, 206 - rh + 7, 4, 5);
      ctx.fillStyle = '#13102a';
    }
    ctx.restore();
    ctx.strokeStyle = '#5a3420';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(450, 40);
    ctx.lineTo(450, 232);
    ctx.moveTo(366, 150);
    ctx.lineTo(534, 150);
    ctx.stroke();
    ctx.strokeStyle = '#9a6238';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(366, 232);
    ctx.lineTo(366, 124);
    ctx.arc(450, 124, 84, Math.PI, 0);
    ctx.lineTo(534, 232);
    ctx.stroke();
    fillRoundRect(ctx, 352, 228, 196, 12, 4, '#8a5632');
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(24, 356);
    ctx.lineTo(24, 146);
    ctx.arc(68, 146, 44, Math.PI, 0);
    ctx.lineTo(112, 356);
    ctx.closePath();
    ctx.fillStyle = '#1f3f46';
    ctx.fill();
    ctx.strokeStyle = '#132a30';
    ctx.lineWidth = 4;
    ctx.stroke();
    fillRoundRect(ctx, 38, 142, 60, 42, 4, '#16284a');
    circle(ctx, 58, 160, 1.8, '#fff3c4');
    circle(ctx, 78, 172, 1.4, '#fff3c4');
    circle(ctx, 86, 152, 1.2, '#fff3c4');
    fillRoundRect(ctx, 36, 202, 64, 58, 5, '#16333a');
    fillRoundRect(ctx, 36, 272, 64, 58, 5, '#16333a');
    ctx.strokeStyle = 'rgba(130, 200, 200, 0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 208, 52, 46);
    ctx.strokeRect(42, 278, 52, 46);
    circle(ctx, 98, 258, 6, '#e2ad45', '#8a5a16', 1.6);
    ctx.restore();
    ellipse(ctx, 68, 84, 28, 17, '#f1e2c2', '#c98b2e', 3);
    ellipse(ctx, 68, 84, 22, 12, null, 'rgba(120, 80, 30, 0.35)', 1.2);
    line(ctx, 156, 0, 156, 28, '#c98b2e', 3);
    line(ctx, 296, 0, 296, 28, '#c98b2e', 3);
    fillRoundRect(ctx, 126, 28, 200, 58, 8, '#2b1a2f');
    fillRoundRect(ctx, 131, 33, 190, 48, 6, '#3a2340');
    ctx.strokeStyle = '#e2ad45';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(133, 35, 186, 44);
    ctx.fillStyle = '#ffd166';
    ctx.font = "700 22px Georgia, 'Times New Roman', serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STARLIT', 226, 49);
    ctx.font = "700 14px system-ui, sans-serif";
    ctx.fillStyle = '#ffe9b0';
    ctx.fillText('B A K E R Y', 226, 70);
    drawStar(ctx, 143, 57, 5, 10, 4.2, '#ffd166', -Math.PI / 2, '#8a5a16', 1.2);
    ctx.save();
    radialGlow(ctx, 292, 112, 38, 'rgba(255, 220, 160, 0.1)');
    circle(ctx, 292, 112, 28, '#7a4a2a');
    circle(ctx, 292, 112, 24, '#f6ecd4', '#c98b2e', 2);
    for (let i = 0; i < 12; i += 1) {
      const a = (i * Math.PI) / 6;
      const long = i % 3 === 0;
      line(ctx, 292 + Math.cos(a) * (long ? 17 : 19), 112 + Math.sin(a) * (long ? 17 : 19), 292 + Math.cos(a) * 22, 112 + Math.sin(a) * 22, '#5a3a22', long ? 2 : 1.2);
    }
    ctx.restore();
    for (const shelfY of [170, 232, 294]) {
      fillRoundRect(ctx, 124, shelfY, 196, 9, 3, '#7a4a2a');
      fillRoundRect(ctx, 124, shelfY, 196, 3, 2, '#a86b3d');
      ctx.fillStyle = '#5a3420';
      ctx.fillRect(136, shelfY + 9, 6, 10);
      ctx.fillRect(302, shelfY + 9, 6, 10);
    }
    drawLoaf(ctx, 152, 154, 22, 16);
    drawLoaf(ctx, 194, 156, 18, 14, '#b9763a', '#e6a860');
    drawJar(ctx, 232, 170, 20, 30, '#c95a5a');
    drawBaguette(ctx, 162, 218, 54, -0.35);
    drawBaguette(ctx, 168, 222, 50, -0.2, '#c88a45');
    for (const [bx, by] of [[222, 224], [240, 224], [231, 214]]) {
      circle(ctx, bx, by, 9, '#d79a52', '#9a5f28', 1.4);
    }
    drawPretzel(ctx, 286, 218, 0.85);
    drawJar(ctx, 150, 294, 22, 32, '#e2a24f');
    drawJar(ctx, 182, 294, 18, 26, '#8a5a8f');
    drawLoaf(ctx, 226, 280, 24, 15, '#c98342', '#efb86c');
    ellipse(ctx, 280, 286, 22, 9, '#b8662f');
    ellipse(ctx, 280, 278, 20, 9, '#d98c45');
    fillRoundRect(ctx, 0, 336, 576, 16, 0, '#b97a45');
    fillRoundRect(ctx, 0, 336, 576, 5, 0, '#d99a5f');
    fillV(ctx, 0, 352, 576, 128, [
      [0, '#5a3126'],
      [1, '#3a1f1c'],
    ]);
    for (let x = 16; x < 576; x += 96) {
      ctx.strokeStyle = 'rgba(20, 8, 8, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 362, 80, 104);
      circle(ctx, x + 40, 382, 3, '#c98b2e');
    }
    line(ctx, 0, 352, 576, 352, 'rgba(255, 220, 160, 0.25)', 2);
    drawBaguette(ctx, 66, 282, 64, -0.18);
    drawBaguette(ctx, 86, 284, 60, 0.12, '#c88a45');
    drawBaguette(ctx, 104, 286, 54, 0.32);
    ctx.beginPath();
    ctx.moveTo(42, 302);
    ctx.lineTo(132, 302);
    ctx.lineTo(122, 338);
    ctx.lineTo(52, 338);
    ctx.closePath();
    ctx.fillStyle = '#c98b4e';
    ctx.fill();
    ctx.strokeStyle = '#7c4a22';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(110, 60, 24, 0.55)';
    ctx.lineWidth = 1.5;
    for (let x = 58; x < 126; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 306);
      ctx.lineTo(x - 2, 334);
      ctx.stroke();
    }
    for (let y = 314; y < 334; y += 10) {
      line(ctx, 50, y, 124, y, 'rgba(110, 60, 24, 0.45)', 1.4);
    }
    ctx.save();
    ellipse(ctx, 416, 336, 46, 7, '#e2ad45');
    fillRoundRect(ctx, 408, 316, 16, 20, 4, '#c9963a');
    ellipse(ctx, 416, 316, 44, 8, '#f1e2c2', '#c98b2e', 2);
    fillRoundRect(ctx, 378, 286, 76, 30, 8, '#f6d7b0');
    fillRoundRect(ctx, 378, 286, 76, 10, 8, '#fbe9d0');
    for (const dx of [388, 402, 416, 430, 444]) {
      ctx.beginPath();
      ctx.arc(dx, 298, 5.5, 0, Math.PI);
      ctx.fillStyle = '#fbe9d0';
      ctx.fill();
    }
    ellipse(ctx, 416, 286, 38, 9, '#fff3e0');
    for (const cx of [396, 415]) {
      ctx.beginPath();
      ctx.moveTo(cx, 258);
      ctx.quadraticCurveTo(cx + 2, 250, cx + 8, 249);
      ctx.strokeStyle = '#3f7d3a';
      ctx.lineWidth = 2;
      ctx.stroke();
      circle(ctx, cx, 260, 7, '#c92a3a');
      circle(ctx, cx - 2.2, 257.6, 2.2, 'rgba(255,255,255,0.55)');
    }
    ctx.restore();
    ctx.save();
    ellipse(ctx, 524, 316, 22, 22, '#17131f');
    ellipse(ctx, 532, 330, 18, 10, '#17131f');
    ctx.beginPath();
    ctx.moveTo(548, 332);
    ctx.quadraticCurveTo(568, 324, 560, 302);
    ctx.strokeStyle = '#17131f';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.stroke();
    circle(ctx, 524, 288, 18, '#1c1726');
    ctx.beginPath();
    ctx.moveTo(507, 280);
    ctx.lineTo(504, 262);
    ctx.lineTo(518, 272);
    ctx.closePath();
    ctx.fillStyle = '#1c1726';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(541, 280);
    ctx.lineTo(544, 262);
    ctx.lineTo(530, 272);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(508.5, 276);
    ctx.lineTo(507, 267);
    ctx.lineTo(514, 272);
    ctx.closePath();
    ctx.fillStyle = '#6b4257';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(539.5, 276);
    ctx.lineTo(541, 267);
    ctx.lineTo(534, 272);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, 524, 294, 8, 5, '#2b2438');
    ctx.strokeStyle = 'rgba(230, 230, 240, 0.55)';
    ctx.lineWidth = 1;
    for (const [x1, y1, x2, y2] of [[512, 294, 498, 291], [512, 296, 499, 298], [536, 294, 550, 291], [536, 296, 549, 298]]) {
      line(ctx, x1, y1, x2, y2, 'rgba(230, 230, 240, 0.55)', 1);
    }
    circle(ctx, 524, 291, 2.2, '#e89cae');
    ctx.restore();
    line(ctx, 348, 0, 348, 236, '#2a1a22', 3);
    for (const d of this.differences) d.draw(ctx, variant, t);
    vignette(ctx, 576, 480, 0.34);
  },
};
