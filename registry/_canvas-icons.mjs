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
