import { defineComponent, el, text, each, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

const btn = (label, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'sketch-canvas-button', 'aria-label': label, title: label, '@click': click, ...extra }, [icon])

export default defineComponent({
  name: 'SketchCanvas',
  slug: 'sketch-canvas',
  description: 'Freehand drawing after react-sketch-canvas: pen, highlighter and eraser, colours and sizes, smoothed strokes that follow pen pressure, undo and redo, clear, and download as PNG.',
  controller: { create: 'createSketchCanvas', from: '@uispace/core/sketch-canvas', types: ['SketchStroke'] },
  props: [
    // Strokes: id, tool ('pen' or 'highlighter'), color, size and points [x, y][] in px.
    { name: 'strokes', type: 'SketchStroke[]', sync: 'setStrokes', optional: true },
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    { name: 'sizes', type: 'number[]', sync: 'setSizes', optional: true },
    { name: 'background', type: 'string', sync: 'setBackground', optional: true },
  ],
  events: [{ name: 'change', type: '{ strokes: SketchStroke[] }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      undo: 'Take back the last stroke.',
      redo: 'Put back a stroke that was taken back.',
      clear: 'Clear the sketch.',
      toPng: 'Read the sketch as a PNG data URL.',
      download: 'Download the sketch as a PNG.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'sketch-canvas', ref: 'root', ':data-tool': 'state.tool' }, [
    el('div', { 'data-slot': 'sketch-canvas-toolbar', role: 'toolbar', 'aria-label': 'Drawing tools' }, [
      el('div', { 'data-slot': 'sketch-canvas-group', role: 'group', 'aria-label': 'Tool' }, [
        btn('Pen (P)', icons.pen(), "controller.setTool('pen')", { ':aria-pressed': "state.tool === 'pen' ? 'true' : 'false'" }),
        btn('Highlighter (H)', icons.highlighter(), "controller.setTool('highlighter')", { ':aria-pressed': "state.tool === 'highlighter' ? 'true' : 'false'" }),
        btn('Eraser (E)', icons.eraser(), "controller.setTool('eraser')", { ':aria-pressed': "state.tool === 'eraser' ? 'true' : 'false'" }),
      ]),
      el('div', { 'data-slot': 'sketch-canvas-group', role: 'radiogroup', 'aria-label': 'Colour' }, [
        each('c', 'state.colors', 'c.id', el('button', { type: 'button', role: 'radio', 'data-slot': 'sketch-canvas-swatch', ':aria-label': 'c.label', ':aria-checked': "c.on ? 'true' : 'false'", '--c': 'c.value', '@click': 'controller.setColor(c.value)' })),
      ]),
      el('div', { 'data-slot': 'sketch-canvas-group', role: 'radiogroup', 'aria-label': 'Size' }, [
        each('z', 'state.sizes', 'z.id', el('button', { type: 'button', role: 'radio', 'data-slot': 'sketch-canvas-size', ':aria-label': 'z.label', ':aria-checked': "z.on ? 'true' : 'false'", '--dot': 'z.dot', '--c': 'state.color', '@click': 'controller.setSize(z.value)' })),
      ]),
      el('div', { 'data-slot': 'sketch-canvas-group' }, [
        btn('Undo', icons.undo(), 'controller.undo()', { ':disabled': '!state.canUndo' }),
        btn('Redo', icons.redo(), 'controller.redo()', { ':disabled': '!state.canRedo' }),
        btn('Clear', icons.trash(), 'controller.clear()', { ':disabled': 'state.empty' }),
        btn('Download PNG', icons.download(), 'controller.download()', { ':disabled': 'state.empty' }),
      ]),
    ]),
    el('div', { 'data-slot': 'sketch-canvas-surface', tabindex: '0', role: 'application', 'aria-roledescription': 'drawing canvas', ':aria-label': 'state.summary' }, [
      el('svg', { 'data-slot': 'sketch-canvas-svg', 'aria-hidden': 'true' }, [
        each('s', 'state.strokes', 's.id', el('path', { 'data-slot': 'sketch-canvas-stroke', ':d': 's.d', ':data-tool': 's.tool', ':data-fading': "s.fading ? '' : undefined", '--c': 's.color', ':stroke-width': 's.width' })),
        when('state.live', el('path', { 'data-slot': 'sketch-canvas-stroke', 'data-live': '', ':d': "state.live?.d ?? ''", ':data-tool': "state.live?.tool ?? 'pen'", '--c': "state.live?.color ?? ''", ':stroke-width': "state.live?.width ?? '2'" })),
      ]),
      when('state.empty', el('p', { 'data-slot': 'sketch-canvas-hint', 'aria-hidden': 'true' }, [text("'Draw anywhere'")])),
      when('state.cursor', el('span', { 'data-slot': 'sketch-canvas-cursor', 'aria-hidden': 'true', '--x': "state.cursor?.x ?? '0px'", '--y': "state.cursor?.y ?? '0px'", '--size': "state.cursor?.size ?? '4px'", '--c': 'state.color' })),
    ]),
  ]),
  demo: { scene: { class: 'scene-board' }, imports: ['sketchDoodle'], props: { strokes: 'sketchDoodle' } },
})
