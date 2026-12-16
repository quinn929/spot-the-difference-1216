import {
  fillV, fillRoundRect, strokeRoundRect, roundRectPath, radialGlow, circle, ellipse, ring, drawStar, line, vignette,
} from '../paint.js';
const WINDOW_RECT = { x: 74, y: 56, w: 428, h: 152 };
const GLASS_RECT = { x: 84, y: 66, w: 408, h: 132 };
function glassClip(ctx) {
  roundRectPath(ctx, GLASS_RECT.x, GLASS_RECT.y, GLASS_RECT.w, GLASS_RECT.h, 12);
  ctx.clip();
}
function drawHeadrestPattern(ctx, cx, cy, variant) {
  const x = cx - 67;
  const y = cy - 26;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, 134, 52);
  ctx.clip();
  if (variant === 'A') {
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.5)';
    ctx.lineWidth = 1.6;
    for (let d = -90; d < 150; d += 22) {
      ctx.beginPath();
      ctx.moveTo(cx + d, y);
      ctx.lineTo(cx + d + 52, y + 52);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + d + 52, y);
      ctx.lineTo(cx + d, y + 52);
      ctx.stroke();
    }
    for (const [bx, by] of [[-44, -13], [44, -13], [-44, 13], [44, 13]]) {
      circle(ctx, cx + bx, cy + by, 3.2, '#ffd166', '#7a521b', 1.2);
    }
    drawStar(ctx, cx, cy, 5, 12, 5, '#ffd166', -Math.PI / 2, '#7a521b', 1.4);
    circle(ctx, cx, cy, 3, '#7a521b');
  } else {
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.4)';
    ctx.lineWidth = 2;
    for (let sx = x + 12; sx < x + 134; sx += 15) {
      ctx.beginPath();
      ctx.moveTo(sx, y);
      ctx.lineTo(sx, y + 52);
      ctx.stroke();
    }
    fillRoundRect(ctx, x + 20, cy - 5, 94, 10, 5, 'rgba(255, 209, 102, 0.55)');
    for (const bx of [x + 24, x + 110]) circle(ctx, bx, cy, 3, '#ffe9b0');
  }
  ctx.restore();
}
function drawLampShade(ctx, cx, cy, variant) {
  ctx.save();
  radialGlow(ctx, cx, cy + 18, 32, 'rgba(255, 214, 140, 0.32)');
  ctx.beginPath();
  ctx.moveTo(cx - 26, cy - 14);
  ctx.lineTo(cx + 26, cy - 14);
  ctx.lineTo(cx + 37, cy + 16);
  ctx.lineTo(cx - 37, cy + 16);
  ctx.closePath();
  if (variant === 'A') {
    ctx.fillStyle = '#1f6b5c';
    ctx.fill();
    ctx.strokeStyle = '#e9c46a';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    for (const dx of [-20, 0, 20]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx, cy - 7);
      ctx.lineTo(cx + dx + 5, cy + 1);
      ctx.lineTo(cx + dx, cy + 9);
      ctx.lineTo(cx + dx - 5, cy + 1);
      ctx.closePath();
      ctx.fillStyle = '#ffd166';
      ctx.fill();
    }
    ctx.fillStyle = '#e9c46a';
    for (let dx = -32; dx <= 32; dx += 8) circle(ctx, cx + dx, cy + 17, 3.4, '#e9c46a');
  } else {
    ctx.fillStyle = '#7c2d3a';
    ctx.fill();
    ctx.strokeStyle = '#e9c46a';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 220, 150, 0.8)';
    ctx.lineWidth = 2;
    for (const dx of [-22, -11, 0, 11, 22]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * 0.72, cy - 11);
      ctx.lineTo(cx + dx, cy + 14);
      ctx.stroke();
    }
    fillRoundRect(ctx, cx - 28, cy - 18, 56, 6, 3, '#e9c46a');
  }
  fillRoundRect(ctx, cx - 29, cy - 19, 58, 7, 3.5, '#c58f38');
  ellipse(ctx, cx, cy + 20, 8, 4, '#fff0c0');
  ctx.restore();
}
function drawSuitcase(ctx, x, y, w, h, body, strap, label = null) {
  fillRoundRect(ctx, x, y, w, h, 5, body);
  fillRoundRect(ctx, x + w * 0.35, y - 5, w * 0.3, 6, 3, strap);
  ctx.strokeStyle = strap;
  ctx.lineWidth = 3;
  for (const [sx, sw] of [[0.28, 0.16], [0.56, 0.16]]) {
    fillRoundRect(ctx, x + w * sx, y + 1, Math.max(3, w * sw), h - 2, 1.5, strap);
  }
  circle(ctx, x + w * 0.5, y + h * 0.55, 2.8, '#ffd166');
  if (label) fillRoundRect(ctx, label.x, label.y, label.w, label.h, 2, label.color);
}
export const trainCar = {
  id: 'trainCar',
  roman: 'VI',
  name: 'Aurora Train Car',
  short: 'Train Car',
  caption: 'Night line to the north',
  accent: '#8be9fd',
  differences: [
    {
      id: 'aurora-loop',
      x: 337,
      y: 100,
      r: 58,
      hits: [
        { x: 337, y: 100, r: 58 },
        { x: 385, y: 102, r: 22 },
      ],
      draw(ctx, variant, t) {
        ctx.save();
        glassClip(ctx);
        radialGlow(ctx, 334, 98, 46, variant === 'A' ? 'rgba(110, 245, 200, 0.28)' : 'rgba(110, 245, 200, 0.1)');
        const strokes = [
          [15, 'rgba(70, 220, 180, 0.22)'],
          [8.5, 'rgba(110, 245, 200, 0.68)'],
          [3.2, 'rgba(224, 255, 240, 0.9)'],
        ];
        const trace = () => {
          ctx.beginPath();
          ctx.moveTo(86, 152);
          ctx.bezierCurveTo(138, 122, 190, 138, 232, 122);
          if (variant === 'A') {
            ctx.bezierCurveTo(250, 115, 262, 90, 282, 82);
            ctx.bezierCurveTo(298, 72, 342, 64, 354, 88);
            ctx.bezierCurveTo(364, 112, 344, 132, 322, 122);
            ctx.bezierCurveTo(300, 112, 302, 82, 330, 78);
            ctx.bezierCurveTo(356, 74, 374, 94, 392, 104);
          } else {
            ctx.bezierCurveTo(250, 115, 262, 90, 282, 82);
            ctx.bezierCurveTo(306, 74, 340, 80, 362, 92);
            ctx.bezierCurveTo(374, 98, 384, 100, 392, 104);
          }
          ctx.bezierCurveTo(426, 124, 458, 118, 490, 96);
        };
        for (const [lw, color] of strokes) {
          trace();
          ctx.strokeStyle = color;
          ctx.lineWidth = lw;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
        if (variant === 'A') {
          ctx.beginPath();
          ctx.arc(326, 98, 3.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.fill();
        }
        ctx.restore();
      },
    },
    {
      id: 'luggage-count',
      x: 362,
      y: 40,
      r: 26,
      draw(ctx, variant) {
        if (variant !== 'A') return;
        drawSuitcase(ctx, 338, 27, 48, 27, '#d9a441', '#8a5a16', { x: 356, y: 34, w: 12, h: 9, color: '#fff3d6' });
      },
    },
    {
      id: 'window-reflection',
      x: 210,
      y: 176,
      r: 28,
      draw(ctx, variant) {
        if (variant !== 'A') return;
        ctx.save();
        glassClip(ctx);
        radialGlow(ctx, 210, 178, 26, 'rgba(255, 214, 140, 0.5)');
        ctx.beginPath();
        ctx.moveTo(196, 168);
        ctx.lineTo(224, 168);
        ctx.lineTo(232, 188);
        ctx.lineTo(188, 188);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 214, 140, 0.42)';
        ctx.fill();
        line(ctx, 210, 150, 210, 168, 'rgba(255, 214, 140, 0.5)', 3);
        line(ctx, 186, 194, 236, 162, 'rgba(255, 240, 210, 0.35)', 2);
        ctx.restore();
      },
    },
    {
      id: 'lamp-shade',
      x: 438,
      y: 146,
      r: 46,
      draw(ctx, variant) {
        drawLampShade(ctx, 438, 142, variant);      },
    },
    {
      id: 'seat-headrest',
      x: 133,
      y: 292,
      r: 68,
      draw(ctx, variant) {
        drawHeadrestPattern(ctx, 133, 292, variant);
      },
    },
    {
      id: 'tea-cup',
      x: 288,
      y: 328,
      r: 38,
      draw(ctx, variant) {
        const cupX = variant === 'A' ? 266 : 310;
        for (const sx of [266, 310]) {
          ellipse(ctx, sx, 334, 15, 4.5, '#f1e6cf', '#b9a583', 1.4);
          ellipse(ctx, sx, 334, 10, 2.8, 'rgba(160, 130, 90, 0.25)');
        }
        ctx.beginPath();
        ctx.moveTo(cupX - 9, 321);
        ctx.lineTo(cupX + 9, 321);
        ctx.lineTo(cupX + 7, 333);
        ctx.quadraticCurveTo(cupX, 336, cupX - 7, 333);
        ctx.closePath();
        ctx.fillStyle = '#f7efe0';
        ctx.fill();
        ctx.strokeStyle = '#b9a583';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ellipse(ctx, cupX, 321, 9, 2.6, '#8a5a3a');
        ctx.strokeStyle = '#5f7f9a';
        ctx.lineWidth = 2;
        line(ctx, cupX - 8, 326, cupX + 8, 326, '#5f7f9a', 2);
        ctx.beginPath();
        ctx.arc(cupX + 10, 327, 4.5, -1.2, 1.2);
        ctx.strokeStyle = '#e8dcc4';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cupX, 314);
        ctx.quadraticCurveTo(cupX - 4, 307, cupX + 1, 301);
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.55)';
        ctx.lineWidth = 2;
        ctx.stroke();
      },
    },
    {
      id: 'pocket-watch',
      x: 288,
      y: 248,
      r: 28,
      draw(ctx, variant) {
        ctx.save();
        for (let y = 210; y < 226; y += 6) {
          ellipse(ctx, 288, y + 2.5, 2.8, 3.8, null, '#e0ac4e', 1.7);
        }
        fillRoundRect(ctx, 283, 225, 10, 7, 2, '#c58f38');
        ring(ctx, 288, 222, 3.4, 1.8, '#e0ac4e');
        circle(ctx, 288, 248, 21, '#c58f38', '#7a521b', 2.4);
        circle(ctx, 288, 248, 17, '#f6ecd4', '#8a6a3a', 1.5);
        for (let i = 0; i < 12; i += 1) {
          const a = (i * Math.PI) / 6;
          const r0 = i % 3 === 0 ? 11.5 : 13.5;
          line(ctx, 288 + Math.cos(a) * r0, 248 + Math.sin(a) * r0, 288 + Math.cos(a) * 16, 248 + Math.sin(a) * 16, '#5a3a22', i % 3 === 0 ? 2 : 1.2);
        }
        const hand = (clockDeg, len, width) => {
          const a = (clockDeg - 90) * (Math.PI / 180);
          line(ctx, 288, 248, 288 + Math.cos(a) * len, 248 + Math.sin(a) * len, '#2b1a10', width);
        };
        if (variant === 'A') {
          hand((10 + 10 / 60) * 30, 9.5, 3.6);
          hand(10 * 6, 13, 2.6);
        } else {
          hand((3 + 40 / 60) * 30, 9.5, 3.6);
          hand(40 * 6, 13, 2.6);
        }
        circle(ctx, 288, 248, 2.6, '#ffd166');
        ctx.restore();
      },
    },
    {
      id: 'curtain-tie',
      x: 80,
      y: 154,
      r: 26,
      draw(ctx, variant) {
        const isA = variant === 'A';
        fillRoundRect(ctx, 62, 146, 38, 15, 6, isA ? '#ffd166' : '#ff7ab8');
        fillRoundRect(ctx, 62, 146, 38, 5, 3, isA ? '#fff0c0' : '#ffc0e0');
        ctx.strokeStyle = isA ? '#8a5a16' : '#8a2a5a';
        ctx.lineWidth = 1.6;
        strokeRoundRect(ctx, 62, 146, 38, 15, 6, isA ? '#8a5a16' : '#8a2a5a', 1.6);
        circle(ctx, 82, 153.5, 4.4, isA ? '#ffe9b0' : '#ffd0e8', isA ? '#8a5a16' : '#8a2a5a', 1.4);
        line(ctx, 78, 161, 75, 172, isA ? '#ffd166' : '#ff7ab8', 3);
        line(ctx, 87, 161, 90, 172, isA ? '#ffd166' : '#ff7ab8', 3);
      },
    },
    {
      id: 'ticket-symbol',
      x: 476,
      y: 384,
      r: 28,
      draw(ctx, variant) {
        ctx.save();
        ctx.translate(476, 384);
        ctx.rotate(-0.1);
        fillRoundRect(ctx, -31, -18, 62, 36, 4, '#f5ecd4');
        strokeRoundRect(ctx, -31, -18, 62, 36, 4, '#c9b48a', 1.4);
        for (const px of [-31, 31]) {
          for (let py = -13; py <= 13; py += 6) circle(ctx, px, py, 1.8, '#25404e');
        }
        line(ctx, -22, -9, 22, -9, 'rgba(138, 90, 30, 0.5)', 1.6);
        line(ctx, -22, 11, 22, 11, 'rgba(138, 90, 30, 0.5)', 1.6);
        if (variant === 'A') {
          drawStar(ctx, 0, 1, 5, 9.5, 4, '#b07a2a', -Math.PI / 2, '#6f4212', 1.2);
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -9);
          ctx.lineTo(10, 1);
          ctx.lineTo(0, 11);
          ctx.lineTo(-10, 1);
          ctx.closePath();
          ctx.fillStyle = '#b07a2a';
          ctx.fill();
          ctx.strokeStyle = '#6f4212';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          circle(ctx, 0, 1, 2.6, '#f5ecd4');
        }
        ctx.restore();
      },
    },
  ],
  paintScene(ctx, variant, t) {
    fillV(ctx, 0, 0, 576, 480, [
      [0, '#122536'],
      [0.5, '#173245'],
      [1, '#0c1a28'],
    ]);
    ctx.strokeStyle = 'rgba(200, 230, 255, 0.06)';
    ctx.lineWidth = 2;
    for (const x of [40, 540]) {
      line(ctx, x, 26, x, 420, 'rgba(200, 230, 255, 0.06)', 2);
    }
    fillV(ctx, 0, 0, 576, 24, [
      [0, '#1f3d38'],
      [1, '#122622'],
    ]);
    fillRoundRect(ctx, 0, 20, 576, 8, 0, '#c58f38');
    fillRoundRect(ctx, 0, 20, 576, 3, 0, '#f1c873');
    ctx.save();
    fillRoundRect(ctx, WINDOW_RECT.x - 10, WINDOW_RECT.y - 10, WINDOW_RECT.w + 20, WINDOW_RECT.h + 20, 18, '#8a5f2a');
    fillRoundRect(ctx, WINDOW_RECT.x - 7, WINDOW_RECT.y - 7, WINDOW_RECT.w + 14, WINDOW_RECT.h + 14, 16, '#c58f38');
    fillRoundRect(ctx, WINDOW_RECT.x - 2, WINDOW_RECT.y - 2, WINDOW_RECT.w + 4, WINDOW_RECT.h + 4, 14, '#e0ac4e');
    ctx.save();
    glassClip(ctx);
    fillV(ctx, GLASS_RECT.x, GLASS_RECT.y, GLASS_RECT.w, GLASS_RECT.h, [
      [0, '#07142f'],
      [0.5, '#142b5a'],
      [0.82, '#2b2f6d'],
      [1, '#1a3b5e'],
    ]);
    for (let i = 0; i < 46; i += 1) {
      const sx = 90 + ((i * 67) % 396);
      const sy = 70 + ((i * 43) % 104);
      const tw = 0.55 + 0.35 * Math.sin(t * 2 + i * 0.7);
      circle(ctx, sx, sy, i % 5 === 0 ? 1.7 : 1.05, `rgba(236, 246, 255, ${tw})`);
    }
    radialGlow(ctx, 450, 96, 30, 'rgba(210, 230, 255, 0.28)');
    circle(ctx, 450, 96, 13, '#e8f1ff');
    circle(ctx, 446, 92, 3, 'rgba(170, 190, 220, 0.55)');
    circle(ctx, 454, 100, 3.6, 'rgba(170, 190, 220, 0.5)');
    ctx.beginPath();
    ctx.moveTo(88, 92);
    ctx.bezierCurveTo(160, 68, 250, 86, 330, 74);
    ctx.bezierCurveTo(400, 64, 452, 84, 488, 72);
    ctx.strokeStyle = 'rgba(170, 130, 250, 0.32)';
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(84, 198);
    ctx.lineTo(84, 178);
    ctx.lineTo(130, 158);
    ctx.lineTo(176, 180);
    ctx.lineTo(232, 150);
    ctx.lineTo(292, 178);
    ctx.lineTo(352, 152);
    ctx.lineTo(414, 180);
    ctx.lineTo(462, 160);
    ctx.lineTo(492, 176);
    ctx.lineTo(492, 198);
    ctx.closePath();
    ctx.fillStyle = '#182a4a';
    ctx.fill();
    ctx.fillStyle = 'rgba(220, 235, 255, 0.55)';
    for (const [px, py] of [[130, 158], [232, 150], [352, 152], [462, 160]]) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - 9, py + 8);
      ctx.lineTo(px + 9, py + 8);
      ctx.closePath();
      ctx.fill();
    }
    for (const [px, ph, pw] of [[104, 34, 13], [124, 24, 10], [164, 30, 12], [196, 22, 9], [262, 32, 12], [284, 24, 10], [382, 30, 12], [406, 22, 9], [440, 34, 13], [468, 26, 10]]) {
      ctx.beginPath();
      ctx.moveTo(px, 198 - ph);
      ctx.lineTo(px + pw, 198);
      ctx.lineTo(px - pw, 198);
      ctx.closePath();
      ctx.fillStyle = '#0d1c33';
      ctx.fill();
    }
    fillRoundRect(ctx, 84, 192, 408, 8, 0, 'rgba(214, 232, 255, 0.5)');
    for (let i = 0; i < 18; i += 1) {
      const sx = 90 + ((i * 89 + 20) % 392);
      const sy = 72 + ((i * 57 + 10) % 116);
      circle(ctx, sx, sy, 1.3, 'rgba(255, 255, 255, 0.55)');
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(104, 184);
    ctx.lineTo(192, 74);
    ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 9; i += 1) {
      circle(ctx, 96 + i * 48, 52, 2.6, '#ffe9b0', '#7a521b', 1);
      circle(ctx, 96 + i * 48, 212, 2.6, '#ffe9b0', '#7a521b', 1);
    }
    fillRoundRect(ctx, 50, 16, 4, 38, 2, '#8a5f2a');
    fillRoundRect(ctx, 44, 48, 486, 7, 3.5, '#c58f38');
    fillRoundRect(ctx, 44, 48, 486, 2.6, 1.3, '#f1c873');
    for (const bx of [66, 292, 514]) {
      ctx.beginPath();
      ctx.moveTo(bx - 7, 55);
      ctx.lineTo(bx + 7, 55);
      ctx.lineTo(bx, 44);
      ctx.closePath();
      ctx.fillStyle = '#a8762f';
      ctx.fill();
    }
    drawSuitcase(ctx, 102, 27, 46, 27, '#8a4a32', '#5a2e1e', { x: 118, y: 35, w: 13, h: 9, color: '#f1e2c2' });
    drawSuitcase(ctx, 160, 30, 34, 24, '#2f6b70', '#1f4a4e');
    drawSuitcase(ctx, 432, 25, 38, 29, '#7a2f3a', '#4a1c24', { x: 444, y: 34, w: 14, h: 10, color: '#f1e2c2' });
    line(ctx, 140, 0, 140, 132, '#2a1a22', 3);
    line(ctx, 438, 0, 438, 132, '#2a1a22', 3);
    for (const [cx, flip] of [[62, 1], [514, -1]]) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - flip * 2, 48);
      ctx.quadraticCurveTo(cx + flip * 26, 50, cx + flip * 30, 70);
      ctx.quadraticCurveTo(cx + flip * 20, 130, cx + flip * 26, 154);
      ctx.quadraticCurveTo(cx + flip * 30, 190, cx + flip * 28, 222);
      ctx.lineTo(cx - flip * 4, 222);
      ctx.closePath();
      ctx.fillStyle = '#7a2f3e';
      ctx.fill();
      ctx.strokeStyle = '#4a1824';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 190, 200, 0.22)';
      ctx.lineWidth = 2;
      for (const dx of [-4, 8, 18]) {
        ctx.beginPath();
        ctx.moveTo(cx + flip * dx, 56);
        ctx.quadraticCurveTo(cx + flip * (dx + 2), 130, cx + flip * dx, 214);
        ctx.stroke();
      }
      ctx.restore();
    }
    fillRoundRect(ctx, 54, 44, 468, 6, 3, '#c58f38');
    for (let rx = 68; rx <= 510; rx += 22) {
      ring(ctx, rx, 50, 4, 2, '#ffe9b0');
    }
    fillRoundRect(ctx, 480, 146, 38, 15, 6, '#ffd166');
    fillRoundRect(ctx, 480, 146, 38, 5, 3, '#fff0c0');
    circle(ctx, 498, 153.5, 4.4, '#ffe9b0', '#8a5a16', 1.4);
    fillV(ctx, 0, 420, 576, 60, [
      [0, '#3c1f36'],
      [1, '#1e1022'],
    ]);
    line(ctx, 0, 420, 576, 420, 'rgba(224, 172, 78, 0.45)', 2.4);
    ctx.strokeStyle = 'rgba(224, 172, 78, 0.16)';
    ctx.lineWidth = 1.6;
    for (let x = 0; x <= 576; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 420);
      ctx.lineTo(x + 20, 480);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 48, 420);
      ctx.lineTo(x + 20, 480);
      ctx.stroke();
    }
    const drawSeat = (x, flip) => {
      const w = 232;
      const h = 172;
      const top = 252;
      ctx.save();
      ellipse(ctx, x + w / 2, 424, w / 2 + 6, 12, 'rgba(0, 0, 0, 0.35)');
      const grad = ctx.createLinearGradient(0, top, 0, top + h);
      grad.addColorStop(0, '#2a6b70');
      grad.addColorStop(0.6, '#1f545c');
      grad.addColorStop(1, '#143c46');
      fillRoundRect(ctx, x, top, w, h, 24, grad);
      strokeRoundRect(ctx, x, top, w, h, 24, '#0e2a32', 2.4);
      ctx.strokeStyle = 'rgba(160, 230, 230, 0.3)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 26, top + 8);
      ctx.quadraticCurveTo(x + w / 2, top + 2, x + w - 26, top + 8);
      ctx.stroke();
      fillRoundRect(ctx, x + 10, 360, w - 20, 60, 16, '#28636b');
      ctx.strokeStyle = 'rgba(10, 30, 36, 0.5)';
      ctx.lineWidth = 2;
      line(ctx, x + w / 2, 364, x + w / 2, 418, 'rgba(10, 30, 36, 0.5)', 2);
      fillRoundRect(ctx, x + (flip ? w - 18 : 0), 300, 18, 96, 9, '#1a4a52');
      for (let i = 0; i < 9; i += 1) {
        circle(ctx, x + 20 + i * 24, top + h - 8, 2.4, '#e0ac4e');
      }
      const hcx = x + w / 2;
      fillRoundRect(ctx, hcx - 69, 264, 138, 56, 12, '#18424a');
      strokeRoundRect(ctx, hcx - 69, 264, 138, 56, 12, 'rgba(224, 172, 78, 0.65)', 2);
      ctx.restore();
      return hcx;
    };
    drawSeat(14, 0);
    const rightCenter = drawSeat(330, 1);
    drawHeadrestPattern(ctx, rightCenter, 292, 'A');
    fillRoundRect(ctx, 250, 212, 76, 110, 8, '#122a3a');
    strokeRoundRect(ctx, 250, 212, 76, 110, 8, 'rgba(224, 172, 78, 0.25)', 1.6);
    fillRoundRect(ctx, 279, 340, 18, 82, 4, '#5f3a26');
    ellipse(ctx, 288, 424, 30, 8, '#3f2518');
    fillRoundRect(ctx, 240, 318, 96, 24, 10, '#7a4a2e');
    ellipse(ctx, 288, 320, 48, 9, '#c08a58');
    fillRoundRect(ctx, 246, 322, 84, 4, 2, 'rgba(255, 230, 190, 0.25)');
    for (const d of this.differences) d.draw(ctx, variant, t);
    drawLampShade(ctx, 140, 142, 'A');
    vignette(ctx, 576, 480, 0.34);
  },
};
