import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'WheelPicker',
  slug: 'wheel-picker',
  description: 'Values on a drum, like a phone’s time picker: flick a column and it lands where the throw carries it. For times, dates, sizes or anything in columns.',
  controller: { create: 'createWheelPicker', from: '@uispace/core/wheel-picker', types: ['WheelColumn'] },
  props: [
    { name: 'columns', type: 'WheelColumn[]', sync: 'setColumns' },
    { name: 'value', type: 'string[]', sync: 'setValue', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string[] }', option: 'onValueChange' }],
  slots: [],
  agent: { actions: { pick: 'Turn a column to a value: pass the column id and the value.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'wheel-picker', ref: 'root', role: 'group', ':aria-label': 'state.label' }, [
    each('c', 'state.columns', 'c.id', el('div', { 'data-slot': 'wheel-picker-column', ':data-id': 'c.id', role: 'spinbutton', tabindex: '0', ':aria-label': 'c.label', ':aria-valuenow': 'c.index', 'aria-valuemin': '0', ':aria-valuemax': 'c.last', ':aria-valuetext': 'c.text' }, [
      el('div', { 'data-slot': 'wheel-picker-drum', 'aria-hidden': 'true' }, [
        each('o', 'c.options', 'o.id', el('span', { 'data-slot': 'wheel-picker-option', '--i': 'o.i', ':data-active': "o.on ? '' : undefined" }, [text('o.label')])),
      ]),
    ])),
  ]),
  demo: {
    scene: { class: 'scene-wheel', before: '<span class="scene-who"><b>Wake up</b><small>Weekdays, before the kettle</small></span>' },
    imports: ['wakeColumns'],
    state: { time: "['06', '45', 'AM']" },
    props: { columns: 'wakeColumns', value: 'time', label: "'Wake-up time'" },
    sets: { valueChange: ['time', 'e.value'] },
    events: { valueChange: '`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`' },
    controls: [{ label: 'Sleep in', set: ['time', "time[0] === '09' ? ['06', '45', 'AM'] : ['09', '30', 'AM']"] }],
  },
})
