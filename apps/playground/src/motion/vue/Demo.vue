<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { Motion, Presence } from '@uispace/vue'
import { createLayoutGroup, type LayoutGroup } from '@uispace/core/layout'
import { cards, notesFactory, basics, noteMotion } from '../../shared/data'
const { make: makeNote, initial: initialNotes } = notesFactory()

const rotated = ref(false)
const replay = ref(0)
const notes = ref(initialNotes())
const selected = ref<string | null>(null)
const root = ref<HTMLElement>()
let group: LayoutGroup

onMounted(() => { group = createLayoutGroup(root.value!, nextTick) })
onBeforeUnmount(() => group?.destroy())

const add = () => notes.value.unshift(makeNote())
const drop = (id: number) => { notes.value = notes.value.filter((n) => n.id !== id) }
const open = (id: string) => group.run(() => { selected.value = id })
const close = () => group.run(() => { selected.value = null })
const card = (id: string | null) => cards.find((c) => c.id === id)!
</script>

<template>
  <div class="col">
    <section class="panel">
      <h3>Gestures and springs</h3>
      <div class="stage">
        <Motion :key="replay" class="blob" v-bind="basics(rotated)" />
      </div>
      <div class="row">
        <button @click="rotated = !rotated">Rotate</button>
        <button @click="replay++">Replay</button>
      </div>
    </section>

    <section class="panel">
      <h3>Exit animations</h3>
      <Presence tag="ul" class="notes">
        <Motion v-for="n in notes" :key="n.id" as="li" class="note" v-bind="noteMotion">
          <span>{{ n.text }}</span>
          <button class="x" aria-label="Dismiss" @click="drop(n.id)">×</button>
        </Motion>
      </Presence>
      <div class="row"><button @click="add">Add notification</button></div>
    </section>

    <section ref="root" class="panel shared">
      <h3>Shared layout</h3>
      <div class="cards">
        <div v-for="c in cards" :key="c.id" class="slot">
          <button v-if="selected !== c.id" class="card" :data-layout-id="c.id" :style="{ background: c.color }" @click="open(c.id)">
            {{ c.title }}
          </button>
        </div>
      </div>
      <div v-if="selected" class="sheet" :data-layout-id="selected" :style="{ background: card(selected).color }">
        <strong>{{ card(selected).title }}</strong>
        <small>{{ card(selected).tag }}</small>
        <p>{{ card(selected).body }}</p>
        <button class="close" @click="close">Close</button>
      </div>
    </section>
  </div>
</template>
