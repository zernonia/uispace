// Generated from registry/reasoning/reasoning.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createReasoning } from '@uispace/core/reasoning'

@Component({
  selector: 'us-reasoning',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="reasoning" data-us [attr.data-open]="state().open ? '' : undefined" [attr.data-streaming]="state().streaming ? '' : undefined" [attr.class]="hostClass()">
      <button type="button" data-slot="reasoning-trigger" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggle()">
        <span data-slot="reasoning-icon" aria-hidden="true"></span>
        <span data-slot="reasoning-label">{{ state().label }}</span>
        <span data-slot="reasoning-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="reasoning-panel">
        <div data-slot="reasoning-content"><p>{{ state().text }}</p></div>
      </div>
    </div>
  `,
})
export class Reasoning {
  readonly text = input.required<string>()
  readonly streaming = input<boolean>()
  readonly duration = input<number>()

  /** The class on <us-reasoning>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createReasoning({
    text: undefined as unknown as string,
    streaming: undefined,
    duration: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setStreaming(this.streaming()))
    effect(() => this.controller.setDuration(this.duration()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="reasoning"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'reasoning', controller: this.controller, agent: {'actions':{'toggle':'Unfold the thinking, or fold it away.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
