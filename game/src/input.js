import { BUTTONS, ROOM_TILES, VIEW, panelSceneRect } from './config.js';
import {
  advanceFromClear, applyHint, applyMiss, findDifferenceAt, markFound, resetRoom, retryRoom, startGame, startRoom,
} from './state.js';
import { SCENES } from './scenes/index.js';
function insideRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function buttonAt(state, x, y) {
  if (state.phase === 'title') {
    return insideRect(x, y, BUTTONS.start) ? 'start' : null;
  }
  if (state.phase === 'hunt') {
    if (insideRect(x, y, BUTTONS.hint)) return 'hint';
    if (insideRect(x, y, BUTTONS.restart)) return 'restart';
    if (insideRect(x, y, BUTTONS.mute)) return 'mute';
    for (let i = 0; i < ROOM_TILES.length; i += 1) {
      if (insideRect(x, y, ROOM_TILES[i])) return `room-${i}`;
    }
    return null;
  }
  if (state.phase === 'clear') {
    return insideRect(x, y, BUTTONS.next) ? 'next' : null;
  }
  if (state.phase === 'timeup' || state.phase === 'complete') {
    return insideRect(x, y, BUTTONS.retry) ? 'retry' : null;
  }
  return null;
}
export function attachInput(canvas, state, audio) {
  const toCanvas = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW.w,
      y: ((event.clientY - rect.top) / rect.height) * VIEW.h,
    };
  };
  const togglePause = () => {
    if (state.phase === 'hunt') {
      state.resumePhase = 'hunt';
      state.phase = 'paused';
    } else if (state.phase === 'paused') {
      state.phase = 'hunt';
    }
  };
  const toggleMute = () => {
    audio.unlock();
    state.muted = audio.toggleMuted();
  };
  const handleShortcut = (key) => {
    const k = key.toLowerCase();
    if (state.phase === 'title') {
      if (k === 'enter' || k === ' ') {
        audio.unlock();
        startGame(state);
        audio.playUi();
        return true;
      }
      return false;
    }
    if (state.phase === 'paused') {
      if (k === 'escape' || k === 'p' || k === 'enter') {
        state.phase = 'hunt';
        return true;
      }
      return false;
    }
    if (state.phase === 'clear') {
      if (k === 'enter' || k === ' ') {
        advanceFromClear(state);
        audio.playUi();
        return true;
      }
      return false;
    }
    if (state.phase === 'timeup') {
      if (k === 'enter' || k === ' ' || k === 'r') {
        retryRoom(state, SCENES[state.roomIndex]);
        audio.playUi();
        return true;
      }
      return false;
    }
    if (state.phase === 'complete') {
      if (k === 'enter' || k === ' ' || k === 'r') {
        startGame(state);
        audio.playUi();
        return true;
      }
      return false;
    }
    if (k === 'h') {
      applyHint(state, SCENES[state.roomIndex], audio);
      return true;
    }
    if (k === 'r') {
      resetRoom(state, SCENES[state.roomIndex], 'hunt');
      audio.playUi();
      return true;
    }
    if (k === 'm') {
      toggleMute();
      return true;
    }
    if (k === 'escape' || k === 'p') {
      togglePause();
      return true;
    }
    if (k >= '1' && k <= '6') {
      startRoom(state, Number(k) - 1);
      audio.playUi();
      return true;
    }
    return false;
  };
  const handleClick = (x, y) => {
    audio.unlock();
    const button = buttonAt(state, x, y);
    if (state.phase === 'title') {
      startGame(state);
      audio.playUi();
      return;
    }
    if (state.phase === 'paused') {
      state.phase = 'hunt';
      return;
    }
    if (state.phase === 'clear') {
      if (button === 'next') {
        advanceFromClear(state);
        audio.playUi();
      }
      return;
    }
    if (state.phase === 'timeup' || state.phase === 'complete') {
      if (button === 'retry') {
        if (state.phase === 'complete') startGame(state);
        else retryRoom(state, SCENES[state.roomIndex]);
        audio.playUi();
      }
      return;
    }
    if (state.phase !== 'hunt') return;
    if (button === 'hint') {
      applyHint(state, SCENES[state.roomIndex], audio);
      return;
    }
    if (button === 'restart') {
      resetRoom(state, SCENES[state.roomIndex], 'hunt');
      audio.playUi();
      return;
    }
    if (button === 'mute') {
      toggleMute();
      return;
    }
    if (button && button.startsWith('room-')) {
      startRoom(state, Number(button.split('-')[1]));
      audio.playUi();
      return;
    }
    for (const side of ['A', 'B']) {
      const rect = panelSceneRect(side);
      if (!insideRect(x, y, rect)) continue;
      const sx = x - rect.x;
      const sy = y - rect.y;
      const scene = SCENES[state.roomIndex];
      const hit = findDifferenceAt(scene, state.found, sx, sy);
      if (hit) {
        const result = markFound(state, scene, hit);
        if (result.complete) {
          audio.playClear();
        } else {
          audio.playFind(state.found.length);
        }
      } else {
        applyMiss(state, scene, sx, sy, side, audio);
      }
      return;
    }
  };
  canvas.addEventListener('pointermove', (event) => {
    const p = toCanvas(event);
    state.pointer = { x: p.x, y: p.y, inside: true };
    state.hoverButton = buttonAt(state, p.x, p.y);
    if (state.hoverButton) canvas.style.cursor = 'pointer';
    else if (state.phase === 'hunt') canvas.style.cursor = 'crosshair';
    else canvas.style.cursor = 'default';
  });
  canvas.addEventListener('pointerleave', () => {
    state.pointer.inside = false;
    state.hoverButton = null;
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return;
    const p = toCanvas(event);
    handleClick(p.x, p.y);
    state.hoverButton = buttonAt(state, p.x, p.y);
  });
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (handleShortcut(event.key)) {
      event.preventDefault();
      state.hoverButton = buttonAt(state, state.pointer.x, state.pointer.y);
    }
  });
  window.addEventListener('blur', () => {
    if (state.phase === 'hunt') {
      state.resumePhase = 'hunt';
      state.phase = 'paused';
    }
  });
}
