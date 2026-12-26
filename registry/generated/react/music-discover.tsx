'use client'
// Generated from registry/music-discover/music-discover.spec.mjs: edit the spec, then run `pnpm generate`.
// Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list you can pin.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createMusicDiscover, type SwipeDeckItem } from '@uispace/core/blocks/music-discover'
import { SwipeDeck } from './swipe-deck'
import { PinList } from './pin-list'

export interface MusicDiscoverProps {
  heading?: string
  subheading?: string
  albums: SwipeDeckItem[]
  onKeep?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function MusicDiscover(props: MusicDiscoverProps) {
  const [controller] = useState(() => createMusicDiscover({ heading: props.heading, subheading: props.subheading, albums: props.albums }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onKeep: props.onKeep })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setAlbums(props.albums), [controller, props.albums])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'music-discover', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="music-discover" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="music-discover-grid">
        <div data-slot="music-discover-deck">
          <SwipeDeck items={state.albums} onSwipe={($event) => controller.swipe($event.item, $event.dir)} />
          <p data-slot="block-note" aria-live="polite">{state.tally}</p>
        </div>
        <article data-slot="block-panel" data-panel="kept">
          <header data-slot="block-panel-head"><h3>Kept</h3></header>
          {state.empty ? (
            <p data-slot="block-note">Swipe right on something you like.</p>
          ) : (
            <PinList items={state.kept} />
          )}
        </article>
      </div>
    </section>
  )
}
