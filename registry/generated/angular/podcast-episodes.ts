// Generated from registry/podcast-episodes/podcast-episodes.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPodcastEpisodes, type Episode } from '@uispace/core/blocks/podcast-episodes'

@Component({
  selector: 'us-podcast-episodes',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="podcast-episodes" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="podcast-episodes-head">
        <p data-slot="block-eyebrow">{{ state().show }}</p>
        <h2>{{ state().heading }}</h2>
      </header>
      @for (e of state().lead; track e.id) {
        <article data-slot="podcast-episodes-lead" [attr.data-playing]="e.on ? '' : undefined" [style.--hue]="e.hue">
          <div data-slot="podcast-episodes-cover">
            @if (e.image) {
              <img data-slot="podcast-episodes-image" alt draggable="false" decoding="async" [attr.src]="e.image" />
            }
            <b>{{ e.number }}</b>
            <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          </div>
          <div data-slot="podcast-episodes-body">
            <small>{{ e.no }} · {{ e.date }}</small>
            <h3>{{ e.title }}</h3>
            <p>{{ e.text }}</p>
            <div data-slot="podcast-episodes-bar">
              <button type="button" data-slot="podcast-episodes-play" [attr.aria-pressed]="e.on ? 'true' : 'false'" [attr.aria-label]="e.label" (click)="controller.toggle(e.id)"><i aria-hidden="true"></i></button>
              <span data-slot="podcast-episodes-progress" [style.--pct]="e.pct"></span>
              <small>{{ e.time }}</small>
            </div>
          </div>
        </article>
      }
      <ol data-slot="podcast-episodes-list">
        @for (e of state().rest; track e.id) {
          <li [attr.data-playing]="e.on ? '' : undefined" [style.--hue]="e.hue" [style.--i]="e.i">
            <div data-slot="podcast-episodes-thumb">
              @if (e.image) {
                <img data-slot="podcast-episodes-image" alt draggable="false" decoding="async" [attr.src]="e.image" />
              }
              <b>{{ e.number }}</b>
              <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            </div>
            <div data-slot="podcast-episodes-row">
              <b>{{ e.title }}</b>
              <small>{{ e.date }} · {{ e.time }}</small>
              <span data-slot="podcast-episodes-progress" [style.--pct]="e.pct"></span>
            </div>
            <button type="button" data-slot="podcast-episodes-play" [attr.aria-pressed]="e.on ? 'true' : 'false'" [attr.aria-label]="e.label" (click)="controller.toggle(e.id)"><i aria-hidden="true"></i></button>
          </li>
        }
      </ol>
    </section>
  `,
})
export class PodcastEpisodes {
  readonly show = input.required<string>()
  readonly heading = input<string>()
  readonly episodes = input.required<Episode[]>()
  readonly play = output<{ id: string; playing: boolean }>()
  /** The class on <us-podcast-episodes>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPodcastEpisodes({
    show: undefined as unknown as string,
    heading: undefined,
    episodes: [] as Episode[],
    onPlay: (event) => this.play.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setShow(this.show()))
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setEpisodes(this.episodes()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="podcast-episodes"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'podcast-episodes', controller: this.controller, agent: {'actions':{'toggle':'Play or pause an episode: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
