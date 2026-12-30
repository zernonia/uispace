import { createApp, h, nextTick, shallowRef } from 'vue'
import Stepper from './Stepper.vue'
export async function mount(el: HTMLElement, first: any) {
  const props = shallowRef(first), app = createApp({ render: () => h(Stepper, props.value) }); app.mount(el); await nextTick()
  return { set: (p: any) => { props.value = p }, remove: () => app.unmount() }
}
