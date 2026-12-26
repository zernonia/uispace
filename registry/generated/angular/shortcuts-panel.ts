// Generated from registry/shortcuts-panel/shortcuts-panel.spec.mjs: edit the spec, then run `pnpm generate`.
// Keyboard shortcuts, searchable, with a macOS / Windows switch that rewrites the keys.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createShortcutsPanel, type ShortcutGroup } from '@uispace/core/blocks/shortcuts-panel'
import { Kbd } from './kbd'
import { ToggleGroup } from './toggle-group'
import { ShortcutList } from './shortcut-list'

@Component({
  selector: 'us-shortcuts-panel',
  imports: [Kbd, ToggleGroup, ShortcutList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="shortcuts-panel" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="shortcuts-panel-bar">
        <p>
          Open this anytime with 
          <us-kbd [keys]="state().hint"></us-kbd>
        </p>
        <us-toggle-group [items]="state().platforms" [value]="state().value" (valueChange)="controller.platform($event.value)"></us-toggle-group>
      </div>
      <us-shortcut-list placeholder="Search shortcuts" [groups]="state().groups"></us-shortcut-list>
      <p data-slot="block-note">{{ state().count }}</p>
    </section>
  `,
})
export class ShortcutsPanel {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly groups = input.required<ShortcutGroup[]>()
  readonly platform = input<'mac' | 'windows'>()
  readonly platformChange = output<{ platform: string }>()
  /** The class on <us-shortcuts-panel>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createShortcutsPanel({
    heading: undefined,
    subheading: undefined,
    groups: [] as ShortcutGroup[],
    platform: undefined,
    onPlatformChange: (event) => this.platformChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGroups(this.groups()))
    effect(() => this.controller.setPlatform(this.platform()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="shortcuts-panel"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'shortcuts-panel', controller: this.controller, agent: {'actions':{'platform':'Show the keys for a platform: pass [\'mac\'] or [\'windows\'].'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
