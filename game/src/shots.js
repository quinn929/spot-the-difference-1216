import { SCENES } from './scenes/index.js';
import { resetRoom } from './state.js';
const SHOT_TIME = 0.85;
function prepareSceneState(state, sceneIndex) {
  state.roomIndex = sceneIndex;
  resetRoom(state, SCENES[sceneIndex], 'hunt');
  state.found = [];
  state.foundAt = {};
  state.timeLeft = 120;
  state.misses = 0;
  state.hints = 0;
  state.hintTarget = null;
  state.hintUntil = 0;
  state.missMark = null;
  state.toast = null;
}
function markAllAsFound(state, diffs, atTime) {
  for (const diff of diffs) {
    state.found.push(diff.id);
    state.foundAt[diff.id] = atTime;
  }
}
export function applyShotQuery(state, params) {
  const shot = (params.get('shot') || '').toLowerCase();
  if (!shot) return null;
  const seedRaw = Number(params.get('seed') || state.seed || 1);
  state.seed = Number.isFinite(seedRaw) ? seedRaw : 1;
  const sceneRaw = Number(params.get('scene') || 1);
  const sceneIndex = Math.max(0, Math.min(SCENES.length - 1, (Number.isFinite(sceneRaw) ? Math.round(sceneRaw) : 1) - 1));
  const scene = SCENES[sceneIndex];
  state.shotMode = true;
  state.frozen = true;
  state.uiTime = SHOT_TIME;
  state.phase = 'title';
  if (shot === 'title') {
    state.roomIndex = 0;
    state.phase = 'title';
    return shot;
  }
  prepareSceneState(state, sceneIndex);
  state.phase = 'hunt';
  if (shot === 'hunt') {
    const picks = scene.differences.slice(0, 2);
    picks.forEach((diff, i) => {
      state.found.push(diff.id);
      state.foundAt[diff.id] = SHOT_TIME - 0.35 - i * 0.9;
    });
    state.timeLeft = 107;
    return shot;
  }
  if (shot === 'hint') {
    const first = scene.differences[1];
    state.found.push(first.id);
    state.foundAt[first.id] = SHOT_TIME - 1.2;
    state.timeLeft = 101;
    state.hints = 1;
    state.hintTarget = scene.differences[0].id;
    state.hintUntil = SHOT_TIME + 2;
    return shot;
  }
  if (shot === 'clear') {
    markAllAsFound(state, scene.differences, SHOT_TIME - 9);
    state.timeLeft = 63;
    state.misses = 1;
    state.hints = 0;
    state.rooms[sceneIndex] = { cleared: true, stars: 3, timeUsed: 57, misses: 1, hints: 0 };
    state.totalStars = state.rooms.reduce((sum, r) => sum + r.stars, 0);
    state.phase = 'clear';
    return shot;
  }
  return null;
}
