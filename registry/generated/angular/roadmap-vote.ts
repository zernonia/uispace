// Generated from registry/roadmap-vote/roadmap-vote.spec.mjs: edit the spec, then run `pnpm generate`.
// A roadmap you rank: drag features into your order, see where each stands, and save your vote.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createRoadmapVote, type SortableItem, type Step } from '@uispace/core/blocks/roadmap-vote'
import { SortableList } from './sortable-list'
import { Steps } from './steps'

@Component({
  selector: 'us-roadmap-vote',
  imports: [SortableList, Steps],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="roadmap-vote" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="roadmap-vote-grid">
        <article data-slot="block-panel" data-panel="rank">
          <header data-slot="block-panel-head"><h3>Drag to rank</h3></header>
          <us-sortable-list [items]="state().items" (reorder)="controller.reorder($event.items)"></us-sortable-list>
          <div data-slot="block-actions">
            <small aria-live="polite">{{ state().top }}</small>
            <button type="button" data-slot="button" data-variant="solid" [disabled]="!state().changed || state().saved" (click)="controller.save()">{{ state().saveLabel }}</button>
          </div>
        </article>
        <article data-slot="block-panel" data-panel="stage">
          <header data-slot="block-panel-head"><h3>Where we are</h3></header>
          <us-steps [items]="state().stages" [current]="state().stage"></us-steps>
        </article>
      </div>
    </section>
  `,
})
export class RoadmapVote {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly items = input.required<SortableItem[]>()
  readonly stages = input.required<Step[]>()
  readonly stage = input<number>()
  readonly reorder = output<{ ids: string[] }>()
  /** The class on <us-roadmap-vote>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRoadmapVote({
    heading: undefined,
    subheading: undefined,
    items: [] as SortableItem[],
    stages: [] as Step[],
    stage: undefined,
    onReorder: (event) => this.reorder.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setStages(this.stages()))
    effect(() => this.controller.setStage(this.stage()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="roadmap-vote"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'roadmap-vote', controller: this.controller, agent: {'actions':{'save':'Save the vote in its current order.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
