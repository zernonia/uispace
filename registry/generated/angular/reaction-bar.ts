// Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
// Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createReactionBar, type Reaction } from '@uispace/core/reaction-bar'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/angular/popover'

@Component({
  selector: 'us-reaction-bar',
  imports: [Popover, PopoverContent, PopoverTrigger],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="reaction-bar" role="group" aria-label="Reactions" data-us [attr.class]="hostClass()">
      @for (r of state().pills; track r.emoji) {
        <button type="button" data-slot="reaction-bar-pill" [attr.aria-pressed]="r.on ? 'true' : 'false'" [attr.aria-label]="r.aria" [attr.data-bump]="r.bump ? '' : undefined" (click)="controller.toggle(r.emoji)">
          <span aria-hidden="true">{{ r.emoji }}</span>
          <b aria-hidden="true">{{ r.count }}</b>
        </button>
      }
      <span data-slot="reaction-bar-add">
        <ng-container uiPopover [open]="state().open" (openChange)="controller.picker($any($event))">
          <button uiPopoverTrigger data-part="reaction-bar-more" aria-label="Add a reaction">+</button>
          <div *uiPopoverContent="{ side: 'top', align: 'start' }" data-part="reaction-bar-picker" aria-label="Pick a reaction" data-us>
            @for (x of state().palette; track x.emoji) {
              <button type="button" [attr.aria-label]="x.label" (click)="controller.pick(x.emoji, x.label)" [style.--i]="x.i"><span aria-hidden="true">{{ x.emoji }}</span></button>
            }
          </div>
        </ng-container>
      </span>
    </div>
  `,
})
export class ReactionBar {
  readonly reactions = input.required<Reaction[]>()
  readonly palette = input<{ emoji: string; label: string }[]>()
  readonly react = output<{ emoji: string; on: boolean }>()
  /** The class on <us-reaction-bar>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
