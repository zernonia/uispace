// Generated from registry/live-cursors/live-cursors.spec.mjs: edit the spec, then run `pnpm generate`.
// Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.
// Content: children of <uv-live-cursors>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createLiveCursors, type Peer } from '@uiverse/core/live-cursors'

@Component({
  selector: 'uv-live-cursors',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="live-cursors">
      <div data-slot="live-cursors-area" [attr.data-me]="state().me ? '' : undefined">
        <ng-content>

        </ng-content>
        @for (p of state().peers; track p.id) {
          <span data-slot="live-cursors-peer" aria-hidden="true" [style.--hue]="p.hue"><i></i><b>{{ p.name }}</b></span>
        }
        <span data-slot="live-cursors-you" aria-hidden="true"><b>{{ state().you }}</b></span>
      </div>
    </div>
  `,
})
export class LiveCursors {
  readonly peers = input.required<Peer[]>()
  readonly you = input<string>()

  protected readonly controller = createLiveCursors({
    peers: [] as Peer[],
    you: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPeers(this.peers()))
    effect(() => this.controller.setYou(this.you()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="live-cursors"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
