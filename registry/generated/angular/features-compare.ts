// Generated from registry/features-compare/features-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// You against the usual way: a two-column comparison whose ticks and crosses land row by row, with a switch for only the rows that differ.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesCompare, type CompareRow } from '@uispace/core/blocks/features-compare'

@Component({
  selector: 'us-features-compare',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-compare" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head">
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
      </header>
      <div data-slot="features-compare-card">
        <div data-slot="features-compare-bar">
          <label data-slot="features-compare-switch">
            <button type="button" role="switch" aria-label="Only differences" [attr.aria-checked]="state().diff ? 'true' : 'false'" (click)="controller.toggle()"><i></i></button>
            Only differences
          </label>
        </div>
        <div data-slot="features-compare-head">
          <span>Feature</span>
          <b data-slot="features-compare-us">{{ state().us }}</b>
          <b>{{ state().them }}</b>
        </div>
        <ul>
          @for (r of state().rows; track r.id) {
            <li data-slot="features-compare-row" [style.--i]="r.i">
              <span>{{ r.label }}</span>
              <span data-slot="features-compare-mark" role="img" [attr.data-yes]="r.us.yes ? '' : undefined" [attr.data-no]="r.us.no ? '' : undefined" [attr.aria-label]="r.us.label">{{ r.us.text }}</span>
              <span data-slot="features-compare-mark" role="img" [attr.data-yes]="r.them.yes ? '' : undefined" [attr.data-no]="r.them.no ? '' : undefined" [attr.aria-label]="r.them.label">{{ r.them.text }}</span>
            </li>
          }
        </ul>
        @if (state().hidden) {
          <p data-slot="features-compare-note">{{ state().hidden }} rows are the same for both.</p>
        }
      </div>
    </section>
  `,
})
export class FeaturesCompare {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly us = input<string>()
  readonly them = input<string>()
  readonly rows = input.required<CompareRow[]>()

  /** The class on <us-features-compare>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesCompare({
    heading: undefined as unknown as string,
    subheading: undefined,
    us: undefined,
    them: undefined,
    rows: [] as CompareRow[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setUs(this.us()))
    effect(() => this.controller.setThem(this.them()))
    effect(() => this.controller.setRows(this.rows()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-compare"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-compare', controller: this.controller, agent: {'actions':{'toggle':'Show only the rows that differ, or every row again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
