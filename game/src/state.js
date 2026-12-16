import { SCORE, TIMING } from './config.js';
import { SCENES } from './scenes/index.js';
export function createGameState(seed = 1) {
  return {
    phase: 'title',
    resumePhase: 'hunt',
    roomIndex: 0,
    found: [],
    foundAt: {},
    timeLeft: TIMING.roundSeconds,
    misses: 0,
    hints: 0,
    hintTarget: null,
    hintUntil: 0,
    missMark: null,
    toast: null,
    rooms: SCENES.map(() => ({ cleared: false, stars: 0, timeUsed: 0, misses: 0, hints: 0 })),
    uiTime: 0,
    frozen: false,
    seed,
    totalStars: 0,
    pointer: { x: -1, y: -1, inside: false },
    hoverButton: null,
    shotMode: false,
    muted: false,
  };
}
export function resetRoom(state, scene, phase = 'hunt') {
  state.phase = phase;
  state.found = [];
  state.foundAt = {};
  state.timeLeft = TIMING.roundSeconds;
  state.misses = 0;
  state.hints = 0;
  state.hintTarget = null;
  state.hintUntil = 0;
  state.missMark = null;
  state.toast = null;
  state.roomIndex = SCENES.indexOf(scene) >= 0 ? SCENES.indexOf(scene) : state.roomIndex;
}
export function startGame(state) {
  state.rooms = SCENES.map(() => ({ cleared: false, stars: 0, timeUsed: 0, misses: 0, hints: 0 }));
  state.totalStars = 0;
  state.roomIndex = 0;
  resetRoom(state, SCENES[0], 'hunt');
}
export function startRoom(state, index) {
  const clamped = Math.max(0, Math.min(SCENES.length - 1, index));
  state.roomIndex = clamped;
  resetRoom(state, SCENES[clamped], 'hunt');
}
export function computeStars(timeLeft, misses, hints) {
  const ratio = timeLeft / TIMING.roundSeconds;
  if (ratio >= SCORE.threeStarRemaining && misses <= SCORE.threeStarMaxMisses && hints <= SCORE.threeStarMaxHints) {
    return 3;
  }
  if (ratio >= SCORE.twoStarRemaining) return 2;
  return 1;
}
export function findDifferenceAt(scene, found, sx, sy) {
  const foundSet = new Set(found);
  let best = null;
  let bestRatio = Infinity;
  for (const diff of scene.differences) {
    if (foundSet.has(diff.id)) continue;
    const points = diff.hits && diff.hits.length ? diff.hits : [{ x: diff.x, y: diff.y, r: diff.r }];
    for (const p of points) {
      const ratio = Math.hypot(sx - p.x, sy - p.y) / p.r;
      if (ratio <= 1 && ratio < bestRatio) {
        best = diff;
        bestRatio = ratio;
      }
    }
  }
  return best;
}
export function markFound(state, scene, diff) {
  if (state.found.includes(diff.id)) return { complete: false };
  state.found.push(diff.id);
  state.foundAt[diff.id] = state.uiTime;
  if (state.hintTarget === diff.id) {
    state.hintTarget = null;
    state.hintUntil = 0;
  }
  if (state.found.length === scene.differences.length) {
    const stars = computeStars(state.timeLeft, state.misses, state.hints);
    const timeUsed = TIMING.roundSeconds - state.timeLeft;
    state.rooms[state.roomIndex] = {
      cleared: true,
      stars,
      timeUsed,
      misses: state.misses,
      hints: state.hints,
    };
    state.totalStars = state.rooms.reduce((sum, r) => sum + r.stars, 0);
    state.phase = 'clear';
    return { complete: true, stars };
  }
  return { complete: false };
}
export function applyMiss(state, scene, sx, sy, side, audio = null) {
  if (state.phase !== 'hunt') return false;
  state.misses += 1;
  state.timeLeft = Math.max(0, state.timeLeft - TIMING.missPenalty);
  state.missMark = { x: sx, y: sy, side, at: state.uiTime };
  state.toast = { text: `MISS −${TIMING.missPenalty}s`, kind: 'miss', at: state.uiTime };
  audio?.playMiss();
  if (state.timeLeft <= 0) {
    state.phase = 'timeup';
    audio?.playTimeUp();
  }
  return true;
}
export function applyHint(state, scene, audio = null) {
  if (state.phase !== 'hunt') return false;
  const unfound = scene.differences.filter((d) => !state.found.includes(d.id));
  if (unfound.length === 0) return false;
  const target = unfound[state.hints % unfound.length];
  state.hintTarget = target.id;
  state.hintUntil = state.uiTime + TIMING.hintHighlightSeconds;
  state.hints += 1;
  state.timeLeft = Math.max(0, state.timeLeft - TIMING.hintPenalty);
  state.toast = { text: `HINT −${TIMING.hintPenalty}s`, kind: 'hint', at: state.uiTime };
  audio?.playHint();
  if (state.timeLeft <= 0) {
    state.phase = 'timeup';
    audio?.playTimeUp();
  }
  return true;
}
export function advanceFromClear(state) {
  if (state.phase !== 'clear') return;
  if (state.roomIndex + 1 < SCENES.length) {
    startRoom(state, state.roomIndex + 1);
  } else {
    state.phase = 'complete';
  }
}
export function retryRoom(state, scene) {
  resetRoom(state, scene, 'hunt');
}
export function updateGame(state, dt, audio = null) {
  if (state.frozen) return;
  state.uiTime += dt;
  if (state.phase === 'hunt') {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (state.timeLeft <= 0) {
      state.phase = 'timeup';
      audio?.playTimeUp();
    }
  }
  if (state.hintTarget && state.uiTime > state.hintUntil) {
    state.hintTarget = null;
  }
  if (state.missMark && state.uiTime - state.missMark.at > 0.65) {
    state.missMark = null;
  }
  if (state.toast && state.uiTime - state.toast.at > 1.5) {
    state.toast = null;
  }
}
