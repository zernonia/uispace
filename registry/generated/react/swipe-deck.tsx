'use client'
// Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
// A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSwipeDeck, type SwipeDeckItem, type SwipeDeckSwipe } from '@uispace/core/swipe-deck'

export interface SwipeDeckProps {
  items: SwipeDeckItem[]
  onSwipe?: (event: SwipeDeckSwipe) => void
  onUndo?: (event: SwipeDeckSwipe) => void
  renderCard?: (item: SwipeDeckItem) => ReactNode
  empty?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function SwipeDeck(props: SwipeDeckProps) {
  const [controller] = useState(() => createSwipeDeck({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const stack = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSwipe: props.onSwipe, onUndo: props.onUndo })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(stack.current!, Symbol.for('uispace'), { name: 'swipe-deck', controller: controller, agent: {'actions':{'fling':'Swipe the top card away: pass 1 for right, -1 for left.','undo':'Bring the last card back.'}} })
    controller.mount(stack.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="swipe-deck" data-us="" className={props.className}>
      <div data-slot="swipe-deck-stack" ref={stack}>
        {state.cards.map((item) => (
          <article key={item.id} data-slot="swipe-deck-card" data-card="" data-id={item.id} style={{ '--swipe-deck-card-color': item.color } as CSSProperties}>
            {item.image ? (
              <img data-slot="swipe-deck-card-image" alt="" draggable="false" decoding="async" src={item.image} />
            ) : null}
            {props.renderCard ? props.renderCard(item) : (
              <>
                <h3 data-slot="swipe-deck-card-title">{item.title}</h3>
                <p data-slot="swipe-deck-card-subtitle">{item.subtitle}</p>
              </>
            )}
          </article>
        ))}
        {state.cards.length === 0 ? (
          <p data-slot="swipe-deck-empty">
            {props.empty ?? (
              'That’s every card.'
            )}
          </p>
        ) : null}
      </div>
      <div data-slot="swipe-deck-actions">
        <button type="button" data-slot="button" disabled={state.cards.length === 0} onClick={() => controller.fling(-1)}>Nope</button>
        <button type="button" data-slot="button" data-variant="ghost" disabled={!state.canUndo} onClick={() => controller.undo()}>Undo</button>
        <button type="button" data-slot="button" data-variant="solid" disabled={state.cards.length === 0} onClick={() => controller.fling(1)}>Like</button>
      </div>
    </div>
  )
}
