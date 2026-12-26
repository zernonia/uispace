// Generated from registry/animated-beam/animated-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// Sources, a hub and targets joined by curved paths that pulses of light run along, for “how it connects” diagrams.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAnimatedBeam, type BeamNode } from '@uispace/core/animated-beam'

@Component({
  selector: 'us-animated-beam',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="animated-beam" data-us [attr.class]="hostClass()">
      <svg data-slot="animated-beam-paths" aria-hidden="true" [attr.viewBox]="'0 0 ' + state().width + ' ' + state().height">
        @for (p of state().paths; track p.id) {
          <g>
            <path data-slot="animated-beam-path" [attr.d]="p.d"></path>
            <path data-slot="animated-beam-pulse" pathLength="100" [attr.d]="p.d" [style.--delay]="p.delay"></path>
          </g>
        }
      </svg>
      <ul data-slot="animated-beam-column" data-side="from">
        @for (n of state().from; track n.id) {
          <li data-slot="animated-beam-node" data-side="from" [attr.data-id]="n.id">
            <span data-slot="animated-beam-icon" aria-hidden="true">{{ n.icon ?? n.label[0] }}</span>
            <span>{{ n.label }}</span>
          </li>
        }
      </ul>
      <div data-slot="animated-beam-hub">{{ state().hub }}</div>
      <ul data-slot="animated-beam-column" data-side="to">
        @for (n of state().to; track n.id) {
          <li data-slot="animated-beam-node" data-side="to" [attr.data-id]="n.id">
            <span data-slot="animated-beam-icon" aria-hidden="true">{{ n.icon ?? n.label[0] }}</span>
            <span>{{ n.label }}</span>
          </li>
        }
      </ul>
    </div>
  `,
})
export class AnimatedBeam {
  readonly from = input.required<BeamNode[]>()
  readonly to = input.required<BeamNode[]>()
  readonly hub = input<string>()

  /** The class on <us-animated-beam>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAnimatedBeam({
    from: [] as BeamNode[],
    to: [] as BeamNode[],
    hub: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setFrom(this.from()))
    effect(() => this.controller.setTo(this.to()))
    effect(() => this.controller.setHub(this.hub()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="animated-beam"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'animated-beam', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
