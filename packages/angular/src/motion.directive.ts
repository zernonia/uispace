// Angular adapter: a standalone [uiMotion] directive. Exit uses Angular's native
// (animate.leave), which keeps the node until animationComplete() is called. No behaviour.
import { Directive, ElementRef, effect, inject, input, type AnimationCallbackEvent, type OnDestroy } from '@angular/core'
import { createMotion, type MotionController, type MotionProps } from '@uiverse/core/motion'

@Directive({
  selector: '[uiMotion]',
  host: { '(animate.leave)': 'leave($event)' },
})
export class MotionDirective implements OnDestroy {
  readonly uiMotion = input<MotionProps>({})
  private readonly el: HTMLElement = inject(ElementRef).nativeElement
  private controller?: MotionController

  constructor() {
    effect(() => {
      const props = this.uiMotion()
      if (this.controller) this.controller.update(props)
      else this.controller = createMotion(this.el, props)
    })
  }

  leave(event: AnimationCallbackEvent) {
    ;(this.controller ? this.controller.exit() : Promise.resolve()).then(() => event.animationComplete())
  }

  ngOnDestroy() {
    this.controller?.destroy()
  }
}
