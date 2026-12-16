import {
  BUTTONS, FONT_SANS, FONT_SERIF, PALETTE, PANELS, ROOM_TILES, SCENE, SCENE_LABELS, SCENE_LEFT, SCENE_RIGHT, TIMING, VIEW, formatClock,
} from './config.js';
import {
  brandWordmark, drawButton, drawFoundMarker, drawHintPulse, drawKeyCap, drawMissCross, drawStar, fillRoundRect, fillV, line, radialGlow, roundRectPath, strokeRoundRect, text, circle, ellipse, ring,
} from './paint.js';
import { SCENES } from './scenes/index.js';
export class Renderer {
  constructor(ctx) {
    this.ctx = ctx;
  }
  render(state) {
    const ctx = this.ctx;
    const t = state.uiTime;
    ctx.save();
    ctx.clearRect(0, 0, VIEW.w, VIEW.h);
    this.drawBackdrop(ctx, state, t);
    if (state.phase === 'title') {
      this.drawTitle(ctx, state, t);
      ctx.restore();
      return;
    }
    const scene = SCENES[state.roomIndex];
    this.drawHeader(ctx, state, scene, t);
    this.drawPanel(ctx, state, scene, 'A', SCENE_LEFT, SCENE_LABELS.original, t);
    this.drawPanel(ctx, state, scene, 'B', SCENE_RIGHT, SCENE_LABELS.variant, t);
    this.drawFooter(ctx, state, scene, t);
    if (state.phase === 'clear') this.drawClearOverlay(ctx, state, scene, t);
    else if (state.phase === 'timeup') this.drawTimeUpOverlay(ctx, state, scene, t);
    else if (state.phase === 'complete') this.drawCompleteOverlay(ctx, state, t);
    else if (state.phase === 'paused') this.drawPausedOverlay(ctx, state, t);
    ctx.restore();
  }
  drawBackdrop(ctx, state, t) {
    fillV(ctx, 0, 0, VIEW.w, VIEW.h, [
      [0, '#070b15'],
      [0.45, '#0d1424'],
      [1, '#080c17'],
    ]);
    radialGlow(ctx, 640, 54, 560, 'rgba(255, 196, 96, 0.055)', 'rgba(0,0,0,0)');
    radialGlow(ctx, 640, 360, 620, 'rgba(56, 189, 248, 0.04)', 'rgba(0,0,0,0)');
    if (state.phase !== 'title') {
      for (let i = 0; i < 42; i += 1) {
        const x = (i * 197 + 61) % VIEW.w;
        const y = (i * 271 + 37) % VIEW.h;
        const a = 0.05 + 0.05 * Math.sin(t * 1.2 + i);
        circle(ctx, x, y, i % 5 === 0 ? 1.4 : 1, `rgba(255, 236, 190, ${a})`);
      }
    }
  }
  drawHeader(ctx, state, scene, t) {
    brandWordmark(ctx, 30, 31, 27, PALETTE.gold);
    text(ctx, 'THE WANDERING CABINET', 31, 51, { size: 12, weight: 700, color: PALETTE.inkMuted, tracking: 2.6 });
    const roomLabel = `ROOM ${scene.roman} · ${scene.name.toUpperCase()}`;
    text(ctx, roomLabel, 31, 73, { size: 16, weight: 800, color: PALETTE.ink, tracking: 0.8 });
    const px = 344;
    const py = 10;
    const pw = 492;
    const ph = 68;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 19;
    ctx.shadowOffsetY = 5;
    fillRoundRect(ctx, px, py, pw, ph, 34, 'rgba(9, 14, 26, 0.92)');
    ctx.shadowColor = 'rgba(0,0,0,0)';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    const innerGrad = ctx.createLinearGradient(0, py, 0, py + ph);
    innerGrad.addColorStop(0, 'rgba(34, 46, 72, 0.65)');
    innerGrad.addColorStop(1, 'rgba(12, 18, 32, 0.2)');
    fillRoundRect(ctx, px + 2, py + 2, pw - 4, ph - 4, 32, innerGrad);
    strokeRoundRect(ctx, px + 0.5, py + 0.5, pw - 1, ph - 1, 34, 'rgba(255, 209, 102, 0.62)', 1.6);
    strokeRoundRect(ctx, px + 4.5, py + 4.5, pw - 9, ph - 9, 30, 'rgba(255, 255, 255, 0.07)', 1);
    ctx.restore();
    const remaining = scene.differences.length - state.found.length;
    const found = state.found.length;
    ctx.save();
    ctx.font = `800 50px ${FONT_SANS}`;
    const numW = ctx.measureText(String(remaining)).width;
    ctx.font = `800 24px ${FONT_SANS}`;
    const leftW = ctx.measureText('LEFT').width;
    const groupW = numW + 12 + leftW;
    const gx = px + 22 + (228 - groupW) / 2;
    text(ctx, String(remaining), gx, py + 37, {
      size: 50,
      weight: 800,
      color: remaining === 0 ? PALETTE.success : PALETTE.gold,
      align: 'left',
      baseline: 'middle',
    });
    text(ctx, 'LEFT', gx + numW + 12, py + 43, {
      size: 24,
      weight: 800,
      color: PALETTE.ink,
      align: 'left',
      baseline: 'middle',
      tracking: 1.4,
    });
    ctx.restore();
    line(ctx, px + 252, py + 17, px + 252, py + 51, 'rgba(255, 255, 255, 0.14)', 1.5);
    const fx = px + 270;
    text(ctx, 'FOUND', fx, py + 26, { size: 13, weight: 700, color: PALETTE.inkMuted, tracking: 2 });
    text(ctx, `${found} / ${scene.differences.length}`, fx, py + 47, { size: 22, weight: 800, color: PALETTE.ink });
    const total = scene.differences.length;
    const pipStart = fx + 82;
    const spacing = total > 1 ? Math.min(15, 104 / (total - 1)) : 0;
    for (let i = 0; i < total; i += 1) {
      const cx = pipStart + i * spacing;
      const cy = py + 37;
      if (i < found) {
        radialGlow(ctx, cx, cy, 12, 'rgba(255, 209, 102, 0.35)');
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI / 4);
        fillRoundRect(ctx, -4.4, -4.4, 8.8, 8.8, 1.6, PALETTE.gold);
        ctx.restore();
      } else {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI / 4);
        strokeRoundRect(ctx, -4.2, -4.2, 8.4, 8.4, 1.6, 'rgba(255, 255, 255, 0.28)', 1.4);
        ctx.restore();
      }
    }
    const tx = 902;
    const recentMiss = state.toast && state.toast.kind === 'miss' && t - state.toast.at < 0.5;
    const low = state.timeLeft <= 20;
    text(ctx, 'TIME REMAINING', tx, py + 20, { size: 13, weight: 700, color: PALETTE.inkMuted, tracking: 1.8 });
    text(ctx, formatClock(state.timeLeft), 1250, py + 27, {
      size: 38,
      weight: 800,
      color: low || recentMiss ? PALETTE.danger : PALETTE.ink,
      align: 'right',
    });
    const bx = tx;
    const by = py + 46;
    const bw = 348;
    const bh = 14;
    fillRoundRect(ctx, bx, by, bw, bh, 7, '#141d2e');
    strokeRoundRect(ctx, bx + 0.5, by + 0.5, bw - 1, bh - 1, 7, 'rgba(255, 255, 255, 0.15)', 1.2);
    const ratio = Math.max(0, Math.min(1, state.timeLeft / TIMING.roundSeconds));
    if (ratio > 0) {
      const fw = Math.max(bh, bw * ratio);
      const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      if (ratio <= 0.2) {
        grad.addColorStop(0, '#ff6b6b');
        grad.addColorStop(1, '#ffb347');
      } else {
        grad.addColorStop(0, '#f2a65a');
        grad.addColorStop(1, '#ffd166');
      }
      fillRoundRect(ctx, bx, by, fw, bh, 7, grad);
      fillRoundRect(ctx, bx + 4, by + 2.4, Math.max(0, fw - 8), 3.2, 1.6, 'rgba(255, 255, 255, 0.4)');
    }
    for (const k of [0.25, 0.5, 0.75]) {
      line(ctx, bx + bw * k, by + 1.5, bx + bw * k, by + bh - 1.5, 'rgba(8, 12, 22, 0.5)', 1.4);
    }
    if (low && !state.frozen) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 7);
      ring(ctx, 1250 - 96, py + 27, 24, 2, `rgba(255, 107, 107, ${pulse * 0.35})`);
    }
    if (state.toast && t - state.toast.at < 1.5) {
      const age = t - state.toast.at;
      const alpha = Math.min(1, age < 1.1 ? 1 : (1.5 - age) / 0.4);
      const isHint = state.toast.kind === 'hint';
      text(ctx, state.toast.text, 1250 - 152, py + ph + 6, {
        size: 15,
        weight: 800,
        color: isHint ? PALETTE.accent : PALETTE.danger,
        align: 'right',
        alpha,
        tracking: 1,
      });
    }
  }
  drawPanel(ctx, state, scene, side, rect, label, t) {
    const ctx2 = ctx;
    const px = side === 'A' ? PANELS.leftX : PANELS.rightX;
    const py = PANELS.y;
    const pw = PANELS.w;
    const ph = PANELS.h;
    ctx2.save();
    ctx2.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx2.shadowBlur = 24;
    ctx2.shadowOffsetY = 8;
    const bodyGrad = ctx2.createLinearGradient(0, py, 0, py + ph);
    bodyGrad.addColorStop(0, '#1a2439');
    bodyGrad.addColorStop(0.18, '#141d30');
    bodyGrad.addColorStop(1, '#0c1322');
    fillRoundRect(ctx2, px, py, pw, ph, 20, bodyGrad);
    ctx2.shadowColor = 'rgba(0,0,0,0)';
    ctx2.shadowBlur = 0;
    ctx2.shadowOffsetY = 0;
    strokeRoundRect(ctx2, px + 0.75, py + 0.75, pw - 1.5, ph - 1.5, 20, side === 'A' ? 'rgba(255, 209, 102, 0.42)' : 'rgba(139, 233, 253, 0.34)', 1.6);
    strokeRoundRect(ctx2, px + 5, py + 5, pw - 10, ph - 10, 16, 'rgba(255, 255, 255, 0.05)', 1);
    for (const [sx, sy] of [[px + 13, py + 13], [px + pw - 13, py + 13], [px + 13, py + ph - 13], [px + pw - 13, py + ph - 13]]) {
      circle(ctx2, sx, sy, 2.4, 'rgba(255, 226, 150, 0.55)');
    }
    const tabW = 138;
    const tabX = px + 16;
    const tabY = py - 11;
    fillRoundRect(ctx2, tabX, tabY, tabW, 24, 12, '#101827');
    strokeRoundRect(ctx2, tabX + 0.5, tabY + 0.5, tabW - 1, 23, 12, side === 'A' ? 'rgba(255, 209, 102, 0.65)' : 'rgba(139, 233, 253, 0.55)', 1.4);
    circle(ctx2, tabX + 17, tabY + 12, 4, side === 'A' ? PALETTE.gold : '#8be9fd');
    text(ctx2, label, tabX + 30, tabY + 12.5, {
      size: 14,
      weight: 800,
      color: side === 'A' ? PALETTE.goldSoft : '#c9f6ff',
      tracking: 1.4,
    });
    const sx = rect.x;
    const sy = rect.y;
    const sw = SCENE.w;
    const sh = SCENE.h;
    ctx2.save();
    roundRectPath(ctx2, sx, sy, sw, sh, 12);
    ctx2.clip();
    ctx2.save();
    ctx2.translate(sx, sy);
    try {
      scene.paintScene(ctx2, side, t);
    } catch (err) {
      fillV(ctx2, 0, 0, sw, sh, [[0, '#1a2638'], [1, '#0e1626']]);
      text(ctx2, 'Scene failed to paint', sw / 2, sh / 2, { size: 18, align: 'center', color: PALETTE.danger });
    }
    for (const diff of scene.differences) {
      if (state.found.includes(diff.id)) {
        const at = state.foundAt[diff.id] ?? -10;
        const age = t - at;
        const markerR = Math.min(Math.max(diff.r, 26), 30);
        drawFoundMarker(ctx2, diff.x, diff.y, markerR, age >= 0 ? age / 0.75 : 2);
      }
    }
    if (state.phase === 'hunt' && state.hintTarget) {
      const target = scene.differences.find((d) => d.id === state.hintTarget);
      if (target) {
        const phase = (t * 0.58) % 1;
        const hintR = Math.min(Math.max(target.r, 26), 34);
        drawHintPulse(ctx2, target.x, target.y, hintR, phase);
      }
    }
    if (state.missMark && state.missMark.side === side) {
      const age = t - state.missMark.at;
      if (age >= 0 && age < 0.65) {
        drawMissCross(ctx2, state.missMark.x, state.missMark.y, age / 0.65);
      }
    }
    ctx2.restore();
    ctx2.restore();
    roundRectPath(ctx2, sx, sy, sw, sh, 12);
    ctx2.strokeStyle = 'rgba(255, 232, 176, 0.28)';
    ctx2.lineWidth = 1.4;
    ctx2.stroke();
    ctx2.restore();
  }
  drawFooter(ctx, state, scene, t) {
    line(ctx, 30, 603, 1250, 603, 'rgba(255, 255, 255, 0.07)', 1);
    const hunting = state.phase === 'hunt';
    const hover = state.hoverButton;
    drawButton(ctx, BUTTONS.hint, {
      label: 'HINT',
      key: 'H',
      sub: `−${TIMING.hintPenalty}s`,
      accent: PALETTE.gold,
      hover: hover === 'hint' && hunting,
      disabled: !hunting,
    });
    drawButton(ctx, BUTTONS.restart, {
      label: 'RESTART',
      key: 'R',
      accent: PALETTE.gold,
      hover: hover === 'restart' && hunting,
      disabled: !hunting,
    });
    const muteLabel = state.muted ? 'SOUND OFF' : 'SOUND ON';
    drawButton(ctx, BUTTONS.mute, {
      label: muteLabel,
      key: 'M',
      accent: state.muted ? PALETTE.inkMuted : PALETTE.accent,
      hover: hover === 'mute',
      active: !state.muted,
    });
    SCENES.forEach((room, i) => {
      const tile = ROOM_TILES[i];
      const current = i === state.roomIndex;
      const roomState = state.rooms[i];
      const isHover = hover === `room-${i}`;
      ctx.save();
      if (current) {
        ctx.shadowColor = 'rgba(255, 209, 102, 0.45)';
        ctx.shadowBlur = 16;
      }
      const g = ctx.createLinearGradient(0, tile.y, 0, tile.y + tile.h);
      g.addColorStop(0, current ? '#26334f' : isHover ? '#1e2940' : '#161f32');
      g.addColorStop(1, current ? '#172034' : '#0e1524');
      fillRoundRect(ctx, tile.x, tile.y, tile.w, tile.h, 12, g);
      ctx.shadowColor = 'rgba(0,0,0,0)';
      ctx.shadowBlur = 0;
      strokeRoundRect(ctx, tile.x + 0.5, tile.y + 0.5, tile.w - 1, tile.h - 1, 12, current ? PALETTE.gold : isHover ? 'rgba(255, 209, 102, 0.55)' : 'rgba(255, 255, 255, 0.13)', current ? 2 : 1.2);
      text(ctx, room.roman, tile.x + tile.w / 2, tile.y + 22, {
        size: 22,
        weight: 700,
        family: FONT_SERIF,
        color: current ? PALETTE.gold : roomState.cleared ? PALETTE.goldSoft : PALETTE.inkMuted,
        align: 'center',
      });
      for (let s = 0; s < 3; s += 1) {
        const sx = tile.x + tile.w / 2 + (s - 1) * 15;
        const sy = tile.y + 42;
        if (roomState.cleared && s < roomState.stars) {
          drawStar(ctx, sx, sy, 5, 6, 2.5, PALETTE.gold, -Math.PI / 2);
        } else {
          circle(ctx, sx, sy, 2.6, current ? 'rgba(255, 209, 102, 0.35)' : 'rgba(255, 255, 255, 0.16)');
        }
      }
      ctx.restore();
    });
    text(ctx, 'CLICK THE ODDITIES', 30, 696, { size: 12, weight: 700, color: PALETTE.inkDim, tracking: 1.6 });
    text(ctx, 'ESC PAUSE  ·  1–6 ROOMS', 1250, 696, { size: 12, weight: 700, color: PALETTE.inkDim, tracking: 1.6, align: 'right' });
  }
  drawOverlayScrim(ctx, alpha = 0.55) {
    fillV(ctx, 0, 0, VIEW.w, VIEW.h, [[0, `rgba(4, 7, 15, ${alpha})`], [1, `rgba(4, 7, 15, ${alpha + 0.08})`]]);
  }
  drawCard(ctx, x, y, w, h) {
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 14;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, 'rgba(26, 37, 60, 0.97)');
    g.addColorStop(0.5, 'rgba(15, 23, 40, 0.97)');
    g.addColorStop(1, 'rgba(10, 16, 30, 0.97)');
    fillRoundRect(ctx, x, y, w, h, 24, g);
    ctx.shadowColor = 'rgba(0,0,0,0)';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    strokeRoundRect(ctx, x + 1, y + 1, w - 2, h - 2, 23, 'rgba(255, 209, 102, 0.65)', 2);
    strokeRoundRect(ctx, x + 8, y + 8, w - 16, h - 16, 18, 'rgba(255, 255, 255, 0.08)', 1);
    ctx.restore();
  }
  drawOrnamentLine(ctx, cx, y, halfW, color = 'rgba(255, 209, 102, 0.55)') {
    const grad = ctx.createLinearGradient(cx - halfW, 0, cx + halfW, 0);
    grad.addColorStop(0, 'rgba(255, 209, 102, 0)');
    grad.addColorStop(0.5, color);
    grad.addColorStop(1, 'rgba(255, 209, 102, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - halfW, y - 1, halfW * 2, 2);
    ctx.save();
    ctx.translate(cx, y);
    ctx.rotate(Math.PI / 4);
    fillRoundRect(ctx, -4.5, -4.5, 9, 9, 2, PALETTE.gold);
    ctx.restore();
    circle(ctx, cx - 18, y, 2.2, 'rgba(255, 209, 102, 0.7)');
    circle(ctx, cx + 18, y, 2.2, 'rgba(255, 209, 102, 0.7)');
  }
  drawStars(ctx, cx, y, earned, total = 3, radius = 26, gap = 70) {
    for (let i = 0; i < total; i += 1) {
      const sx = cx + (i - (total - 1) / 2) * gap;
      const filled = i < earned;
      if (filled) {
        ctx.save();
        ctx.shadowColor = 'rgba(255, 200, 90, 0.7)';
        ctx.shadowBlur = 22;
        drawStar(ctx, sx, y, 5, radius, radius * 0.45, PALETTE.gold, -Math.PI / 2, '#8a5a16', 2);
        ctx.restore();
        drawStar(ctx, sx, y, 5, radius * 0.62, radius * 0.28, '#fff3c4', -Math.PI / 2);
      } else {
        drawStar(ctx, sx, y, 5, radius, radius * 0.45, 'rgba(255, 255, 255, 0.05)', -Math.PI / 2, 'rgba(255, 255, 255, 0.22)', 2);
      }
    }
  }
  drawClearOverlay(ctx, state, scene, t) {
    this.drawOverlayScrim(ctx, 0.24);
    const cx = 640;
    const cardX = 400;
    const cardY = 146;
    const cardW = 480;
    const cardH = 470;
    this.drawCard(ctx, cardX, cardY, cardW, cardH);
    text(ctx, `ROOM ${scene.roman} CLEARED`, cx, cardY + 42, { size: 17, weight: 800, color: PALETTE.gold, align: 'center', tracking: 3.4 });
    text(ctx, scene.name, cx, cardY + 80, { size: 30, weight: 700, family: FONT_SERIF, color: PALETTE.ink, align: 'center' });
    const room = state.rooms[state.roomIndex];
    this.drawStars(ctx, cx, cardY + 148, room?.stars ?? 0, 3, 26, 70);
    this.drawOrnamentLine(ctx, cx, cardY + 204, 150);
    const stats = [
      ['TIME USED', `${Math.round(room?.timeUsed ?? 0)}s`],
      ['MISSES', `${room?.misses ?? 0}`],
      ['HINTS', `${room?.hints ?? 0}`],
    ];
    stats.forEach(([label, value], i) => {
      const sx = cx + (i - 1) * 132;
      text(ctx, label, sx, cardY + 232, { size: 12, weight: 700, color: PALETTE.inkMuted, align: 'center', tracking: 2 });
      text(ctx, value, sx, cardY + 262, { size: 25, weight: 800, color: PALETTE.ink, align: 'center' });
    });
    text(ctx, `CABINET STARS  ${state.totalStars} / ${SCENES.length * 3}`, cx, cardY + 302, {
      size: 14,
      weight: 800,
      color: PALETTE.goldSoft,
      align: 'center',
      tracking: 2,
    });
    const last = state.roomIndex + 1 >= SCENES.length;
    drawButton(ctx, BUTTONS.next, {
      label: last ? 'FINISH THE CABINET' : `NEXT · ROOM ${SCENES[state.roomIndex + 1].roman}`,
      key: '⏎',
      accent: PALETTE.gold,
      hover: state.hoverButton === 'next',
    });
    text(ctx, last ? 'Press Enter to seal the cabinet' : `Press Enter to enter ${SCENES[state.roomIndex + 1].name}`, cx, cardY + 446, {
      size: 13,
      weight: 600,
      color: PALETTE.inkMuted,
      align: 'center',
    });
  }
  drawTimeUpOverlay(ctx, state, scene, t) {
    this.drawOverlayScrim(ctx, 0.58);
    const cx = 640;
    const cardX = 400;
    const cardY = 154;
    const cardW = 480;
    const cardH = 452;
    this.drawCard(ctx, cardX, cardY, cardW, cardH);
    text(ctx, "TIME'S UP", cx, cardY + 56, { size: 38, weight: 700, family: FONT_SERIF, color: PALETTE.danger, align: 'center', tracking: 3 });
    text(ctx, 'The cabinet door swung shut.', cx, cardY + 100, { size: 16, weight: 600, color: PALETTE.inkMuted, align: 'center' });
    text(ctx, `${state.found.length} of ${scene.differences.length} oddities found`, cx, cardY + 148, {
      size: 20,
      weight: 800,
      color: PALETTE.ink,
      align: 'center',
    });
    this.drawOrnamentLine(ctx, cx, cardY + 188, 140, 'rgba(255, 107, 107, 0.5)');
    drawButton(ctx, BUTTONS.retry, {
      label: 'TRY THIS ROOM AGAIN',
      key: '⏎',
      accent: PALETTE.gold,
      hover: state.hoverButton === 'retry',
    });
    text(ctx, 'Press Enter or R to restart the room', cx, cardY + 436, { size: 13, weight: 600, color: PALETTE.inkMuted, align: 'center' });
  }
  drawCompleteOverlay(ctx, state, t) {
    this.drawOverlayScrim(ctx, 0.62);
    const cx = 640;
    const cardX = 376;
    const cardY = 132;
    const cardW = 528;
    const cardH = 472;
    this.drawCard(ctx, cardX, cardY, cardW, cardH);
    text(ctx, 'CABINET MASTERED', cx, cardY + 42, { size: 18, weight: 800, color: PALETTE.gold, align: 'center', tracking: 4 });
    text(ctx, 'All Six Rooms Restored', cx, cardY + 82, { size: 32, weight: 700, family: FONT_SERIF, color: PALETTE.ink, align: 'center' });
    this.drawStars(ctx, cx, cardY + 138, Math.min(3, Math.max(1, Math.round(state.totalStars / 6))), 3, 24, 66);
    text(ctx, `TOTAL STARS  ${state.totalStars} / ${SCENES.length * 3}`, cx, cardY + 190, {
      size: 16,
      weight: 800,
      color: PALETTE.goldSoft,
      align: 'center',
      tracking: 2,
    });
    this.drawOrnamentLine(ctx, cx, cardY + 218, 170);
    SCENES.forEach((room, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const sx = cardX + 74 + col * 126;
      const sy = cardY + 238 + row * 58;
      fillRoundRect(ctx, sx, sy, 118, 44, 10, 'rgba(255, 255, 255, 0.04)');
      strokeRoundRect(ctx, sx + 0.5, sy + 0.5, 117, 43, 10, 'rgba(255, 209, 102, 0.32)', 1.2);
      text(ctx, room.roman, sx + 26, sy + 22, { size: 20, weight: 700, family: FONT_SERIF, color: PALETTE.gold, align: 'center' });
      text(ctx, room.short, sx + 44, sy + 22, { size: 13, weight: 700, color: PALETTE.ink, align: 'left' });
      const stars = state.rooms[i]?.stars ?? 0;
      for (let s = 0; s < 3; s += 1) {
        drawStar(ctx, sx + 88 + s * 10, sy + 36, 5, 4, 1.8, s < stars ? PALETTE.gold : 'rgba(255,255,255,0.16)');
      }
    });
    drawButton(ctx, BUTTONS.retry, {
      label: 'PLAY AGAIN FROM ROOM I',
      key: '⏎',
      accent: PALETTE.gold,
      hover: state.hoverButton === 'retry',
    });
  }
  drawPausedOverlay(ctx, state, t) {
    this.drawOverlayScrim(ctx, 0.6);
    const cx = 640;
    this.drawCard(ctx, 440, 238, 400, 224);
    text(ctx, 'PAUSED', cx, 300, { size: 34, weight: 700, family: FONT_SERIF, color: PALETTE.gold, align: 'center', tracking: 4 });
    text(ctx, 'The cabinet waits patiently.', cx, 344, { size: 16, weight: 600, color: PALETTE.inkMuted, align: 'center' });
    this.drawOrnamentLine(ctx, cx, 374, 120);
    text(ctx, 'Press ESC or P to resume', cx, 412, { size: 16, weight: 700, color: PALETTE.ink, align: 'center' });
  }
  drawTitle(ctx, state, t) {
    fillV(ctx, 0, 0, VIEW.w, VIEW.h, [
      [0, '#080c18'],
      [0.5, '#121b34'],
      [0.82, '#1a1730'],
      [1, '#0a0c16'],
    ]);
    radialGlow(ctx, 640, 430, 420, 'rgba(255, 200, 110, 0.16)', 'rgba(0,0,0,0)');
    radialGlow(ctx, 250, 150, 360, 'rgba(94, 234, 212, 0.08)', 'rgba(0,0,0,0)');
    radialGlow(ctx, 1050, 170, 340, 'rgba(167, 139, 250, 0.09)', 'rgba(0,0,0,0)');
    for (let i = 0; i < 110; i += 1) {
      const x = (i * 173 + 31) % VIEW.w;
      const y = (i * 269 + 17) % VIEW.h;
      const tw = 0.2 + 0.3 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.3));
      const r = i % 9 === 0 ? 1.7 : i % 4 === 0 ? 1.2 : 0.8;
      circle(ctx, x, y, r, `rgba(255, 240, 205, ${tw})`);
    }
    strokeRoundRect(ctx, 22.5, 22.5, VIEW.w - 45, VIEW.h - 45, 26, 'rgba(255, 209, 102, 0.45)', 2);
    strokeRoundRect(ctx, 32.5, 32.5, VIEW.w - 65, VIEW.h - 65, 20, 'rgba(255, 209, 102, 0.2)', 1.2);
    for (const [cx, cy] of [[22, 22], [VIEW.w - 22, 22], [22, VIEW.h - 22], [VIEW.w - 22, VIEW.h - 22]]) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      fillRoundRect(ctx, -8, -8, 16, 16, 3, '#101827');
      strokeRoundRect(ctx, -8, -8, 16, 16, 3, 'rgba(255, 209, 102, 0.75)', 1.8);
      ctx.restore();
      circle(ctx, cx, cy, 3.4, PALETTE.gold);
    }
    text(ctx, 'A CURIOUS SPOT-THE-DIFFERENCE COLLECTION', 640, 88, { size: 16, weight: 700, color: PALETTE.gold, align: 'center', tracking: 4.4 });
    drawStar(ctx, 196, 87, 4, 9, 3.5, 'rgba(255, 209, 102, 0.8)');
    drawStar(ctx, 1084, 87, 4, 9, 3.5, 'rgba(255, 209, 102, 0.8)');
    ctx.save();
    ctx.font = `700 112px ${FONT_SERIF}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const goldGrad = ctx.createLinearGradient(0, 120, 0, 228);
    goldGrad.addColorStop(0, '#fff8e2');
    goldGrad.addColorStop(0.45, '#ffe6a8');
    goldGrad.addColorStop(0.78, '#ffd066');
    goldGrad.addColorStop(1, '#f2ae42');
    ctx.fillStyle = goldGrad;
    ctx.shadowColor = 'rgba(255, 180, 70, 0.4)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 6;
    const chars = [...'ODD CURIO'];
    const tracking = 12;
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);
    let cursor = 640 - totalW / 2;
    for (let i = 0; i < chars.length; i += 1) {
      ctx.fillText(chars[i], cursor + widths[i] / 2, 180);
      cursor += widths[i] + tracking;
    }
    ctx.restore();
    text(ctx, 'THE WANDERING CABINET', 640, 262, { size: 27, weight: 700, color: PALETTE.ink, align: 'center', tracking: 9 });
    this.drawOrnamentLine(ctx, 640, 300, 240);
    this.drawWanderingCabinet(ctx, 640, 426, t);
    drawButton(ctx, BUTTONS.start, {
      label: 'OPEN THE CABINET',
      key: '⏎',
      accent: PALETTE.gold,
      hover: state.hoverButton === 'start',
    });
    text(ctx, '6 ORIGINAL ROOMS  ·  45 ODDITIES  ·  2:00 PER ROOM  ·  HINT −10s  ·  MISS −3s', 640, 662, {
      size: 15,
      weight: 700,
      color: PALETTE.goldSoft,
      align: 'center',
      tracking: 1.6,
    });
    text(ctx, 'CLICK BOTH PICTURES TO HUNT  ·  H HINT  ·  R RESTART  ·  M SOUND  ·  1–6 ROOMS', 640, 688, {
      size: 12,
      weight: 600,
      color: PALETTE.inkMuted,
      align: 'center',
      tracking: 1.8,
    });
  }
  drawWanderingCabinet(ctx, cx, cy, t) {
    radialGlow(ctx, cx, cy - 10, 230, 'rgba(255, 208, 120, 0.2)', 'rgba(0, 0, 0, 0)');
    for (let i = 0; i < 16; i += 1) {
      const a = i * 2.4 + t * 0.25;
      const rx = 190 + (i % 4) * 22;
      const ry = 112 + (i % 3) * 16;
      const px = cx + Math.cos(a) * rx;
      const py = cy - 12 + Math.sin(a) * ry;
      circle(ctx, px, py, i % 5 === 0 ? 2.4 : 1.5, `rgba(255, 226, 150, ${0.25 + 0.25 * Math.sin(t * 2 + i)})`);
    }
    ellipse(ctx, cx, cy + 86, 176, 20, 'rgba(0, 0, 0, 0.45)');
    const bx = cx - 148;
    const by = cy - 76;
    const bw = 296;
    const bh = 148;
    const interior = ctx.createLinearGradient(0, by, 0, by + bh);
    interior.addColorStop(0, '#0e2c3d');
    interior.addColorStop(0.55, '#1f4750');
    interior.addColorStop(1, '#3b2f48');
    fillRoundRect(ctx, bx + 8, by + 8, bw - 16, bh - 10, 8, interior);
    radialGlow(ctx, cx, by + bh * 0.45, 120, 'rgba(255, 214, 130, 0.32)', 'rgba(0,0,0,0)');
    line(ctx, bx + 22, by + 58, bx + bw - 22, by + 58, 'rgba(255, 214, 130, 0.55)', 2.4);
    line(ctx, bx + 22, by + 104, bx + bw - 22, by + 104, 'rgba(255, 214, 130, 0.55)', 2.4);
    ctx.save();
    ctx.translate(cx - 62, by + 40 + Math.sin(t * 2) * 2);
    ellipse(ctx, 0, 0, 15, 8, '#7ad8d0');
    ctx.beginPath();
    ctx.moveTo(-13, 0);
    ctx.lineTo(-24, -7);
    ctx.lineTo(-24, 7);
    ctx.closePath();
    ctx.fillStyle = '#a7f0ea';
    ctx.fill();
    circle(ctx, 8, -2, 1.8, '#16202c');
    ctx.restore();
    drawStar(ctx, cx + 6, by + 40, 5, 12, 5, '#ffd166', -Math.PI / 2, '#8a5a16', 1.4);
    ctx.save();
    ctx.translate(cx + 64, by + 40);
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0.6, Math.PI * 2 - 0.6);
    ctx.quadraticCurveTo(-8, 0, 13 * Math.cos(0.6), 13 * Math.sin(0.6));
    ctx.closePath();
    ctx.fillStyle = '#fff3c4';
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(cx - 68, by + 82);
    circle(ctx, 0, 0, 16, '#e0ac4e', '#7a521b', 2);
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI) / 4;
      circle(ctx, Math.cos(a) * 18, Math.sin(a) * 18, 4.4, '#e0ac4e', '#7a521b', 1.4);
    }
    circle(ctx, 0, 0, 5, '#2a1d25');
    ctx.restore();
    circle(ctx, cx + 2, by + 86, 13, '#4ade80', 'rgba(230,250,255,0.8)', 2);
    fillRoundRect(ctx, cx - 4, by + 62, 12, 16, 3, 'rgba(190, 230, 235, 0.5)');
    fillRoundRect(ctx, cx - 4, by + 58, 12, 6, 2, '#c98b4e');
    fillRoundRect(ctx, cx + 52, by + 76, 22, 16, 4, '#f7efe0');
    ring(ctx, cx + 78, by + 84, 6, 3, '#e8dcc4');
    ellipse(ctx, cx + 63, by + 76, 11, 3, '#8a5a3a');
    line(ctx, bx + 22, by + 128, bx + bw - 22, by + 128, 'rgba(255, 214, 130, 0.3)', 2);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    fillRoundRect(ctx, bx - 12, by - 12, bw + 24, 20, 6, '#3b2333');
    fillRoundRect(ctx, bx - 12, by + bh - 6, bw + 24, 18, 6, '#3b2333');
    fillRoundRect(ctx, bx - 12, by - 10, 16, bh + 14, 5, '#3b2333');
    fillRoundRect(ctx, bx + bw - 4, by - 10, 16, bh + 14, 5, '#3b2333');
    ctx.restore();
    strokeRoundRect(ctx, bx - 12, by - 12, bw + 24, 20, 6, '#d9a441', 1.6);
    strokeRoundRect(ctx, bx - 12, by + bh - 6, bw + 24, 18, 6, '#d9a441', 1.6);
    line(ctx, bx - 12, by + 4, bx + bw + 12, by + 4, 'rgba(255, 226, 150, 0.6)', 1.6);
    for (const dir of [-1, 1]) {
      const hingeX = dir < 0 ? bx - 6 : bx + bw + 6;
      ctx.save();
      ctx.beginPath();
      if (dir < 0) {
        ctx.moveTo(hingeX, by + 4);
        ctx.lineTo(hingeX - 58, by + 24);
        ctx.lineTo(hingeX - 58, by + bh + 6);
        ctx.lineTo(hingeX, by + bh + 4);
      } else {
        ctx.moveTo(hingeX, by + 4);
        ctx.lineTo(hingeX + 58, by + 24);
        ctx.lineTo(hingeX + 58, by + bh + 6);
        ctx.lineTo(hingeX, by + bh + 4);
      }
      ctx.closePath();
      ctx.fillStyle = '#4a2a3a';
      ctx.fill();
      ctx.strokeStyle = '#d9a441';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.5)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(hingeX + dir * 10 - 7, by + 22, 14, bh - 36);
      ctx.fillStyle = '#e0ac4e';
      circle(ctx, hingeX + dir * 18, by + 76, 3.2, '#ffd166');
      ctx.restore();
    }
    fillRoundRect(ctx, bx + 40, by - 34, bw - 80, 24, 8, '#3b2333');
    strokeRoundRect(ctx, bx + 40, by - 34, bw - 80, 24, 8, '#d9a441', 1.8);
    circle(ctx, cx, by - 22, 9, '#141d30', '#ffd166', 2);
    line(ctx, cx, by - 22, cx + 4, by - 27, '#ffd166', 1.8);
    line(ctx, cx, by - 22, cx - 4, by - 21, '#ffe9b0', 1.4);
    drawStar(ctx, bx + 58, by - 22, 5, 7, 3, '#ffd166');
    drawStar(ctx, bx + bw - 58, by - 22, 5, 7, 3, '#ffd166');
    for (let i = 0; i < 2; i += 1) {
      const dx = bx + 52 + i * 96;
      fillRoundRect(ctx, dx, by + bh + 10, 92, 28, 6, '#3b2333');
      strokeRoundRect(ctx, dx + 0.5, by + bh + 10.5, 91, 27, 6, '#d9a441', 1.4);
      circle(ctx, dx + 46, by + bh + 24, 4, '#ffd166', '#7a521b', 1.2);
    }
    for (const lx of [bx + 8, bx + bw - 8]) {
      ctx.beginPath();
      ctx.moveTo(lx, by + bh + 8);
      ctx.quadraticCurveTo(lx + (lx < cx ? -10 : 10), by + bh + 30, lx + (lx < cx ? -2 : 2), by + bh + 40);
      ctx.strokeStyle = '#3b2333';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.strokeStyle = '#d9a441';
      ctx.lineWidth = 2;
      ctx.stroke();
      circle(ctx, lx + (lx < cx ? -2 : 2), by + bh + 40, 5, '#e0ac4e', '#7a521b', 1.4);
    }
  }
}
