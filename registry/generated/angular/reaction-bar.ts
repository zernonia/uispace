// Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
// Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createReactionBar, type Reaction } from '@uispace/core/reaction-bar'

@Component({
  selector: 'us-reaction-bar',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="reaction-bar" role="group" aria-label="Reactions">
      @for (r of state().pills; track r.emoji) {
        <button type="button" data-slot="reaction-bar-pill" [attr.aria-pressed]="r.on ? 'true' : 'false'" [attr.aria-label]="r.aria" [attr.data-bump]="r.bump ? '' : undefined" (click)="controller.toggle(r.emoji)">
          <span aria-hidden="true">{{ r.emoji }}</span>
          <b aria-hidden="true">{{ r.count }}</b>
        </button>
      }
      <span data-slot="reaction-bar-add">
        <button type="button" data-slot="reaction-bar-more" aria-label="Add a reaction" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.picker()">+</button>
        @if (state().open) {
          <span data-slot="reaction-bar-picker" role="group" aria-label="Pick a reaction">
            @for (x of state().palette; track x.emoji) {
              <button type="button" [attr.aria-label]="x.label" (click)="controller.pick(x.emoji, x.label)" [style.--i]="x.i">{{ x.emoji }}</button>
            }
          </span>
        }
      </span>
    </div>
  `,
})
export class ReactionBar {
  readonly reactions = input.required<Reaction[]>()
  readonly palette = input<{ emoji: string; label: string }[]>()
  readonly react = output<{ emoji: string; on: boolean }>()

  protected readonly controller = createReactionBar({
    reactions: [] as Reaction[],
    palette: undefined,
    onReact: (event) => this.react.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setReactions(this.reactions()))
    effect(() => this.controller.setPalette(this.palette()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="reaction-bar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'reaction-bar', controller: this.controller, agent: {'actions':{'toggle':'Add your reaction, or take it back: pass the emoji.','pick':'Add a new reaction: pass the emoji and its name.','picker':'Open the emoji picker, or close it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
