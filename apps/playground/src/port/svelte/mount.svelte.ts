import { mount as put, tick, unmount } from 'svelte'
import Stepper from './Stepper.svelte'
export async function mount(target: HTMLElement, first: any) {
  const props = $state({ ...first }), c = put(Stepper, { target, props }); await tick()
  return { set: (p: any) => { for (const k of Object.keys(props)) if (!(k in p)) delete props[k]; Object.assign(props, p) }, remove: () => unmount(c) }
}
