// Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createVideoPlayer } from '@uispace/core/video-player'

@Component({
  selector: 'us-video-player',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="video-player" data-us [attr.data-playing]="state().playing ? '' : undefined" [attr.data-started]="state().started ? '' : undefined" [attr.class]="hostClass()">
      @if (state().hasSrc) {
        <video data-slot="video-player-video" preload="metadata" [attr.src]="state().src" [attr.poster]="state().poster">
          @if (state().captions) {
            <track kind="captions" label="Captions" [attr.src]="state().captions" [attr.srclang]="state().captionsLang" [attr.default]="true" />
          }
        </video>
      } @else {
        <div data-slot="video-player-stand-in" aria-hidden="true"><i></i><i></i><i></i></div>
      }
      @if (state().caption) {
        <figcaption data-slot="video-player-caption">{{ state().caption }}</figcaption>
      }
      <button type="button" data-slot="video-player-big" [attr.aria-label]="state().label" (click)="controller.toggle()"></button>
      <div data-slot="video-player-controls">
        <button type="button" data-slot="video-player-play" [attr.aria-label]="state().label" (click)="controller.toggle()"></button>
        <div data-slot="video-player-scrubber" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" [attr.aria-valuemax]="state().max" [attr.aria-valuenow]="state().value" [attr.aria-valuetext]="state().valueText" [style.--progress]="state().progress"><span data-slot="video-player-thumb"></span></div>
        <span data-slot="video-player-time">{{ state().now }} / {{ state().total }}</span>
        <button type="button" data-slot="video-player-mute" [attr.aria-label]="state().muteLabel" [attr.aria-pressed]="state().muted ? 'true' : 'false'" (click)="controller.mute()"></button>
        <button type="button" data-slot="video-player-full" aria-label="Full screen" (click)="controller.fullscreen()"></button>
      </div>
    </figure>
  `,
})
export class VideoPlayer {
  readonly src = input<string>()
  readonly poster = input<string>()
  readonly caption = input<string>()
  readonly captions = input<string>()
  readonly captionsLang = input<string>()
  readonly duration = input<number>()
  readonly playChange = output<{ playing: boolean }>()
  /** The class on <us-video-player>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createVideoPlayer({
    src: undefined,
    poster: undefined,
    caption: undefined,
    captions: undefined,
    captionsLang: undefined,
    duration: undefined,
    onPlayChange: (event) => this.playChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setPoster(this.poster()))
    effect(() => this.controller.setCaption(this.caption()))
    effect(() => this.controller.setCaptions(this.captions()))
    effect(() => this.controller.setCaptionsLang(this.captionsLang()))
    effect(() => this.controller.setDuration(this.duration()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="video-player"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'video-player', controller: this.controller, agent: {'actions':{'toggle':'Play or pause.','mute':'Mute, or unmute.','fullscreen':'Go full screen, or leave it.','seek':'Jump to a time: pass seconds from the start.','skip':'Skip forward or back: pass seconds, negative to go back.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
