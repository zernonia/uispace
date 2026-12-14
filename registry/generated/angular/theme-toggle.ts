// Generated from registry/theme-toggle/theme-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// A sun that turns into a moon: rays tuck in and a bite slides across.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createThemeToggle } from '@uispace/core/theme-toggle'

@Component({
  selector: 'us-theme-toggle',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <button type="button" data-slot="theme-toggle" [attr.aria-label]="state().label" [attr.aria-pressed]="state().dark ? 'true' : 'false'" (click)="controller.toggle()">
      <span data-slot="theme-toggle-icon" aria-hidden="true"></span>
    </button>
  `,
})
export class ThemeToggle {
  readonly dark = input<boolean>()
  readonly change = output<{ dark: boolean }>()

  protected readonly controller = createThemeToggle({
    dark: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setDark(this.dark()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="theme-toggle"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'theme-toggle', controller: this.controller, agent: {'actions':{'toggle':'Switch between light and dark.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
