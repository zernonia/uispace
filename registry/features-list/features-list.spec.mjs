import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FeaturesList',
  slug: 'features-list',
  block: 'Features',
  description: 'A heading beside a numbered list of features; the row under the pointer or focus opens to its detail while the rest close.',
  controller: { create: 'createFeaturesList', from: '@uispace/core/blocks/features-list', types: ['ListFeature'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'eyebrow', type: 'string', sync: 'setEyebrow', optional: true },
    { name: 'items', type: 'ListFeature[]', sync: 'setItems' },
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
  ],
  events: [{ name: 'action', type: 'Record<string, never>', option: 'onAction' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      open: 'Open one feature’s detail: pass its id.',
      action: 'Follow the section’s button.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'features-list', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'features-list-copy' }, [
      when('state.eyebrow', el('p', { 'data-slot': 'block-eyebrow' }, [text('state.eyebrow')])),
      el('h2', {}, [text('state.heading')]),
      el('p', {}, [text('state.subheading')]),
      when('state.button', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.action()' }, [text('state.button')])),
    ]),
    el('ul', { 'data-slot': 'features-list-items' }, [
      each('it', 'state.items', 'it.id', el('li', { 'data-slot': 'features-list-item', '--i': 'it.i', ':data-open': "it.on ? '' : undefined", '@pointerenter': 'controller.open(it.id)' }, [
        el('button', { type: 'button', ':aria-expanded': "it.on ? 'true' : 'false'", '@focus': 'controller.open(it.id)', '@click': 'controller.open(it.id)' }, [
          el('span', {}, [text('it.n')]), el('b', {}, [text('it.title')]), when('it.tag', el('em', {}, [text('it.tag')])),
        ]),
        el('div', { 'data-slot': 'features-list-detail' }, [el('p', {}, [text('it.text')])]),
      ])),
    ]),
  ]),
  demo: { imports: ['listFeatures'], props: { heading: "'Everything a component needs, nothing it doesn’t'", subheading: "'Behaviour lives in one core; each framework gets a thin adapter that only mounts and updates.'", eyebrow: "'Under the hood'", items: 'listFeatures', button: "'Read the architecture'" }, events: { action: "'Architecture'" } },
})
