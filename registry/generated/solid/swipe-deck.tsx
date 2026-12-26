// Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
// A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSwipeDeck, type SwipeDeckItem, type SwipeDeckSwipe } from '@uispace/core/swipe-deck'

export interface SwipeDeckProps {
  items: SwipeDeckItem[]
  onSwipe?: (event: SwipeDeckSwipe) => void
  onUndo?: (event: SwipeDeckSwipe) => void
  renderCard?: (item: SwipeDeckItem) => JSX.Element
  empty?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function SwipeDeck(props: SwipeDeckProps) {
  const controller = createSwipeDeck({
    items: props.items,
    onSwipe: (event) => props.onSwipe?.(event),
    onUndo: (event) => props.onUndo?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let stack!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(stack, Symbol.for('uispace'), { name: 'swipe-deck', controller: controller, agent: {'actions':{'fling':'Swipe the top card away: pass 1 for right, -1 for left.','undo':'Bring the last card back.'}} })
    controller.mount(stack)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="swipe-deck" data-us="" class={props.class}>
      <div data-slot="swipe-deck-stack" ref={stack}>
        <For each={state().cards} keyed={(item: any) => item.id}>
          {(item$: () => any) => (
            <article data-slot="swipe-deck-card" data-card="" data-id={item$().id} style={{ '--swipe-deck-card-color': item$().color }}>
              <Show when={item$().image}>
                <img data-slot="swipe-deck-card-image" alt="" draggable="false" decoding="async" src={item$().image} />
              </Show>
              {props.renderCard ? props.renderCard(item$()) : (
                <>
                  <h3 data-slot="swipe-deck-card-title">{item$().title}</h3>
                  <p data-slot="swipe-deck-card-subtitle">{item$().subtitle}</p>
                </>
              )}
            </article>
          )}
        </For>
        <Show when={state().cards.length === 0}>
          <p data-slot="swipe-deck-empty">
            {props.empty ?? (
              'That’s every card.'
            )}
          </p>
        </Show>
      </div>
      <div data-slot="swipe-deck-actions">
        <button type="button" data-slot="button" disabled={state().cards.length === 0} onClick={() => controller.fling(-1)}>Nope</button>
        <button type="button" data-slot="button" data-variant="ghost" disabled={!state().canUndo} onClick={() => controller.undo()}>Undo</button>
        <button type="button" data-slot="button" data-variant="solid" disabled={state().cards.length === 0} onClick={() => controller.fling(1)}>Like</button>
      </div>
    </div>
  )
}
