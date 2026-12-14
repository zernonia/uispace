// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.
// Content: children of <us-tour-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTour, type TourStep } from '@uispace/core/tour'

@Component({
  selector: 'us-tour-root',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tour" [attr.data-open]="state().open ? '' : undefined">
      <div data-slot="tour-stage">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class TourRoot {
  readonly steps = input.required<TourStep[]>()
  readonly finish = output<{ completed: boolean }>()

  /** Shared with the parts inside. */
  readonly controller = createTour({
    steps: [] as TourStep[],
    onFinish: (event) => this.finish.emit(event),
  })
  readonly state = signal(this.controller.getState())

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
