// Generated from registry/audio-player/audio-player.spec.mjs: edit the spec, then run `pnpm generate`.
// Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAudioPlayer } from '@uispace/core/audio-player'

@Component({
  selector: 'us-audio-player',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="audio-player" data-us [attr.data-playing]="state().playing ? '' : undefined" [attr.class]="hostClass()">
      <button type="button" data-slot="audio-player-toggle" [attr.aria-label]="state().playing ? 'Pause' : 'Play'" (click)="controller.toggle()">
        <span data-slot="audio-player-icon" aria-hidden="true"></span>
      </button>
      <div data-slot="audio-player-body">
        <div data-slot="audio-player-wave" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" [attr.aria-label]="state().label" [attr.aria-valuenow]="state().valueNow" [attr.aria-valuetext]="state().valueText" [style.--n]="state().bars.length">
          @for (bar of state().bars; track bar.id) {
            <i data-slot="audio-player-bar" [style.--h]="bar.h + '%'" [style.--i]="bar.id"></i>
          }
        </div>
        <div data-slot="audio-player-time">
          <span>{{ state().time }}</span>
          <span>{{ state().duration }}</span>
        </div>
      </div>
    </div>
  `,
})
export class AudioPlayer {
  readonly src = input.required<string>()
  readonly track = input<string>()
  readonly playChange = output<{ playing: boolean }>()
  /** The class on <us-audio-player>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAudioPlayer({
    src: undefined as unknown as string,
    track: undefined,
    onPlayChange: (event) => this.playChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setTrack(this.track()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="audio-player"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'audio-player', controller: this.controller, agent: {'actions':{'toggle':'Play or pause.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
