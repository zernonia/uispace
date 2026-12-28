// Small line icons the canvas components share (24 × 24, drawn with the current colour).
import { el } from './spec.mjs'

const svg = (...d) => el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', 'data-icon': '' }, d.map((x) => el('path', { d: x })))
export const icons = {
  pen: () => svg('M12 20h9', 'M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z'),
  highlighter: () => svg('m9 11-6 6v3h9l3-3', 'm22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4'),
  eraser: () => svg('m7 21-4.3-4.3a1 1 0 0 1 0-1.4l10-10a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21', 'M22 21H7', 'm5 11 9 9'),
  undo: () => svg('M9 14 4 9l5-5', 'M4 9h10.5a5.5 5.5 0 0 1 0 11H11'),
  redo: () => svg('m15 14 5-5-5-5', 'M20 9H9.5a5.5 5.5 0 0 0 0 11H13'),
  trash: () => svg('M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'),
  download: () => svg('M12 15V3', 'm7 10 5 5 5-5', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'),
  plus: () => svg('M12 5v14', 'M5 12h14'),
  minus: () => svg('M5 12h14'),
  reset: () => svg('M3 12a9 9 0 0 1 15-6.7L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-15 6.7L3 16', 'M3 21v-5h5'),
  rotateLeft: () => svg('M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5'),
  rotateRight: () => svg('M21 12a9 9 0 1 1-3-6.7L21 8', 'M21 3v5h-5'),
  copy: () => svg('M8 8h12v12H8z', 'M16 8V4H4v12h4'),
  front: () => svg('M4 14h10v6H4z', 'M10 4h10v10H10z'),
  flip: () => svg('M12 3v18', 'M8 7 3 12l5 5Z', 'm16 7 5 5-5 5Z'),
  compass: () => svg('M12 3 16 12H8Z', 'M8 12h8l-4 9Z'),
  fit: () => svg('M3 8V3h5', 'M21 8V3h-5', 'M3 16v5h5', 'M21 16v5h-5'),
  close: () => svg('M18 6 6 18', 'm6 6 12 12'),
  play: () => svg('M7 4v16l13-8Z'),
  pause: () => svg('M7 4h3v16H7Z', 'M14 4h3v16h-3Z'),
}
Object.assign(icons, {
  crop: () => svg('M6 2v14a2 2 0 0 0 2 2h14', 'M18 22V8a2 2 0 0 0-2-2H2'),
  filters: () => svg('M9 3a6 6 0 1 0 0 12A6 6 0 0 0 9 3Z', 'M15 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z'),
  sliders: () => svg('M4 7h9', 'M19 7h1', 'M4 17h1', 'M11 17h9', 'M16 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z', 'M8 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z'),
  hand: () => svg('m4 3 7.5 18 2.6-7.4L21.5 11Z'),
  arrow: () => svg('M5 19 19 5', 'M9 5h10v10'),
  box: () => svg('M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z'),
  oval: () => svg('M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z'),
  letters: () => svg('M5 7V5h14v2', 'M12 5v14', 'M9 19h6'),
  hide: () => svg('M4 4h16v16H4Z', 'M4 12h16', 'M12 4v16', 'm4 8 4-4', 'm12 20 8-8'),
  fill: () => svg('M12 3 5 13a8 8 0 1 0 14 0Z', 'M6 15h12'),
  tick: () => svg('m5 12.5 4.5 4.5L19 7.5'),
  file: () => svg('M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z', 'M14 3v5h5'),
  upload: () => svg('M12 15V4', 'm7.5 8.5 4.5-4.5 4.5 4.5', 'M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3'),
})

Object.assign(icons, {
  camera: () => svg('M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z', 'M12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z'),
  mic: () => svg('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3'),
  screen: () => svg('M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z', 'M8 21h8', 'M12 17v4'),
  folder: () => svg('M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z'),
  link: () => svg('M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7', 'M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7'),
  scissors: () => svg('M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z', 'M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z', 'M20 4 8.1 15.9', 'm14.5 14.5 5.5 5.5', 'M8.1 8.1 12 12'),
  sound: () => svg('M11 5 6 9H3v6h3l5 4Z', 'M15.5 8.5a5 5 0 0 1 0 7', 'M18.5 5.5a9 9 0 0 1 0 13'),
  quiet: () => svg('M11 5 6 9H3v6h3l5 4Z', 'm22 9-6 6', 'm16 9 6 6'),
  up: () => svg('M12 19V6', 'm6.5 11.5 5.5-5.5 5.5 5.5'),
})
