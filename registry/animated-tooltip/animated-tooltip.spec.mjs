import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'AnimatedTooltip',
  slug: 'animated-tooltip',
  description: 'A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.',
  controller: { create: 'createAnimatedTooltip', from: '@uispace/core/animated-tooltip', types: ['TooltipPerson'] },
  props: [{ name: 'items', type: 'TooltipPerson[]', sync: 'setItems' }],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      focusItem: 'Show the name card of one avatar: pass its id, or null to hide it.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'animated-tooltip', ref: 'root' }, [
    each('person', 'state.items', 'person.id',
      el('button', { type: 'button', 'data-slot': 'animated-tooltip-item', ':data-id': 'person.id', '--person-color': 'person.color', '@focus': 'controller.focusItem(person.id)', '@blur': 'controller.focusItem(null)' }, [
        when('person.image', el('img', { 'data-slot': 'animated-tooltip-image', ':src': 'person.image', alt: '', draggable: 'false', decoding: 'async' })),
        el('span', { 'aria-hidden': 'true' }, [text('person.initials')]),
        el('span', { 'data-slot': 'sr-only' }, [text("person.name + ', ' + person.role")]),
        when('state.hovered === person.id',
          el('span', { 'data-slot': 'animated-tooltip-card', role: 'tooltip' }, [
            el('b', {}, [text('person.name')]),
            el('small', {}, [text('person.role')]),
          ])),
      ])),
  ]),
  demo: { imports: ['tooltipPeople'], props: { items: 'tooltipPeople' } },
})
