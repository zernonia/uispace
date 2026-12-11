// Generated from registry/budget-planner/budget-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A budget planner: two ratio sliders split income into spending and saving, and spending into needs and wants; the donut follows.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBudgetPlanner } from '@uiverse/core/blocks/budget-planner'
import { RatioSlider } from './ratio-slider'
import { DonutChart } from './donut-chart'

@Component({
  selector: 'uv-budget-planner',
  imports: [NgTemplateOutlet, RatioSlider, DonutChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="budget-planner" data-block [attr.data-visible]="state().visible ? '' : undefined">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="budget-planner-grid">
        <article data-slot="block-panel" data-panel="split">
          <header data-slot="block-panel-head">
            <h3>{{ state().income }}</h3>
            <span data-slot="block-note">a month</span>
          </header>
          <p data-slot="block-note">Spend or save</p>
          <uv-ratio-slider leftLabel="Spend" rightLabel="Save" [value]="state().spend" [step]="5" (change)="controller.spend($event.value)"></uv-ratio-slider>
          <p data-slot="block-note">Of what you spend</p>
          <uv-ratio-slider leftLabel="Needs" rightLabel="Wants" [value]="state().needsShare" [step]="5" (change)="controller.needs($event.value)"></uv-ratio-slider>
        </article>
        <article data-slot="block-panel" data-panel="result">
          <header data-slot="block-panel-head"><h3>Your month</h3></header>
          <uv-donut-chart label="Monthly" [data]="state().slices"></uv-donut-chart>
          <dl data-slot="block-figures">
            @for (f of state().figures; track f.id) {
              <div>
                <dt>{{ f.label }} · {{ f.share }}</dt>
                <dd>{{ f.value }}</dd>
              </div>
            }
          </dl>
          <p data-slot="block-note" aria-live="polite">{{ state().yearly }}</p>
        </article>
      </div>
    </section>
  `,
})
export class BudgetPlanner {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly income = input.required<number>()
  readonly save = input<number>()
  readonly needs = input<number>()
  readonly currency = input<string>()
  readonly change = output<{ needs: number; wants: number; savings: number }>()

  protected readonly controller = createBudgetPlanner({
    heading: undefined,
    subheading: undefined,
    income: undefined as unknown as number,
    save: undefined,
    needs: undefined,
    currency: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setIncome(this.income()))
    effect(() => this.controller.setSave(this.save()))
    effect(() => this.controller.setNeeds(this.needs()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="budget-planner"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
