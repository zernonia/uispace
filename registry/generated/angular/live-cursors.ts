// Generated from registry/live-cursors/live-cursors.spec.mjs: edit the spec, then run `pnpm generate`.
// Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.
// Content: children of <us-live-cursors>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLiveCursors, type Peer } from '@uispace/core/live-cursors'

@Component({
  selector: 'us-live-cursors',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="live-cursors" data-us [attr.class]="hostClass()">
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

  /** The class on <us-live-cursors>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="live-cursors"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'live-cursors', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
