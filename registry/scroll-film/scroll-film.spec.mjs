import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ScrollFilm',
  slug: 'scroll-film',
  description: 'A product film played by scrolling: it turns, comes apart and goes back together frame by frame, with a line of text for each part.',
  controller: { create: 'createScrollFilm', from: '@uispace/core/scroll-film', types: ['FilmCaption', 'FilmDraw'] },
  props: [
    // The pictures, first to last. Or `draw`, to paint each moment yourself.
    { name: 'frames', type: 'string[]', sync: 'setFrames', optional: true },
    { name: 'draw', type: 'FilmDraw', sync: 'setDraw', optional: true },
    { name: 'captions', type: 'FilmCaption[]', sync: 'setCaptions', optional: true },
    // How many screens of scrolling the film takes.
    { name: 'screens', type: 'number', sync: 'setScreens', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'progress', type: '{ progress: number }', option: 'onProgress' }],
  slots: [],
  agent: { actions: [] },
  mount: 'root',
  template: el('section', { 'data-slot': 'scroll-film', ref: 'root', '--screens': 'state.tall' }, [
    el('div', { 'data-slot': 'scroll-film-stage' }, [
      el('canvas', { 'data-slot': 'scroll-film-canvas', role: 'img', ':aria-label': 'state.label' }),
      el('div', { 'data-slot': 'scroll-film-captions' }, [
        each('c', 'state.captions', 'c.id', el('div', { 'data-slot': 'scroll-film-caption', ':data-on': "c.on ? '' : undefined" }, [el('b', {}, [text('c.title')]), when('c.text', el('p', {}, [text('c.text')]))])),
      ]),
    ]),
  ]),
  demo: { scene: { class: 'scene-scroll scene-film' }, imports: ['lensFrames', 'lensCaptions'], props: { frames: 'lensFrames', captions: 'lensCaptions', screens: '5', label: "'A camera lens turning, coming apart and closing again'" } },
})
