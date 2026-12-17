import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'CtaDownload',
  slug: 'cta-download',
  block: 'CTA',
  description: 'A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.',
  controller: { create: 'createCtaDownload', from: '@uispace/core/blocks/cta-download', types: ['Platform'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'app', type: 'string', sync: 'setApp', optional: true },
    { name: 'version', type: 'string', sync: 'setVersion', optional: true },
    { name: 'platforms', type: 'Platform[]', sync: 'setPlatforms' },
  ],
  events: [{ name: 'download', type: '{ platform: string }', option: 'onDownload' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      choose: 'Choose the platform: pass its id.',
      download: 'Start the download for the chosen platform.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'cta-download', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'cta-download-panel' }, [
      el('div', { 'data-slot': 'cta-download-icon', 'aria-hidden': 'true' }, [el('b', {}, [text('state.mark')])]),
      el('div', { 'data-slot': 'cta-download-copy' }, [
        el('h2', {}, [text('state.heading')]),
        el('p', {}, [text('state.subheading')]),
        prim('SegmentedControl', { 'data-part': 'cta-download-platforms', ':value': "state.platformPick", '@valueChange': "controller.choose($value)", 'aria-label': 'Platform' }, [prim('SegmentedControlIndicator'), 
          each('x', 'state.platforms', 'x.id', prim('SegmentedControlItem', { ':value': "x.id" }, [text('x.label')])),
        ]),
        el('button', { type: 'button', 'data-slot': 'cta-download-button', ':data-busy': "state.busy ? '' : undefined", ':data-done': "state.done ? '' : undefined", '@click': 'controller.download()' }, [el('i', { 'aria-hidden': 'true' }), el('span', { 'aria-live': 'polite' }, [text('state.label')])]),
        el('small', { 'data-slot': 'cta-download-meta' }, [text('state.app'), when('state.version', el('span', {}, [' ', text('state.version')])), when('state.detail', el('span', {}, [' · ', text('state.detail')]))]),
      ]),
    ]),
  ]),
  demo: { imports: ['platforms'], props: { heading: "'Take uispace offline'", subheading: "'The desktop app keeps every component, block and template on your machine, with copy-paste code for all six frameworks.'", app: "'uispace for desktop'", version: "'2.4'", platforms: 'platforms' }, events: { download: '`Downloading for ${e.platform}`' } },
})
