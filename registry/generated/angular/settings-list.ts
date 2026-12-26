// Generated from registry/settings-list/settings-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsList, type SettingsGroup } from '@uispace/core/settings-list'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-settings-list',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="settings-list" data-us [attr.class]="hostClass()">
      @for (g of state().groups; track g.id) {
        <section data-slot="settings-list-group">
          <h4>{{ g.label }}</h4>
          @for (s of g.items; track s.id) {
            <div data-slot="settings-list-row" [style.--i]="s.i">
              <span data-slot="settings-list-text">
                <b>
                  {{ s.label }}
                  @if (s.saved) {
                    <em data-slot="settings-list-saved" role="status">Saved</em>
                  }
                </b>
                <small>{{ s.text }}</small>
              </span>
              @if (s.isSwitch) {
                <button type="button" role="switch" data-slot="settings-list-switch" [attr.aria-checked]="s.on ? 'true' : 'false'" [attr.aria-label]="s.label" (click)="controller.flip(s.id)"><i></i></button>
              }
              @if (s.isChoice) {
                <div uiSegmentedControl [value]="s.pick" data-part="settings-list-choice" [attr.aria-label]="s.label" (valueChange)="controller.choose(s.id, $any($event))">
                  <span uiSegmentedControlIndicator></span>
                  @for (o of s.options; track o.id) {
                    <button uiSegmentedControlItem [value]="o.id">{{ o.label }}</button>
                  }
                </div>
              }
            </div>
          }
        </section>
      }
    </div>
  `,
})
export class SettingsList {
  readonly groups = input.required<SettingsGroup[]>()
  readonly change = output<{ id: string; value: boolean | string }>()
  /** The class on <us-settings-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsList({
    groups: [] as SettingsGroup[],
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGroups(this.groups()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-list', controller: this.controller, agent: {'actions':{'flip':'Switch a setting on or off: pass its id.','choose':'Set a choice: pass the setting id and the value.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
