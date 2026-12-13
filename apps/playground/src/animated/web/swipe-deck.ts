import { defineSwipeDeck, type SwipeDeckElement } from '@registry/web/swipe-deck'
import type { SwipeDeckSwipe } from '@uispace/core/swipe-deck'
import { log } from '../../components/web/log'
import { trips, describe } from '../items'

export function mount(root: HTMLElement) {
  defineSwipeDeck()
  const deck = document.createElement('us-swipe-deck') as SwipeDeckElement
  deck.items = trips
  deck.innerHTML = '<span slot="empty">All caught up. Undo brings one back.</span>'
  deck.addEventListener('swipe', (e) => log(root, describe((e as CustomEvent<SwipeDeckSwipe>).detail)))
  deck.addEventListener('undo', (e) => log(root, `Brought back ${(e as CustomEvent<SwipeDeckSwipe>).detail.item.title}`))
  root.append(deck)
}
