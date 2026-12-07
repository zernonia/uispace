<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { bindSwipeDeck, type DeckController } from '@uiverse/core/gestures'
import { bindSheet, type SheetController } from '@uiverse/core/gestures'
import { bindDragDismiss } from '@uiverse/core/gestures'
import { createLayoutGroup, type LayoutGroup } from '@uiverse/core/layout'
import { deckCards, sheetRows, photos, snapLabels, SNAPS } from '../data'

const cards = ref([...deckCards])
const history = ref<typeof deckCards>([])
const selected = ref<string | null>(null)
const snap = ref(0)
const deckEl = ref<HTMLElement>(), sheetEl = ref<HTMLElement>(), backdropEl = ref<HTMLElement>(), behindEl = ref<HTMLElement>(), lbEl = ref<HTMLElement>()
let deck: DeckController, sheet: SheetController, group: LayoutGroup, unbindPhoto: (() => void) | undefined

onMounted(() => {
  deck = bindSwipeDeck(deckEl.value!, { onSwipe: (id) => {
    const i = cards.value.findIndex((c) => c.id === id)
    history.value.push(cards.value[i]); cards.value.splice(i, 1)
  } })
  sheet = bindSheet(sheetEl.value!, { snaps: SNAPS, backdrop: backdropEl.value, behind: behindEl.value, onSnap: (i) => (snap.value = i) })
  group = createLayoutGroup(lbEl.value!, nextTick)
})
onBeforeUnmount(() => { deck.destroy(); sheet.destroy(); group.destroy(); unbindPhoto?.() })

const undo = () => { const c = history.value.pop(); if (c) cards.value.unshift(c) }
const photo = () => photos.find((p) => p.id === selected.value)!
const open = async (id: string) => {
  await group.run(() => (selected.value = id))
  unbindPhoto = bindDragDismiss(lbEl.value!.querySelector('.lb-photo')!, { backdrop: lbEl.value!.querySelector('.lb-backdrop'), onDismiss: close })
}
const close = () => { unbindPhoto?.(); unbindPhoto = undefined; group.run(() => (selected.value = null)) }
</script>

<template>
  <div class="demos">
    <section class="panel">
      <h3>Swipe deck</h3>
      <div ref="deckEl" class="deck">
        <article v-for="c in cards" :key="c.id" class="dcard" data-card :data-id="c.id" :style="{ background: c.color }">
          <span class="stamp like">Like</span><span class="stamp nope">Nope</span>
          <strong>{{ c.title }}</strong><small>{{ c.sub }}</small>
        </article>
        <p v-if="!cards.length" class="empty">That’s every trip.</p>
      </div>
      <div class="row">
        <button @click="deck.fling(-1)">Nope</button>
        <button :disabled="!history.length" @click="undo">Undo</button>
        <button @click="deck.fling(1)">Like</button>
      </div>
    </section>

    <section class="panel">
      <h3>Bottom sheet</h3>
      <div class="phone">
        <div ref="behindEl" class="behind"><b>Trips</b><i v-for="n in 5" :key="n"></i></div>
        <div ref="backdropEl" class="sheet-backdrop"></div>
        <div ref="sheetEl" class="sheet">
          <div class="grip"></div>
          <strong>Kyoto, 6 nights</strong><small>Drag, flick or pull past the ends</small>
          <ul data-sheet-scroll class="sheet-list"><li v-for="r in sheetRows" :key="r">{{ r }}</li></ul>
        </div>
      </div>
      <div class="row">
        <button v-for="(l, i) in snapLabels" :key="l" :aria-pressed="snap === i" @click="sheet.snapTo(i)">{{ l }}</button>
      </div>
    </section>

    <section ref="lbEl" class="panel lb">
      <h3>Lightbox</h3>
      <div class="grid">
        <div v-for="p in photos" :key="p.id" class="tile-slot">
          <button v-if="selected !== p.id" class="tile" :data-layout-id="p.id" :style="{ background: p.color }" :aria-label="p.title" @click="open(p.id)"></button>
        </div>
      </div>
      <template v-if="selected">
        <div class="lb-backdrop" @click="close"></div>
        <div class="lb-photo" :data-layout-id="selected" :style="{ background: photo().color }"><span>{{ photo().title }}</span></div>
      </template>
    </section>
  </div>
</template>
