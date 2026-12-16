export const VIEW = { w: 1280, h: 720 };
export const PALETTE = {
  ink: '#f4efe4',
  inkMuted: '#9aa6bd',
  inkDim: '#6b7690',
  gold: '#ffd166',
  goldSoft: '#ffe9b0',
  accent: '#5eead4',
  danger: '#ff6b6b',
  success: '#7ee787',
};
export const FONT_SANS = "system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
export const FONT_SERIF = "Georgia, 'Times New Roman', 'Songti SC', serif";
export const SCENE = { w: 576, h: 480 };
export const PANELS = {
  y: 98,
  w: 596,
  h: 500,
  pad: 10,
  leftX: 30,
  rightX: 654,
};
export const SCENE_LEFT = { x: PANELS.leftX + PANELS.pad, y: PANELS.y + PANELS.pad, w: SCENE.w, h: SCENE.h };
export const SCENE_RIGHT = { x: PANELS.rightX + PANELS.pad, y: PANELS.y + PANELS.pad, w: SCENE.w, h: SCENE.h };
export const TIMING = {
  roundSeconds: 120,
  hintPenalty: 10,
  missPenalty: 3,
  hintHighlightSeconds: 3.2,
  clearAutoSeconds: 30,
};
export const SCORE = {
  threeStarRemaining: 0.45,
  twoStarRemaining: 0.2,
  threeStarMaxMisses: 2,
  threeStarMaxHints: 0,
};
export const BUTTONS = {
  hint: { x: 30, y: 614, w: 188, h: 56 },
  restart: { x: 230, y: 614, w: 164, h: 56 },
  mute: { x: 406, y: 614, w: 156, h: 56 },
  start: { x: 470, y: 566, w: 340, h: 64 },
  next: { x: 470, y: 512, w: 340, h: 60 },
  retry: { x: 470, y: 512, w: 340, h: 60 },
};
export const ROOM_TILES = Array.from({ length: 6 }, (_, i) => ({
  x: 592 + i * 110,
  y: 614,
  w: 102,
  h: 56,
}));
export const SCENE_LABELS = {
  original: 'ORIGINAL',
  variant: 'VARIANT',
};
export function panelSceneRect(side) {
  return side === 'A' ? SCENE_LEFT : SCENE_RIGHT;
}
export function formatClock(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mm = Math.floor(clamped / 60);
  const ss = clamped % 60;
  return `${mm}:${ss.toString().padStart(2, '0')}`;
}
