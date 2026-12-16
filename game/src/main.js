import { PALETTE, SCENE_LEFT, SCENE_RIGHT, VIEW } from './config.js';
import { SCENES, TOTAL_DIFFERENCES } from './scenes/index.js';
import { createGameState, findDifferenceAt, updateGame } from './state.js';
import { applyShotQuery } from './shots.js';
import { Renderer } from './render.js';
import { SynthAudio } from './audio.js';
import { attachInput } from './input.js';
const canvas = document.getElementById('game');
canvas.width = VIEW.w;
canvas.height = VIEW.h;
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const seedRaw = Number(params.get('seed') || 1);
const state = createGameState(Number.isFinite(seedRaw) ? seedRaw : 1);
state.muted = false;
const shot = applyShotQuery(state, params);
const audio = new SynthAudio();
const renderer = new Renderer(ctx);
attachInput(canvas, state, audio);
const statusEl = document.getElementById('status');
let lastStatus = '';
function updateStatus() {
  let line = '';
  if (state.phase === 'title') {
    line = `ODD CURIO: The Wandering Cabinet. ${SCENES.length} rooms, ${TOTAL_DIFFERENCES} oddities. Press Enter to open the cabinet.`;
  } else {
    const scene = SCENES[state.roomIndex];
    const remaining = scene.differences.length - state.found.length;
    if (state.phase === 'hunt') {
      line = `Room ${scene.roman}, ${scene.name}. ${remaining} differences left. Time ${Math.ceil(state.timeLeft)} seconds.`;
    } else if (state.phase === 'clear') {
      line = `${scene.name} cleared with ${state.rooms[state.roomIndex]?.stars ?? 0} stars. Press Enter for the next room.`;
    } else if (state.phase === 'timeup') {
      line = `Time is up in ${scene.name}. Press Enter to retry.`;
    } else if (state.phase === 'paused') {
      line = 'Game paused. Press Escape or P to resume.';
    } else if (state.phase === 'complete') {
      line = `Cabinet mastered! ${state.totalStars} of ${SCENES.length * 3} stars. Press Enter to play again.`;
    }
  }
  if (statusEl && line !== lastStatus) {
    lastStatus = line;
    statusEl.textContent = line;
  }
}
window.__oddcurio = {
  state,
  scenes: SCENES,
  renderer,
  audio,
  shot,
  palette: PALETTE,
  sceneLeft: SCENE_LEFT,
  sceneRight: SCENE_RIGHT,
  findDifferenceAt,
};
let last = performance.now();
let firstFrame = true;
function frame(now) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
  last = now;
  updateGame(state, dt, audio);
  renderer.render(state);
  updateStatus();
  if (firstFrame) {
    firstFrame = false;
    if (shot) window.__shotReady = true;
  }
  window.requestAnimationFrame(frame);
}
updateStatus();
window.requestAnimationFrame(frame);
