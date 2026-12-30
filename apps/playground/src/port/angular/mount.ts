import '@angular/compiler'
import { createComponent, provideZonelessChangeDetection, type Type } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import { Stepper } from './stepper'

export const mounter = (Part: Type<any>, tag: string) => async (el: HTMLElement, first: any) => {
  const app = await createApplication({ providers: [provideZonelessChangeDetection()] }), host = document.createElement(tag); el.append(host)
  const c = createComponent(Part, { environmentInjector: app.injector, hostElement: host }); let on = first.onChange
  const set = ({ onChange, ...p }: any) => { on = onChange; for (const [k, v] of Object.entries(p)) c.setInput(k, v) }
  c.instance.valueChange.subscribe((v: number) => on?.(v)); set(first); app.attachView(c.hostView); await app.whenStable()
  return { set, remove: () => { c.destroy(); host.remove() } }
}
// Not <stepper-count>: the web component owns that name on a page with both.
export const mount = mounter(Stepper, 'stepper-angular')
