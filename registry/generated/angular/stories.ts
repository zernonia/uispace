// Generated from registry/stories/stories.spec.mjs: edit the spec, then run `pnpm generate`.
// Pictures that move on by themselves, with a bar for each: tap a side to step, hold to stop the clock, swipe down to put them away.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createStories, type Story } from '@uispace/core/stories'

@Component({
  selector: 'us-stories',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="stories" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Stories" data-us [attr.data-paused]="state().paused ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="stories-stage">
        @for (x of state().items; track x.id) {
          <figure data-slot="stories-item" [attr.data-on]="x.on ? '' : undefined" [attr.aria-hidden]="x.on ? undefined : 'true'">
            @if (x.near) {
              <img draggable="false" decoding="async" [attr.src]="x.image" [attr.alt]="x.alt" />
            }
          </figure>
        }
        <div data-slot="stories-bars" aria-hidden="true">
          @for (b of state().items; track b.id) {
            <span [attr.data-state]="b.on ? 'on' : b.seen ? 'seen' : 'next'"><i></i></span>
          }
        </div>
        <header data-slot="stories-head">
          @if (state().avatar) {
            <img alt width="32" height="32" decoding="async" [attr.src]="state().avatar" />
          }
          <span>
            <b>{{ state().author }}</b>
            <small>{{ state().time }}</small>
          </span>
          <button type="button" data-slot="stories-pause" [attr.aria-label]="state().paused ? 'Play' : 'Pause'" (click)="controller.pause()"></button>
          <button type="button" data-slot="stories-close" aria-label="Close" (click)="controller.close()"></button>
        </header>
        <div data-slot="stories-words" aria-live="polite">
          <span data-slot="sr-only">{{ state().label }}</span>
          @if (state().title) {
            <b>{{ state().title }}</b>
          }
          @if (state().text) {
            <p>{{ state().text }}</p>
          }
        </div>
      </div>
    </section>
  `,
})
export class Stories {
  readonly items = input.required<Story[]>()
  readonly index = input<number>()
  readonly seconds = input<number>()
  readonly author = input<string>()
  readonly avatar = input<string>()
  readonly time = input<string>()
  readonly change = output<{ index: number; item: Story }>()
  readonly close = output<{ swiped: boolean }>()
  readonly end = output<object>()
  /** The class on <us-stories>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStories({
    items: [] as Story[],
    index: undefined,
    seconds: undefined,
    author: undefined,
    avatar: undefined,
    time: undefined,
    onChange: (event) => this.change.emit(event),
    onClose: (event) => this.close.emit(event),
    onEnd: (event) => this.end.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setIndex(this.index()))
    effect(() => this.controller.setSeconds(this.seconds()))
    effect(() => this.controller.setAuthor(this.author()))
    effect(() => this.controller.setAvatar(this.avatar()))
    effect(() => this.controller.setTime(this.time()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="stories"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'stories', controller: this.controller, agent: {'actions':{'go':'Show a story: pass its index.','pause':'Pause, or play on.','close':'Put the stories away.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
