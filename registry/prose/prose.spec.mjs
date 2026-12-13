import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Prose',
  slug: 'prose',
  description: "Readable typography for rich text you don't control: headings, lists, quotes, code and tables.",
  controller: { create: 'createProse', from: '@uispace/core/prose', types: [] },
  props: [],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'prose', ref: 'root' }, [slot('default', null)]),
  demo: {
    content: '<article><h3>Write once, ship six</h3><p>Every uispace component is <strong>one spec</strong> and a core controller. The rest is <a href="https://uispace.dev/registry/">generated</a>.</p><ul><li>React, Vue, Svelte</li><li>Solid, Angular, Web</li></ul><blockquote>Motion is not decoration.</blockquote><p>Install with <code>pnpm add @uispace/react</code>.</p></article>',
  },
})
