// Generated from registry/toaster/toaster.spec.mjs: edit the spec, then run `pnpm generate`.
// Stacked toasts: older ones tuck behind the newest, hovering fans them out and pauses their timers, and each swipes away sideways. Call toast({ title }) from anywhere.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createToaster, type ToastStore } from '@uispace/core/toaster'

@Component({
  selector: 'us-toaster',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="toaster" aria-label="Notifications" aria-live="polite" data-us [attr.data-expanded]="state().expanded ? '' : undefined" [attr.class]="hostClass()">
      @for (item of state().toasts; track item.id) {
        <div data-slot="toaster-toast" role="status" [attr.data-toast-id]="item.id" [attr.data-leaving]="item.leaving ? '' : undefined">
          <div data-slot="toaster-toast-title">{{ item.title }}</div>
          @if (item.description) {
            <div data-slot="toaster-toast-description">{{ item.description }}</div>
          }
          <button type="button" data-slot="toaster-toast-close" aria-label="Dismiss" (click)="controller.dismiss(item.id)">×</button>
        </div>
      }
    </section>
  `,
})
export class Toaster {
  readonly store = input<ToastStore>()

  /** The class on <us-toaster>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createToaster({
    store: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStore(this.store()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="toaster"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'toaster', controller: this.controller, agent: {'actions':{'dismiss':'Dismiss a toast: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
