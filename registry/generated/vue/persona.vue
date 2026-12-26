<script setup lang="ts">
// Generated from registry/persona/persona.spec.mjs: edit the spec, then run `pnpm generate`.
// Turns any name into an avatar of its own that looks at your pointer, reacts to hover and press, and shows what a person or an agent is doing. 13 styles.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPersona, type PersonaStyle, type PersonaStatus, type PersonaTraits, type PersonaFrame, type PersonaFinish, type PersonaMotion } from '@uispace/core/persona'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ name: string; variant?: string | PersonaStyle; status?: PersonaStatus; level?: number; size?: number; traits?: PersonaTraits; brand?: string; colors?: string[]; frame?: PersonaFrame; finish?: PersonaFinish; ring?: number; popOut?: boolean; transparent?: boolean; move?: string; motion?: PersonaMotion; gaze?: number; hover?: number; bounce?: number; speed?: number; decorative?: boolean }>(), { popOut: undefined, transparent: undefined, decorative: undefined })
const emit = defineEmits<{ moveEnd: [event: { move: string }] }>()

const controller = createPersona({
  name: props.name,
  variant: props.variant,
  status: props.status,
  level: props.level,
  size: props.size,
  traits: props.traits,
  brand: props.brand,
  colors: props.colors,
  frame: props.frame,
  finish: props.finish,
  ring: props.ring,
  popOut: props.popOut,
  transparent: props.transparent,
  move: props.move,
  motion: props.motion,
  gaze: props.gaze,
  hover: props.hover,
  bounce: props.bounce,
  speed: props.speed,
  decorative: props.decorative,
  onMoveEnd: (event) => emit('moveEnd', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.name, (value) => controller.setName(value))
watch(() => props.variant, (value) => controller.setVariant(value))
watch(() => props.status, (value) => controller.setStatus(value))
watch(() => props.level, (value) => controller.setLevel(value))
watch(() => props.size, (value) => controller.setSize(value))
watch(() => props.traits, (value) => controller.setTraits(value))
watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.frame, (value) => controller.setFrame(value))
watch(() => props.finish, (value) => controller.setFinish(value))
watch(() => props.ring, (value) => controller.setRing(value))
watch(() => props.popOut, (value) => controller.setPopOut(value))
watch(() => props.transparent, (value) => controller.setTransparent(value))
watch(() => props.move, (value) => controller.setMove(value))
watch(() => props.motion, (value) => controller.setMotion(value))
watch(() => props.gaze, (value) => controller.setGaze(value))
watch(() => props.hover, (value) => controller.setHover(value))
watch(() => props.bounce, (value) => controller.setBounce(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
watch(() => props.decorative, (value) => controller.setDecorative(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'persona', controller: controller, agent: {'actions':{'play':'Play a move: wink, nod, shake, hop, flip, twirl, squish, melt, burst, heart, star or dash (clay only)'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="persona" data-us="" ref="root" :data-status="state.status" :style="{ '--persona-size': state.size }">
    <img data-slot="persona-picture" draggable="false" :src="state.src" :alt="state.alt" />
  </span>
</template>
