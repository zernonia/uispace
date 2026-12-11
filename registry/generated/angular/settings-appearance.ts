// Generated from registry/settings-appearance/settings-appearance.spec.mjs: edit the spec, then run `pnpm generate`.
// Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSettingsAppearance } from '@uiverse/core/blocks/settings-appearance'
import { ThemeToggle } from './theme-toggle'
import { BlossomPicker } from './blossom-picker'

@Component({
  selector: 'uv-settings-appearance',
  imports: [NgTemplateOutlet, ThemeToggle, BlossomPicker],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-appearance" data-block [attr.data-visible]="state().visible ? '' : undefined">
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
            <uv-theme-toggle [dark]="state().dark" (change)="controller.mode($event.dark)"></uv-theme-toggle>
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
          <uv-blossom-picker [selected]="state().selected" (change)="controller.accent($event.hex)"></uv-blossom-picker>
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="settings-appearance"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
