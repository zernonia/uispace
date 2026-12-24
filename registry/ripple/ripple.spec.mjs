import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Ripple',
  slug: 'ripple',
  description: 'Wrap a button: each press sends a ripple out from the point you pressed.',
  controller: { create: 'createRipple', from: '@uispace/core/ripple', types: [] },
  props: [],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('span', { 'data-slot': 'ripple', ref: 'root' }, [
    slot('default', null),
    el('span', { 'data-slot': 'ripple-layer', 'aria-hidden': 'true' }),
  ]),
  demo: { scene: { class: 'scene-deploy', before: '<span class="scene-who"><b>Hold to confirm</b><small>Deletes 14 archived projects</small></span>' }, content: '<button type="button" data-slot="button" data-variant="destructive">Press and hold</button>' },
})
