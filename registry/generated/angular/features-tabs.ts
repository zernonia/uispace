// Generated from registry/features-tabs/features-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Features as tabs with a preview beside them; it moves on by itself, a bar filling under the current tab, and pauses while you look.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesTabs, type FeatureTab } from '@uispace/core/blocks/features-tabs'

@Component({
  selector: 'us-features-tabs',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-tabs" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.data-paused]="state().paused ? '' : undefined" [attr.data-auto]="state().auto ? '' : undefined" [attr.class]="hostClass()" [style.--duration]="state().duration">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <div data-slot="features-tabs-layout">
        <div data-slot="features-tabs-list" role="tablist" aria-label="Features" aria-orientation="vertical">
          @for (t of state().items; track t.id) {
            <button type="button" role="tab" data-slot="features-tabs-tab" [attr.data-id]="t.id" [attr.aria-selected]="t.active ? 'true' : 'false'" [attr.tabindex]="t.active ? 0 : -1" (click)="controller.select(t.id)">
              <span data-slot="features-tabs-icon" aria-hidden="true">{{ t.icon }}</span>
              <span data-slot="features-tabs-copy"><strong>{{ t.title }}</strong><span>{{ t.text }}</span></span>
              <i data-slot="features-tabs-progress" aria-hidden="true"></i>
            </button>
          }
        </div>
        <div data-slot="features-tabs-stage">
          @for (t of state().items; track t.id) {
            <div role="tabpanel" data-slot="features-tabs-panel" tabindex="0" [attr.data-active]="t.active ? '' : undefined" [attr.aria-label]="t.title">
              @if (t.image) {
                <img data-slot="features-tabs-image" alt draggable="false" decoding="async" [attr.src]="t.image" />
              } @else {
                <div data-slot="features-tabs-art" aria-hidden="true"><span>{{ t.icon }}</span><i></i><i></i><i></i></div>
              }
              <h3>{{ t.title }}</h3>
              <ul>
                @for (p of t.points; track p.id) {
                  <li>{{ p.text }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class FeaturesTabs {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<FeatureTab[]>()
  readonly interval = input<number>()

  /** The class on <us-features-tabs>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesTabs({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as FeatureTab[],
    interval: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setInterval(this.interval()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-tabs"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-tabs', controller: this.controller, agent: {'actions':{'select':'Show one tab: pass its id. This stops the rotation.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
