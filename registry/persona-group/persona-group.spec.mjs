import { defineComponent, el, each, text } from '../spec.mjs'

export default defineComponent({
  name: 'PersonaGroup',
  slug: 'persona-group',
  description: 'A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you point at.',
  controller: { create: 'createPersonaGroup', from: '@uispace/core/persona-group', types: ['PersonaPerson'], },
  props: [
    { name: 'people', type: 'PersonaPerson[]', sync: 'setPeople' },
    { name: 'speaking', type: 'string | null', sync: 'setSpeaking', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'select', type: '{ person: PersonaPerson }', option: 'onSelect' }],
  slots: [],
  mount: 'root',
  agent: { actions: [] },
  template: el('ul', { 'data-slot': 'persona-group', ref: 'root', ':aria-label': 'state.label' }, [
    each('one', 'state.items', 'one.id',
      el('li', {}, [
        el('button', { type: 'button', 'data-slot': 'persona-group-item', ':data-id': 'one.id', ':data-speaking': "one.speaking ? '' : undefined", ':aria-label': 'one.says' }, [
          el('span', { 'data-slot': 'persona-group-face' }, [el('img', { 'data-slot': 'persona-picture', ':src': 'one.src', alt: '', draggable: 'false' })]),
          el('span', { 'data-slot': 'persona-group-name' }, [text('one.text')]),
        ]),
      ])),
  ]),
  demo: {
    scene: { class: 'scene-room', before: '<span class="scene-who"><b>Friday demo</b><small>8 people · 24:10</small></span>' },
    imports: ['roomPeople', 'nextSpeaker'],
    state: { talking: "'ines'" },
    props: { people: 'roomPeople', speaking: 'talking', label: "'On the call'" },
    sets: { select: ['talking', 'e.person.id'] },
    events: { select: '`${e.person.name} has the floor`' },
    controls: [{ label: 'Next speaker', set: ['talking', 'nextSpeaker(talking)'] }, { label: 'Quiet', set: ['talking', "''"] }],
  },
})
