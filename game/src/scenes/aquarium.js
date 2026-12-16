import { fillV, fillRoundRect, radialGlow, circle, ellipse, line, drawStar, vignette } from '../paint.js';
function drawFish(ctx, x, y, s, dir, body, fin, t = 0) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.7 + x * 0.05) * 1.5);
  ctx.scale(dir * s, s);
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(-36, -11);
  ctx.quadraticCurveTo(-31, 0, -36, 11);
  ctx.closePath();
  ctx.fillStyle = fin;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 0, 21, 11, 0, 0, Math.PI * 2);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(2, 4, 13, 4.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-6, -10);
  ctx.quadraticCurveTo(2, -21, 12, -9);
  ctx.closePath();
  ctx.fillStyle = fin;
  ctx.fill();
  circle(ctx, 13, -2, 2.6, '#0c1722');
  circle(ctx, 13.8, -2.8, 0.9, '#ffffff');
  ctx.beginPath();
  ctx.arc(7, 0, 6, -1.1, 1.1);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();
}
function drawBubble(ctx, x, y, r, t, i) {
  const bob = Math.sin(t * 1.4 + i * 0.9) * 2.5;
  ctx.save();
  circle(ctx, x, y + bob, r, 'rgba(180, 245, 255, 0.12)', 'rgba(205, 250, 255, 0.75)', 1.4);
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y + bob - r * 0.3, r * 0.28, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fill();
  ctx.restore();
}
function drawKelp(ctx, baseX, topY, sway, color, seed) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(baseX, 398);
  for (let y = 398; y >= topY; y -= 12) {
    const k = (398 - y) / (398 - topY);
    const wob = Math.sin(k * 7 + seed) * sway * (0.4 + k);
    ctx.lineTo(baseX + wob, y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.stroke();
  for (let y = 384; y >= topY + 12; y -= 34) {
    const k = (398 - y) / (398 - topY);
    const wob = Math.sin(k * 7 + seed) * sway * (0.4 + k);
    ctx.beginPath();
    ctx.ellipse(baseX + wob + (Math.floor(y / 34) % 2 ? 10 : -10), y, 13, 5, Math.floor(y / 34) % 2 ? -0.5 : 0.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.restore();
}
export const aquarium = {
  id: 'aquarium',
  roman: 'I',
  name: 'Sunken Aquarium',
  short: 'Aquarium',
  caption: 'Below the tide line',
  accent: '#5eead4',
  differences: [
    {
      id: 'extra-fish',
      x: 322,
      y: 136,
      r: 36,
      draw(ctx, variant, t) {
        if (variant === 'A') drawFish(ctx, 322, 136, 0.92, 1, '#c9d8ea', '#f2b56b', t);
      },
    },
    {
      id: 'extra-bubbles',
      x: 274,
      y: 230,
      r: 28,
      draw(ctx, variant, t) {
        if (variant === 'A') {
          drawBubble(ctx, 262, 246, 4.5, t, 11);
          drawBubble(ctx, 276, 230, 7, t, 12);
          drawBubble(ctx, 286, 212, 4, t, 13);
        }
      },
    },
    {
      id: 'starfish-color',
      x: 112,
      y: 436,
      r: 30,
      draw(ctx, variant) {
        const fill = variant === 'A' ? '#ff7f5c' : '#b9a0ff';
        const stroke = variant === 'A' ? '#c94a2c' : '#7c63c9';
        drawStar(ctx, 112, 436, 5, 23, 10.5, fill, -Math.PI / 2 + 0.25, stroke, 2);
        for (let i = 0; i < 5; i += 1) {
          const a = -Math.PI / 2 + 0.25 + (i * Math.PI * 2) / 5;
          circle(ctx, 112 + Math.cos(a) * 8, 436 + Math.sin(a) * 8, 1.6, 'rgba(255,255,255,0.65)');
        }
      },
    },
    {
      id: 'chest-lock',
      x: 204,
      y: 358,
      r: 28,
      draw(ctx, variant) {
        ctx.save();
        if (variant === 'A') {
          circle(ctx, 204, 358, 15, '#e2ad45', '#8a5a16', 2.5);
          circle(ctx, 204, 358, 10.5, '#f6cd6c');
          circle(ctx, 204, 354, 3.4, '#3a2508');
          fillRoundRect(ctx, 201.5, 354, 5, 9, 2, '#3a2508');
        } else {
          fillRoundRect(ctx, 189, 345, 30, 26, 4, '#9aa7b8');
          fillRoundRect(ctx, 193, 349, 22, 18, 3, '#c7d2df');
          for (const [rx, ry] of [[196, 352], [212, 352], [196, 364], [212, 364]]) circle(ctx, rx, ry, 1.6, '#5c6878');
          circle(ctx, 204, 357, 3.2, '#3d4756');
        }
        ctx.restore();
      },
    },
    {
      id: 'kelp-crown',
      x: 508,
      y: 140,
      r: 42,
      hits: [
        { x: 508, y: 140, r: 42 },
        { x: 504, y: 108, r: 26 },
        { x: 520, y: 116, r: 24 },
        { x: 488, y: 166, r: 24 },
      ],
      draw(ctx, variant) {
        if (variant === 'A') {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(504, 184);
          ctx.quadraticCurveTo(514, 150, 500, 118);
          ctx.quadraticCurveTo(494, 102, 510, 98);
          ctx.strokeStyle = '#3fa86b';
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(516, 118, 12, 5, -0.55, 0, Math.PI * 2);
          ctx.fillStyle = '#54c27f';
          ctx.fill();
          ctx.beginPath();
          ctx.ellipse(492, 132, 11, 4.6, 0.6, 0, Math.PI * 2);
          ctx.fillStyle = '#3fa86b';
          ctx.fill();
          ctx.beginPath();
          ctx.ellipse(512, 96, 10, 4.4, -0.2, 0, Math.PI * 2);
          ctx.fillStyle = '#6fdc97';
          ctx.fill();
          ctx.restore();
        }
      },
    },
    {
      id: 'porthole-moon',
      x: 470,
      y: 104,
      r: 36,
      draw(ctx, variant) {
        ctx.save();
        if (variant === 'A') {
          radialGlow(ctx, 470, 104, 34, 'rgba(255, 244, 200, 0.32)');
          circle(ctx, 470, 104, 23, '#fff3c4');
          circle(ctx, 470, 104, 23, null, '#e8cf8a', 1.5);
          circle(ctx, 461, 96, 4.5, 'rgba(210, 184, 120, 0.55)');
          circle(ctx, 478, 112, 6, 'rgba(210, 184, 120, 0.5)');
          circle(ctx, 466, 116, 2.6, 'rgba(210, 184, 120, 0.5)');
        } else {
          ctx.beginPath();
          ctx.arc(470, 104, 24, 0, Math.PI * 2);
          ctx.arc(483, 98, 21, 0, Math.PI * 2, true);
          ctx.closePath();
          ctx.fillStyle = '#fff3c4';
          ctx.fill();
          ctx.strokeStyle = '#e8cf8a';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        ctx.restore();
      },
    },
  ],
  paintScene(ctx, variant, t) {
    fillV(ctx, 0, 0, 576, 480, [
      [0, '#0b4a5f'],
      [0.45, '#08394d'],
      [1, '#051e2b'],
    ]);
    ctx.save();
    ctx.globalAlpha = 0.5 + Math.sin(t * 0.7) * 0.08;
    for (const [x0, x1, w] of [[60, 130, 70], [190, 290, 90], [360, 496, 60]]) {
      ctx.beginPath();
      ctx.moveTo(x0, 0);
      ctx.lineTo(x0 + w, 0);
      ctx.lineTo(x1 + w + 50, 480);
      ctx.lineTo(x1, 480);
      ctx.closePath();
      ctx.fillStyle = 'rgba(168, 244, 232, 0.07)';
      ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.35;
    fillRoundRect(ctx, 96, 250, 46, 150, 22, '#062532');
    ctx.fillStyle = '#08303f';
    ctx.fillRect(96, 320, 46, 80);
    ctx.beginPath();
    ctx.arc(196, 280, 36, Math.PI, 0);
    ctx.fillStyle = '#062a38';
    ctx.fill();
    ctx.fillRect(160, 280, 72, 120);
    ctx.beginPath();
    ctx.arc(196, 282, 22, Math.PI, 0);
    ctx.fillStyle = '#0a3d50';
    ctx.fill();
    ctx.restore();
    for (let i = 0; i < 26; i += 1) {
      const px = (i * 97 + 31) % 560 + 8;
      const py = (i * 53 + 17) % 370 + 16;
      circle(ctx, px, py, 1 + (i % 3) * 0.6, 'rgba(180, 244, 255, 0.16)');
    }
    ctx.save();
    circle(ctx, 470, 104, 62, '#1d2d3a', '#7a5a2a', 5);
    circle(ctx, 470, 104, 56, '#c79a45');
    circle(ctx, 470, 104, 52, '#8a6a2f');
    const glass = ctx.createRadialGradient(456, 88, 4, 470, 104, 50);
    glass.addColorStop(0, '#14476b');
    glass.addColorStop(1, '#051428');
    ctx.beginPath();
    ctx.arc(470, 104, 47, 0, Math.PI * 2);
    ctx.fillStyle = glass;
    ctx.fill();
    for (const [sx, sy, sr] of [[444, 78, 1.3], [492, 84, 1.5], [486, 132, 1.1], [448, 126, 1.2], [496, 112, 1]]) {
      circle(ctx, sx, sy, sr, 'rgba(220, 245, 255, 0.8)');
    }
    ctx.beginPath();
    ctx.arc(470, 104, 47, 3.5, 4.15);
    ctx.strokeStyle = 'rgba(190, 240, 255, 0.24)';
    ctx.lineWidth = 5;
    ctx.stroke();
    for (let i = 0; i < 10; i += 1) {
      const a = (i * Math.PI * 2) / 10;
      circle(ctx, 470 + Math.cos(a) * 57, 104 + Math.sin(a) * 57, 3.2, '#e2bb62', '#7a5a2a', 1.2);
    }
    ctx.restore();
    const sand = ctx.createLinearGradient(0, 372, 0, 480);
    sand.addColorStop(0, '#c3a66c');
    sand.addColorStop(0.5, '#9c7f4f');
    sand.addColorStop(1, '#5f4a2d');
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(0, 398);
    ctx.quadraticCurveTo(90, 380, 190, 396);
    ctx.quadraticCurveTo(300, 412, 390, 392);
    ctx.quadraticCurveTo(480, 374, 576, 394);
    ctx.lineTo(576, 480);
    ctx.lineTo(0, 480);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(80, 55, 25, 0.25)';
    ctx.lineWidth = 2;
    for (const [y, x0, x1] of [[422, 30, 180], [446, 240, 430], [462, 70, 230], [438, 440, 560]]) {
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.quadraticCurveTo((x0 + x1) / 2, y + 8, x1, y);
      ctx.stroke();
    }
    for (const [px, py, rr, c] of [[42, 452, 8, '#7a6242'], [332, 446, 6, '#6f583a'], [392, 462, 9, '#836a46'], [232, 458, 5, '#6a5336'], [536, 448, 7, '#755d3e']]) {
      ellipse(ctx, px, py, rr, rr * 0.62, c);
    }
    ctx.save();
    ctx.fillStyle = '#6f8c94';
    fillRoundRect(ctx, 28, 190, 52, 206, 4, '#6f8c94');
    ctx.fillStyle = '#57757e';
    for (let y = 210; y < 390; y += 34) ctx.fillRect(28, y, 52, 3);
    ctx.fillStyle = '#84a2aa';
    ctx.fillRect(34, 194, 10, 198);
    fillRoundRect(ctx, 20, 176, 68, 20, 5, '#84a2aa');
    ctx.strokeStyle = 'rgba(20, 40, 46, 0.4)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(48, 250);
    ctx.lineTo(60, 268);
    ctx.lineTo(52, 286);
    ctx.lineTo(66, 302);
    ctx.stroke();
    for (const [mx, my, mr] of [[36, 216, 6], [70, 290, 7], [40, 330, 8], [74, 360, 5]]) {
      circle(ctx, mx, my, mr, 'rgba(72, 150, 108, 0.75)');
    }
    ctx.restore();
    ctx.save();
    ellipse(ctx, 204, 398, 64, 12, 'rgba(0, 0, 0, 0.28)');
    fillRoundRect(ctx, 150, 348, 108, 50, 6, '#6f4625');
    fillRoundRect(ctx, 150, 322, 108, 34, 16, '#84552d');
    fillRoundRect(ctx, 150, 344, 108, 10, 3, '#d9a441');
    fillRoundRect(ctx, 156, 354, 10, 40, 2, '#d9a441');
    fillRoundRect(ctx, 242, 354, 10, 40, 2, '#d9a441');
    ctx.fillStyle = 'rgba(30, 16, 4, 0.3)';
    for (let x = 170; x < 250; x += 20) ctx.fillRect(x, 356, 2, 38);
    circle(ctx, 170, 380, 3, '#c8d6d2');
    circle(ctx, 236, 372, 2.4, '#c8d6d2');
    ctx.restore();
    ctx.save();
    const branches = [
      [338, 398, 330, 360, 312, 336, 7],
      [344, 398, 352, 356, 372, 328, 8],
      [348, 398, 358, 370, 384, 362, 6],
      [336, 398, 318, 376, 300, 370, 6],
      [340, 372, 330, 350, 336, 330, 5],
    ];
    for (const [x0, y0, cx, cy, x1, y1, w] of branches) {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.strokeStyle = '#e46f8c';
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.stroke();
      circle(ctx, x1, y1, w * 0.72, '#ff92ab');
    }
    for (const [dx, dy] of [[306, 330], [374, 322], [388, 358], [296, 366]]) {
      circle(ctx, dx, dy, 4, '#ffc2d0');
    }
    ctx.restore();
    drawKelp(ctx, 486, 210, 8, '#2f8f63', 1.2);
    drawKelp(ctx, 528, 190, 9, '#3aa873', 2.4);
    drawKelp(ctx, 506, 180, 7, '#287c59', 3.1);
    drawKelp(ctx, 556, 236, 7, '#2f8f63', 4.0);
    drawKelp(ctx, 276, 330, 6, '#2f8f63', 5.3);
    drawKelp(ctx, 288, 344, 5, '#3aa873', 1.9);
    drawFish(ctx, 122, 120, 0.95, 1, '#f2b56b', '#ffd98a', t);
    drawFish(ctx, 170, 92, 0.82, 1, '#7ad8d0', '#a7f0ea', t);
    drawFish(ctx, 206, 146, 0.9, -1, '#ff92ab', '#ffc2d0', t);
    drawFish(ctx, 250, 108, 0.78, 1, '#a7b9ff', '#ccd6ff', t);
    drawFish(ctx, 126, 168, 0.72, -1, '#ffd166', '#ffe9b0', t);
    drawFish(ctx, 176, 182, 0.64, 1, '#8be0a8', '#c2f4d4', t);
    const bubbles = [
      [372, 372, 5], [368, 348, 7], [376, 320, 4], [370, 294, 6], [374, 266, 3.4],
      [52, 250, 5], [46, 226, 3.5], [58, 204, 4.5],
      [432, 382, 4.5], [438, 358, 6.4], [430, 336, 3.6],
      [544, 310, 4], [548, 288, 3],
    ];
    bubbles.forEach(([bx, by, br], i) => drawBubble(ctx, bx, by, br, t, i));
    for (const d of this.differences) d.draw(ctx, variant, t);
    vignette(ctx, 576, 480, 0.3);
  },
};
