// Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
// "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createRelativeTime } from '@uispace/core/relative-time'

@Component({
  selector: 'us-relative-time',
  host: { style: 'display: contents' },
  template: `
    <time data-slot="relative-time" data-us [attr.datetime]="state().iso" [attr.title]="state().title" [attr.class]="hostClass()">{{ state().text }}</time>
  `,
})
export class RelativeTime {
  readonly date = input.required<string | number | Date>()
  readonly locale = input<string>()

  /** The class on <us-relative-time>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRelativeTime({
    date: undefined as unknown as string | number | Date,
    locale: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setDate(this.date()))
    effect(() => this.controller.setLocale(this.locale()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="relative-time"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'relative-time', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
