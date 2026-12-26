// Generated from registry/sankey-chart/sankey-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Where an amount comes from and where it goes, as ribbons as wide as their share. Point at a stop and light travels along everything that runs through it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSankeyChart, type SankeyStop, type SankeyFlow } from '@uispace/core/sankey-chart'

@Component({
  selector: 'us-sankey-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="sankey-chart" role="group" data-us [attr.aria-label]="state().summary" [attr.data-shown]="state().shown ? '' : undefined" [attr.data-busy]="state().busy ? '' : undefined" [attr.class]="hostClass()" (pointerleave)="controller.highlight('')">
      <svg data-slot="sankey-chart-flows" viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true">
        @for (l of state().links; track l.id) {
          <g data-slot="sankey-chart-flow" [attr.data-lit]="l.lit ? '' : undefined" [attr.data-dim]="l.dim ? '' : undefined" (pointerenter)="controller.highlight(l.id)" [style.--c]="l.color" [style.--late]="l.late">
            <path [attr.d]="l.d" [attr.stroke-width]="l.w"></path>
            <path data-beam pathLength="100" [attr.d]="l.d" [attr.stroke-width]="l.w"></path>
          </g>
        }
      </svg>
      @for (s of state().stops; track s.id) {
        <button type="button" data-slot="sankey-chart-stop" [attr.aria-label]="s.aria" [attr.data-end]="s.end ? '' : undefined" [attr.data-lit]="s.lit ? '' : undefined" [attr.data-dim]="s.dim ? '' : undefined" (pointerenter)="controller.highlight(s.id)" (focus)="controller.highlight(s.id)" (blur)="controller.highlight('')" (click)="controller.pick(s.id)" [style.--c]="s.color" [style.--x]="s.x" [style.--y]="s.y" [style.--h]="s.h">
          <i aria-hidden="true"></i>
          <span>{{ s.label }}</span>
          <b>{{ s.value }}</b>
        </button>
      }
      @if (state().tip) {
        <div data-slot="sankey-chart-tip" aria-hidden="true" [style.--x]="state().tip?.x" [style.--y]="state().tip?.y" [style.--c]="state().tip?.color">
          <small>{{ state().tip?.title }}</small>
          <b>{{ state().tip?.value }}</b>
          <small>{{ state().tip?.share }}</small>
        </div>
      }
    </figure>
  `,
})
export class SankeyChart {
  readonly stops = input.required<SankeyStop[]>()
  readonly flows = input.required<SankeyFlow[]>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()
  readonly pick = output<{ stop: SankeyStop }>()
  /** The class on <us-sankey-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSankeyChart({
    stops: [] as SankeyStop[],
    flows: [] as SankeyFlow[],
    label: undefined,
    format: undefined,
    onPick: (event) => this.pick.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStops(this.stops()))
    effect(() => this.controller.setFlows(this.flows()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sankey-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sankey-chart', controller: this.controller, agent: {'actions':{'highlight':'Light a stop and what runs through it: pass its id, or \'\' to clear.','pick':'Choose a stop: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
