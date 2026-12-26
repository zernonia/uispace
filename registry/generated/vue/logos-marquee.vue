<script setup lang="ts">
// Generated from registry/logos-marquee/logos-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLogosMarquee, type Logo } from '@uispace/core/blocks/logos-marquee'

const props = defineProps<{ heading?: string; logos: Logo[]; duration?: number }>()

const controller = createLogosMarquee({
  heading: props.heading,
  logos: props.logos,
  duration: props.duration,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.logos, (value) => controller.setLogos(value))
watch(() => props.duration, (value) => controller.setDuration(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'logos-marquee', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="logos-marquee" data-block="" data-us="" ref="root" :style="{ '--duration': state.duration }">
    <p v-if="state.heading" data-slot="logos-marquee-heading">{{ state.heading }}</p>
    <div data-slot="logos-marquee-viewport">
      <ul data-slot="logos-marquee-track">
        <li v-for="c in state.cells" :key="c.id" data-slot="logos-marquee-logo" :aria-hidden="c.copy ? 'true' : undefined">
          <template v-if="c.src">
            <img data-slot="logo-image" draggable="false" decoding="async" :src="c.src" :alt="c.name" />
          </template>
          <template v-else>
            <span data-slot="logo-mark">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" :d="c.mark"></path></svg>
              {{ c.name }}
            </span>
          </template>
        </li>
      </ul>
    </div>
  </section>
</template>
