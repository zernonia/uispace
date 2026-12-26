// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.
// Content: children of <us-tour-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createTour, type TourStep } from '@uispace/core/tour'

@Component({
  selector: 'us-tour-root',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tour" data-us [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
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
  /** The class on <us-tour-root>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
