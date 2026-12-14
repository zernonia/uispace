import { defineComponent, el, text, each, when } from '../spec.mjs'
import { appWindow } from '../_app-window.mjs'

export default defineComponent({
  name: 'FeaturesShowcase',
  slug: 'features-showcase',
  block: 'Features',
  description: 'Features beside the product: pick one and the app’s screen for it slides in. It moves on by itself, a bar filling under the current feature, and pauses while you look.',
  controller: { create: 'createFeaturesShowcase', from: '@uispace/core/blocks/features-showcase', types: ['ShowcaseItem'] },
  props: [
    { name: 'eyebrow', type: 'string', sync: 'setEyebrow', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    // Features: id, title, text and the screen to show for it.
    { name: 'items', type: 'ShowcaseItem[]', sync: 'setItems' },
    // Milliseconds on each feature before moving on.
    { name: 'interval', type: 'number', sync: 'setInterval', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Show one feature: pass its id. This stops the rotation.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'features-showcase', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ':data-paused': "state.paused ? '' : undefined", ':data-auto': "state.auto ? '' : undefined", '--duration': 'state.duration' }, [
    el('header', { 'data-slot': 'features-showcase-head' }, [
      when('state.eyebrow', el('p', { 'data-slot': 'block-eyebrow' }, [text('state.eyebrow')])),
      el('h2', {}, [text('state.title')]),
      when('state.subtitle', el('p', {}, [text('state.subtitle')])),
    ]),
    el('div', { 'data-slot': 'features-showcase-layout' }, [
      el('div', { 'data-slot': 'features-showcase-list', role: 'tablist', 'aria-label': 'Features', 'aria-orientation': 'vertical' }, [
        each('t', 'state.tabs', 't.id', el('button', { type: 'button', role: 'tab', 'data-slot': 'features-showcase-tab', ':data-id': 't.id', ':aria-selected': "t.active ? 'true' : 'false'", ':tabindex': 't.active ? 0 : -1', '@click': 'controller.select(t.id)' }, [
          el('strong', {}, [text('t.title')]),
          el('span', {}, [text('t.text')]),
          el('i', { 'data-slot': 'features-showcase-progress', 'aria-hidden': 'true' }),
        ])),
      ]),
      el('div', { 'data-slot': 'features-showcase-stage', role: 'tabpanel', 'aria-label': 'Preview' }, [
        each('sc', 'state.screens', 'sc.id', el('div', { 'data-slot': 'features-showcase-screen', ':data-side': 'sc.side' }, [appWindow('sc.app')])),
      ]),
    ]),
  ]),
  demo: { imports: ['ledgerShowcase'], props: { eyebrow: "'Inside Tally'", title: "'Everything between “sent” and “paid”'", subtitle: "'Four screens you will actually use. The rest of the app stays out of the way.'", items: 'ledgerShowcase' } },
})
