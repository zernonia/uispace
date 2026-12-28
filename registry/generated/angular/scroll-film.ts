// Generated from registry/scroll-film/scroll-film.spec.mjs: edit the spec, then run `pnpm generate`.
// A product film played by scrolling: it turns, comes apart and goes back together frame by frame, with a line of text for each part.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createScrollFilm, type FilmCaption, type FilmDraw } from '@uispace/core/scroll-film'

@Component({
  selector: 'us-scroll-film',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="scroll-film" data-us [attr.class]="hostClass()" [style.--screens]="state().tall">
      <div data-slot="scroll-film-stage">
        <canvas data-slot="scroll-film-canvas" role="img" [attr.aria-label]="state().label"></canvas>
        <div data-slot="scroll-film-captions">
          @for (c of state().captions; track c.id) {
            <div data-slot="scroll-film-caption" [attr.data-on]="c.on ? '' : undefined">
              <b>{{ c.title }}</b>
              @if (c.text) {
                <p>{{ c.text }}</p>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ScrollFilm {
  readonly frames = input<string[]>()
  readonly draw = input<FilmDraw>()
  readonly captions = input<FilmCaption[]>()
  readonly screens = input<number>()
  readonly label = input<string>()
  readonly progress = output<{ progress: number }>()
  /** The class on <us-scroll-film>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createScrollFilm({
    frames: undefined,
    draw: undefined,
    captions: undefined,
    screens: undefined,
    label: undefined,
    onProgress: (event) => this.progress.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setFrames(this.frames()))
    effect(() => this.controller.setDraw(this.draw()))
    effect(() => this.controller.setCaptions(this.captions()))
    effect(() => this.controller.setScreens(this.screens()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="scroll-film"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'scroll-film', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
