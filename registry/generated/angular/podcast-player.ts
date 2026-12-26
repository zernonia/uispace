// Generated from registry/podcast-player/podcast-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast player: the episode playing with its art and player, and the episodes to pick from.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPodcastPlayer, type PlayerEpisode } from '@uispace/core/blocks/podcast-player'
import { AudioPlayer } from './audio-player'

@Component({
  selector: 'us-podcast-player',
  imports: [AudioPlayer],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="podcast-player" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="podcast-player-grid" [attr.data-playing]="state().playing ? '' : undefined">
        <div data-slot="podcast-player-now">
          <div data-slot="podcast-player-art" aria-hidden="true">
            @if (state().image) {
              <img alt decoding="async" [attr.src]="state().image" />
            }
            <i></i>
            <i></i>
            <i></i>
          </div>
          <p>
            <small>{{ state().show }} · {{ state().number }}</small>
            <b>{{ state().title }}</b>
          </p>
          <us-audio-player [src]="state().src" [track]="state().track" (playChange)="controller.playing($event.playing)"></us-audio-player>
        </div>
        <ol data-slot="podcast-player-list">
          @for (e of state().list; track e.id) {
            <li>
              <button type="button" [attr.aria-current]="e.on ? 'true' : undefined" (click)="controller.pick(e.id)">
                <span aria-hidden="true">{{ e.number }}</span>
                <span data-slot="sr-only">{{ e.label }}</span>
                <span aria-hidden="true"><b>{{ e.title }}</b><small>{{ e.meta }}</small></span>
              </button>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class PodcastPlayer {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly show = input.required<string>()
  readonly src = input.required<string>()
  readonly episodes = input.required<PlayerEpisode[]>()
  readonly current = input<string>()
  readonly pick = output<{ id: string }>()
  /** The class on <us-podcast-player>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPodcastPlayer({
    heading: undefined,
    subheading: undefined,
    show: undefined as unknown as string,
    src: undefined as unknown as string,
    episodes: [] as PlayerEpisode[],
    current: undefined,
    onPick: (event) => this.pick.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setShow(this.show()))
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setEpisodes(this.episodes()))
    effect(() => this.controller.setCurrent(this.current()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="podcast-player"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'podcast-player', controller: this.controller, agent: {'actions':{'pick':'Play another episode: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
