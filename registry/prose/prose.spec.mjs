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
    content: '<article><img class="prose-demo-photo" alt="" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=880&amp;h=360&amp;q=75" /><h3>Three days in Kyoto</h3><p>Go in <strong>late November</strong>, when the maples turn. Start early: the <a href="https://uispace.dev/c/prose/">Fushimi Inari gates</a> are empty before seven.</p><ul><li>Day one: Higashiyama on foot</li><li>Day two: Arashiyama by bike</li></ul><blockquote>The best meal was the one we got lost on the way to.</blockquote><p>Bus pass: <code>¥1,100</code> a day.</p></article>',
  },
})
