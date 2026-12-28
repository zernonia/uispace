import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FallingTags',
  slug: 'falling-tags',
  description: 'Tags that drop in, knock about and settle in a heap. Pick one up and throw it, or press it to choose. For interests, skills and anything too dull as a list.',
  controller: { create: 'createFallingTags', from: '@uispace/core/falling-tags', types: ['FallingTag'] },
  props: [
    { name: 'items', type: 'FallingTag[]', sync: 'setItems' },
    { name: 'gravity', type: 'number', sync: 'setGravity', optional: true },
    { name: 'bounce', type: 'number', sync: 'setBounce', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'select', type: '{ item: FallingTag }', option: 'onSelect' }],
  slots: [],
  agent: { actions: { pick: 'Choose a tag: pass its id.', shake: 'Throw them all in the air.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'falling-tags', ref: 'root', role: 'group', ':aria-label': 'state.label' }, [
    each('x', 'state.items', 'x.id', el('button', { type: 'button', 'data-slot': 'falling-tags-tag', ':data-id': 'x.id', '--tint': "x.color ?? ''", ':data-tinted': "x.color ? '' : undefined", '@click': 'controller.pick(x.id)' }, [
      when('x.image', el('img', { ':src': "x.image ?? ''", alt: '', draggable: 'false', decoding: 'async' })),
      when('x.icon', el('i', { 'aria-hidden': 'true' }, [text("x.icon ?? ''")])),
      el('span', {}, [text('x.label')]),
    ])),
  ]),
  demo: {
    imports: ['weekendTags', 'moreTags'],
    state: { tags: 'weekendTags' },
    props: { items: 'tags', label: "'A good weekend'" },
    events: { select: '`${e.item.label}, noted`' },
    controls: [{ label: 'Add a few', set: ['tags', 'moreTags(tags)'] }, { label: 'Start again', set: ['tags', 'moreTags([])'] }],
  },
})
