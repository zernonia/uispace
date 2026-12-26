// Generated from registry/music-discover/music-discover.spec.mjs: edit the spec, then run `pnpm generate`.
// Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list you can pin.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createMusicDiscover, type SwipeDeckItem } from '@uispace/core/blocks/music-discover'
import { SwipeDeck } from './swipe-deck'
import { PinList } from './pin-list'

export interface MusicDiscoverProps {
  heading?: string
  subheading?: string
  albums: SwipeDeckItem[]
  onKeep?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function MusicDiscover(props: MusicDiscoverProps) {
  const controller = createMusicDiscover({
    heading: props.heading,
    subheading: props.subheading,
    albums: props.albums,
    onKeep: (event) => props.onKeep?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.albums, (value) => controller.setAlbums(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'music-discover', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="music-discover" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="music-discover-grid">
        <div data-slot="music-discover-deck">
          <SwipeDeck items={state().albums} onSwipe={($event) => controller.swipe($event.item, $event.dir)} />
          <p data-slot="block-note" aria-live="polite">{state().tally}</p>
        </div>
        <article data-slot="block-panel" data-panel="kept">
          <header data-slot="block-panel-head"><h3>Kept</h3></header>
          <Show when={state().empty} fallback={<PinList items={state().kept} />}>
            <p data-slot="block-note">Swipe right on something you like.</p>
          </Show>
        </article>
      </div>
    </section>
  )
}
