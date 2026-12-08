import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'ButtonGroup',
  slug: 'button-group',
  description: 'Buttons joined into one control, horizontal or vertical.',
  controller: { create: 'createButtonGroup', from: '@uiverse/core/button-group', types: [] },
  props: [{ name: 'orientation', type: "'horizontal' | 'vertical'", sync: 'setOrientation', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { role: 'group', 'data-slot': 'button-group', ref: 'root', ':data-orientation': "state.orientation ?? 'horizontal'" }, [slot('default', null)]),
  demo: {
    state: { orientation: "'horizontal'" },
    props: { orientation: 'orientation' },
    content: '<div class="group-demo"><button data-slot="button" data-variant="outline" type="button">Archive</button><button data-slot="button" data-variant="outline" type="button">Report</button><button data-slot="button" data-variant="outline" type="button">Snooze</button></div>',
    controls: [{ label: 'Flip', set: ['orientation', "orientation === 'horizontal' ? 'vertical' : 'horizontal'"] }],
  },
})
