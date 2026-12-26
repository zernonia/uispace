<script setup lang="ts">
// Generated from registry/hero-game/hero-game.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a game in it: tap numbers until they make ten, fill the ten-frame and earn a star.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroGame } from '@uispace/core/blocks/hero-game'

const props = defineProps<{ heading: string; subheading?: string; primary?: string; secondary?: string; note?: string; goal?: number; rounds: number[][]; cheers?: string[]; prompt?: string; over?: string }>()
const emit = defineEmits<{ action: [event: { action: 'primary' | 'secondary' }]; win: [event: { round: number; numbers: number[] }] }>()

const controller = createHeroGame({
  heading: props.heading,
  subheading: props.subheading,
  primary: props.primary,
  secondary: props.secondary,
  note: props.note,
  goal: props.goal,
  rounds: props.rounds,
  cheers: props.cheers,
  prompt: props.prompt,
  over: props.over,
  onAction: (event) => emit('action', event),
  onWin: (event) => emit('win', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.goal, (value) => controller.setGoal(value))
watch(() => props.rounds, (value) => controller.setRounds(value))
watch(() => props.cheers, (value) => controller.setCheers(value))
watch(() => props.prompt, (value) => controller.setPrompt(value))
watch(() => props.over, (value) => controller.setOver(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-game', controller: controller, agent: {'actions':{'tap':'Put a number in or take it out: pass its position, from 0.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-game" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-game-layout">
      <div data-slot="hero-game-copy">
        <h1>{{ state.heading }}</h1>
        <p v-if="state.subheading" data-slot="hero-game-subheading">{{ state.subheading }}</p>
        <div data-slot="hero-game-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act('primary')">{{ state.primary }}</button>
          <button v-if="state.secondary" type="button" data-slot="button" data-variant="ghost" data-size="lg" @click="controller.act('secondary')">{{ state.secondary }}</button>
        </div>
        <p v-if="state.note" data-slot="hero-game-note">{{ state.note }}</p>
      </div>
      <div data-slot="hero-game-board" :data-won="state.won ? '' : undefined">
        <header>
          <h2>{{ state.prompt }}</h2>
          <p data-slot="hero-game-stars"><i aria-hidden="true">★</i>{{ state.starsLabel }}</p>
        </header>
        <div data-slot="hero-game-frame" aria-hidden="true">
          <span v-for="c in state.cells" :key="c.id" :data-c="c.c" :data-on="c.on ? '' : undefined"></span>
        </div>
        <div data-slot="hero-game-numbers" role="group" :aria-label="state.prompt">
          <button v-for="n in state.numbers" :key="n.id" type="button" :data-c="n.c" :aria-pressed="n.on ? 'true' : 'false'" @click="controller.tap(n.i)" :style="{ '--i': n.i }">{{ n.n }}</button>
        </div>
        <p data-slot="hero-game-message" role="status">{{ state.message }}</p>
      </div>
    </div>
  </section>
</template>
