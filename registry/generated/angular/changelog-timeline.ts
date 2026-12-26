// Generated from registry/changelog-timeline/changelog-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Releases on a timeline whose line fills as you scroll down it, lighting each release as it passes; older ones load in below.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createChangelogTimeline, type Release } from '@uispace/core/blocks/changelog-timeline'

@Component({
  selector: 'us-changelog-timeline',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="changelog-timeline" data-block data-us [attr.class]="hostClass()" [style.--progress]="state().progress">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <ol data-slot="changelog-timeline-list">
        @for (e of state().entries; track e.id) {
          <li data-slot="changelog-timeline-entry" [attr.data-id]="e.id" [attr.data-passed]="e.passed ? '' : undefined">
            <div data-slot="changelog-timeline-when"><time [attr.datetime]="e.date">{{ e.when }}</time></div>
            <span data-slot="changelog-timeline-dot" aria-hidden="true"></span>
            <div data-slot="changelog-timeline-body">
              <p data-slot="changelog-timeline-tags">
                <span data-slot="changelog-timeline-version">{{ e.version }}</span>
                <span data-slot="changelog-timeline-tag" [attr.data-tag]="e.tag">{{ e.tag }}</span>
              </p>
              <h3>{{ e.title }}</h3>
              <ul>
                @for (c of e.changes; track c.id) {
                  <li>{{ c.text }}</li>
                }
              </ul>
            </div>
          </li>
        }
      </ol>
      @if (state().more) {
        <div data-slot="changelog-timeline-more">
          <button type="button" data-slot="button" data-variant="outline" (click)="controller.more()">{{ state().rest }}</button>
        </div>
      }
    </section>
  `,
})
export class ChangelogTimeline {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<Release[]>()
  readonly limit = input<number>()

  /** The class on <us-changelog-timeline>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createChangelogTimeline({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Release[],
    limit: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setLimit(this.limit()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="changelog-timeline"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'changelog-timeline', controller: this.controller, agent: {'actions':{'more':'Load older releases.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
