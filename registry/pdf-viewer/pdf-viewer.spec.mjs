import { defineComponent, el, text, each, when } from '../spec.mjs'

const icon = (...d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, d.map((x) => el('path', { d: x })))
const tool = (label, press, paths, extra = {}) => el('button', { type: 'button', 'data-slot': 'pdf-viewer-tool', 'aria-label': label, '@click': press, ...extra }, [icon(...paths)])

export default defineComponent({
  name: 'PdfViewer',
  slug: 'pdf-viewer',
  title: 'PDF viewer',
  description: 'Read a PDF in the page: thumbnails, zoom, search with every find marked, and text you can select. Draws only the pages near you.',
  controller: { create: 'createPdfViewer', from: '@uispace/core/pdf-viewer', types: [] },
  props: [
    // An address, or the bytes of a file somebody picked.
    { name: 'src', type: 'string | Uint8Array | ArrayBuffer', sync: 'setSrc' },
    { name: 'name', type: 'string', sync: 'setName', optional: true },
    { name: 'page', type: 'number', sync: 'setPage', optional: true },
    { name: 'height', type: 'number', sync: 'setHeight', optional: true },
    { name: 'thumbnails', type: 'boolean', sync: 'setThumbnails', optional: true },
    // Where pdf.js's worker is served, to read big files off the main thread.
    { name: 'worker', type: 'string', sync: 'setWorker', optional: true },
  ],
  events: [
    { name: 'pageChange', type: '{ page: number; pages: number }', option: 'onPageChange' },
    { name: 'opened', type: '{ pages: number; title: string }', option: 'onLoad' },
  ],
  slots: [],
  agent: {
    actions: { goTo: 'Go to a page: pass its number.', turn: 'Go on or back by a number of pages.', find: 'Find words in the whole document.', next: 'Go to the next find; -1 for the one before.', zoom: 'Closer or further: pass 1 or -1.', fitWidth: 'Make the page as wide as the frame.', download: 'Save the document.' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'pdf-viewer', ref: 'root', role: 'group', ':aria-label': 'state.label', '--height': 'state.height', ':data-status': 'state.status' }, [
    el('div', { 'data-slot': 'pdf-viewer-bar' }, [
      tool('Thumbnails', 'controller.toggleThumbnails()', ['M3.500 2.500h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z', 'M6 2.500v11'], { ':aria-pressed': "state.side ? 'true' : 'false'" }),
      el('b', { 'data-slot': 'pdf-viewer-name' }, [text('state.label')]),
      el('span', { 'data-slot': 'pdf-viewer-pager' }, [
        tool('Previous page', 'controller.turn(-1)', ['m4.500 9.500 3.500-3.500 3.500 3.500'], { ':disabled': 'state.first' }),
        el('input', { 'data-slot': 'pdf-viewer-number', type: 'text', inputmode: 'numeric', 'aria-label': 'Page', autocomplete: 'off' }),
        el('span', { 'data-slot': 'pdf-viewer-total' }, ['of ', text('state.total')]),
        tool('Next page', 'controller.turn(1)', ['m4.500 6.500 3.500 3.500 3.500-3.500'], { ':disabled': 'state.last' }),
      ]),
      el('span', { 'data-slot': 'pdf-viewer-zoom' }, [
        tool('Further away', 'controller.zoom(-1)', ['M3.500 8h9'], { ':disabled': '!state.canOut' }),
        el('button', { type: 'button', 'data-slot': 'pdf-viewer-percent', 'aria-label': 'Fit the width', ':data-on': "state.fitted ? '' : undefined", '@click': 'controller.fitWidth()' }, [text('state.percent')]),
        tool('Closer', 'controller.zoom(1)', ['M3.500 8h9', 'M8 3.500v9'], { ':disabled': '!state.canIn' }),
      ]),
      tool('Search', 'controller.toggleSearch()', ['M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9Z', 'm10.300 10.300 3.200 3.200'], { ':aria-pressed': "state.finding ? 'true' : 'false'" }),
      tool('Download', 'controller.download()', ['M8 2.500v8', 'M4.500 7 8 10.500 11.500 7', 'M3 13.500h10']),
    ]),
    el('div', { 'data-slot': 'pdf-viewer-body' }, [
      when('state.side', el('nav', { 'data-slot': 'pdf-viewer-thumbs', 'aria-label': 'Pages' }, [
        each('t', 'state.thumbs', 't.id', el('button', { type: 'button', 'data-slot': 'pdf-viewer-thumb', ':data-n': 't.n', ':aria-label': 't.label', ':aria-current': "t.on ? 'page' : undefined", '--ratio': 't.ratio', '@click': 'controller.goTo(t.n)' }, [
          el('canvas', { 'aria-hidden': 'true' }),
          el('span', { 'aria-hidden': 'true' }, [text('t.n')]),
          when('t.found', el('i', { 'aria-hidden': 'true' }, [text('t.found')])),
        ])),
      ])),
      el('div', { 'data-slot': 'pdf-viewer-view', tabindex: '0', role: 'region', 'aria-label': 'Document' }, [
        each('p', 'state.pages', 'p.id', el('div', { 'data-slot': 'pdf-viewer-page', ':data-n': 'p.n', role: 'group', ':aria-label': 'p.label', '--w': 'p.w', '--h': 'p.h' }, [
          el('canvas', { 'aria-hidden': 'true' }),
          el('div', { 'data-slot': 'pdf-viewer-marks', 'aria-hidden': 'true' }, []),
          el('div', { 'data-slot': 'pdf-viewer-text' }, []),
        ])),
        when("state.status !== 'ready'", el('p', { 'data-slot': 'pdf-viewer-wait', role: 'status' }, [text('state.message')])),
      ]),
      when('state.finding', el('div', { 'data-slot': 'pdf-viewer-search', role: 'search' }, [
        el('input', { 'data-slot': 'pdf-viewer-find', type: 'text', 'aria-label': 'Find in the document', placeholder: 'Find in the document', autocomplete: 'off' }),
        el('span', { 'data-slot': 'pdf-viewer-found', role: 'status' }, [text('state.found')]),
        tool('Previous find', 'controller.next(-1)', ['m4.500 9.500 3.500-3.500 3.500 3.500'], { ':disabled': '!state.hasHits' }),
        tool('Next find', 'controller.next(1)', ['m4.500 6.500 3.500 3.500 3.500-3.500'], { ':disabled': '!state.hasHits' }),
        tool('Close the search', 'controller.toggleSearch()', ['m4 4 8 8', 'm12 4-8 8']),
      ])),
    ]),
  ]),
  demo: {
    imports: ['ferryGuide'],
    props: { src: 'ferryGuide', name: "'Ferry guide'" },
    events: { pageChange: '`Page ${e.page} of ${e.pages}`' },
  },
})
