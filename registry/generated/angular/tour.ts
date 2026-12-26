// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A guided walk through an interface: a spotlight glides from target to target with a card explaining each.
// Content: children of <us-tour>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createTour, type TourStep } from '@uispace/core/tour'

@Component({
  selector: 'us-tour',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tour" data-us [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="tour-stage">
        <ng-content>

        </ng-content>
        @if (state().open) {
          <div data-slot="tour-layer">
            <div data-slot="tour-spotlight" aria-hidden="true"></div>
            <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" [attr.aria-label]="state().step?.title ?? 'Tour'">
              <div data-slot="tour-count">{{ state().number }} of {{ state().count }}</div>
              <div data-slot="tour-title">{{ state().step?.title ?? '' }}</div>
              <p data-slot="tour-body">{{ state().step?.body ?? '' }}</p>
              <div data-slot="tour-actions">
                <button type="button" data-slot="tour-skip" (click)="controller.close()">Skip</button>
                @if (!state().first) {
                  <button type="button" data-slot="tour-back" (click)="controller.back()">Back</button>
                }
                <button type="button" data-slot="tour-next" (click)="controller.next()">{{ state().last ? 'Done' : 'Next' }}</button>
              </div>
            </div>
          </div>
        } @else {
          <button type="button" data-slot="tour-start" (click)="controller.start()">Take the tour</button>
        }
      </div>
    </div>
  `,
})
export class Tour {
  readonly steps = input.required<TourStep[]>()
  readonly finish = output<{ completed: boolean }>()
  /** The class on <us-tour>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTour({
    steps: [] as TourStep[],
    onFinish: (event) => this.finish.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSteps(this.steps()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="tour"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'tour', controller: this.controller, agent: {'actions':{'start':'Start the tour.','next':'Go to the next stop.','back':'Go back a stop.','finish':'Finish the tour.','close':'Close the tour where it is.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
