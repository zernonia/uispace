// Generated from registry/music-discover/music-discover.spec.mjs: edit the spec, then run `pnpm generate`.
// Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list you can pin.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createMusicDiscover, type SwipeDeckItem } from '@uispace/core/blocks/music-discover'
import { SwipeDeck } from './swipe-deck'
import { PinList } from './pin-list'

@Component({
  selector: 'us-music-discover',
  imports: [SwipeDeck, PinList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="music-discover" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="music-discover-grid">
        <div data-slot="music-discover-deck">
          <us-swipe-deck [items]="state().albums" (swipe)="controller.swipe($event.item, $event.dir)"></us-swipe-deck>
          <p data-slot="block-note" aria-live="polite">{{ state().tally }}</p>
        </div>
        <article data-slot="block-panel" data-panel="kept">
          <header data-slot="block-panel-head"><h3>Kept</h3></header>
          @if (state().empty) {
            <p data-slot="block-note">Swipe right on something you like.</p>
          } @else {
            <us-pin-list [items]="state().kept"></us-pin-list>
          }
        </article>
      </div>
    </section>
  `,
})
export class MusicDiscover {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly albums = input.required<SwipeDeckItem[]>()
  readonly keep = output<{ id: string }>()
  /** The class on <us-music-discover>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMusicDiscover({
    heading: undefined,
    subheading: undefined,
    albums: [] as SwipeDeckItem[],
    onKeep: (event) => this.keep.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setAlbums(this.albums()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="music-discover"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'music-discover', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
