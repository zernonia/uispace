import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'InlineCitation',
  slug: 'inline-citation',
  description: 'Numbered sources inside the sentence. Point at one and a card shows the page and the exact line it came from; move to the next and the card follows.',
  controller: { create: 'createInlineCitation', from: '@uispace/core/inline-citation', types: ['Citation'] },
  props: [
    // The text, with [1] or [2, 3] where a source belongs.
    { name: 'text', type: 'string', sync: 'setText' },
    { name: 'sources', type: 'Citation[]', sync: 'setSources' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'open', type: '{ index: number }', option: 'onOpen' }],
  slots: [],
  agent: { actions: [] },
  mount: 'root',
  template: el('div', { 'data-slot': 'inline-citation', ref: 'root', role: 'group', ':aria-label': 'state.label' }, [
    el('p', { 'data-slot': 'inline-citation-text' }, [
      each('x', 'state.parts', 'x.id', el('span', {}, [
        when('x.cite', el('a', { 'data-slot': 'inline-citation-mark', ':href': 'x.href', target: '_blank', rel: 'noopener', ':data-id': 'x.id', ':data-n': 'x.n', ':data-on': "state.at === x.id ? '' : undefined", ':aria-label': 'x.label', ':aria-describedby': "state.at === x.id ? 'inline-citation-source' : undefined" }, [text('x.text')]), text('x.text')),
      ])),
    ]),
    when('state.open', el('div', { 'data-slot': 'inline-citation-card', id: 'inline-citation-source', popover: 'manual', ':data-up': "state.up ? '' : undefined", '--x': 'state.x', '--y': 'state.y' }, [
      el('span', { 'data-slot': 'inline-citation-site' }, [el('i', { 'aria-hidden': 'true' }, [text('state.source.n')]), text('state.source.site'), when('state.source.date', el('time', {}, [text('state.source.date')]))]),
      el('a', { 'data-slot': 'inline-citation-title', ':href': 'state.source.url', target: '_blank', rel: 'noopener', tabindex: '-1' }, [text('state.source.title')]),
      when('state.source.quote', el('blockquote', {}, [text('state.source.quote')])),
    ])),
  ]),
  demo: {
    scene: { class: 'scene-chatlog', before: '<p class="scene-ask">Why do cats purr?</p>' },
    imports: ['citedText', 'citedSources'],
    props: { text: 'citedText', sources: 'citedSources' },
    events: { open: '`Opening source ${e.index + 1}`' },
  },
})
