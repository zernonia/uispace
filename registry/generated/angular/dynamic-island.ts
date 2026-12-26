// Generated from registry/dynamic-island/dynamic-island.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill at the top of the screen that grows to hold what is happening, a call, a timer or a song, and springs back when it is over.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDynamicIsland, type IslandActivity } from '@uispace/core/dynamic-island'

@Component({
  selector: 'us-dynamic-island',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dynamic-island" role="region" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <div data-slot="dynamic-island-shell" [attr.data-open]="state().open ? '' : undefined" [attr.data-kind]="state().kind">
        @for (f of state().faces; track f.id) {
          <div data-slot="dynamic-island-face" [attr.data-face]="state().open ? 'full' : state().has ? 'small' : 'rest'">
            @if (state().has) {
              <button type="button" data-slot="dynamic-island-toggle" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggle()">
                @if (state().image) {
                  <img alt decoding="async" [attr.src]="state().image" />
                } @else {
                  <i data-slot="dynamic-island-icon" aria-hidden="true"></i>
                }
                <span data-slot="dynamic-island-words">
                  <b>{{ state().title }}</b>
                  @if (state().text) {
                    <small>{{ state().text }}</small>
                  }
                </span>
                @if (state().value) {
                  <span data-slot="dynamic-island-value">{{ state().value }}</span>
                }
                @if (state().kind === 'music') {
                  <span data-slot="dynamic-island-beat" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                }
              </button>
            }
            @if (state().open) {
              <div data-slot="dynamic-island-more">
                @if (state().hasBar) {
                  <span data-slot="dynamic-island-bar" aria-hidden="true" [style.--part]="state().part"><i></i></span>
                }
                <div data-slot="dynamic-island-actions">
                  @for (a of state().actions; track a.id) {
                    <button type="button" [attr.data-tone]="a.tone" (click)="controller.act(a.id)">{{ a.label }}</button>
                  }
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class DynamicIsland {
  readonly activity = input<IslandActivity | null>()
  readonly expanded = input<boolean>()
  readonly label = input<string>()
  readonly expandedChange = output<{ expanded: boolean }>()
  readonly action = output<{ id: string; activity: string }>()
  /** The class on <us-dynamic-island>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDynamicIsland({
    activity: undefined,
    expanded: undefined,
    label: undefined,
    onExpandedChange: (event) => this.expandedChange.emit(event),
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setActivity(this.activity()))
    effect(() => this.controller.setExpanded(this.expanded()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dynamic-island"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dynamic-island', controller: this.controller, agent: {'actions':{'toggle':'Open it, or fold it back to a pill.','act':'Press one of its buttons: pass the button id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
