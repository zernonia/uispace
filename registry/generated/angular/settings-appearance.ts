// Generated from registry/settings-appearance/settings-appearance.spec.mjs: edit the spec, then run `pnpm generate`.
// Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsAppearance } from '@uispace/core/blocks/settings-appearance'
import { ThemeToggle } from './theme-toggle'
import { BlossomPicker } from './blossom-picker'

@Component({
  selector: 'us-settings-appearance',
  imports: [ThemeToggle, BlossomPicker],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-appearance" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="settings-appearance-grid">
        <article data-slot="block-panel" data-panel="theme">
          <header data-slot="block-panel-head"><h3>Theme</h3></header>
          <div data-slot="settings-appearance-mode">
            <us-theme-toggle [dark]="state().dark" (change)="controller.mode($event.dark)"></us-theme-toggle>
            <p>
              <b>{{ state().mode }}</b>
              <small>{{ state().modeText }}</small>
            </p>
          </div>
          <div data-slot="settings-appearance-preview" [attr.data-dark]="state().dark ? '' : undefined" [style.--accent]="state().accent">
            <header><i></i><b>Weekly report</b><span>Share</span></header>
            <div aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
            <p>Sign-ups are up 12% on last week.</p>
          </div>
        </article>
        <article data-slot="block-panel" data-panel="accent">
          <header data-slot="block-panel-head"><h3>Accent</h3></header>
          <us-blossom-picker [selected]="state().selected" (change)="controller.accent($event.hex)"></us-blossom-picker>
        </article>
      </div>
    </section>
  `,
})
export class SettingsAppearance {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly dark = input<boolean>()
  readonly selected = input<number>()
  readonly change = output<{ dark: boolean; accent: string }>()
  /** The class on <us-settings-appearance>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsAppearance({
    heading: undefined,
    subheading: undefined,
    dark: undefined,
    selected: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setDark(this.dark()))
    effect(() => this.controller.setSelected(this.selected()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-appearance"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-appearance', controller: this.controller, agent: {'actions':{'mode':'Use dark (true) or light (false).','accent':'Set the accent colour: pass a hex like #3b82f6.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
