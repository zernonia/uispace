<script setup lang="ts">
// Generated from registry/cta-countdown/cta-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCtaCountdown } from '@uispace/core/blocks/cta-countdown'

const props = defineProps<{ title: string; subtitle?: string; until: number | string; button?: string; live?: string }>()
const emit = defineEmits<{ action: [event: { live: boolean }] }>()

const controller = createCtaCountdown({
  title: props.title,
  subtitle: props.subtitle,
  until: props.until,
  button: props.button,
  live: props.live,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.until, (value) => controller.setUntil(value))
watch(() => props.button, (value) => controller.setButton(value))
watch(() => props.live, (value) => controller.setLive(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'cta-countdown', controller: controller, agent: {'actions':{'act':'Follow the button.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="cta-countdown" data-block="" data-us="" ref="root" :data-done="state.done ? '' : undefined">
    <div data-slot="cta-countdown-panel">
      <h2>{{ state.title }}</h2>
      <p>{{ state.subtitle }}</p>
      <template v-if="!state.done">
        <div data-slot="cta-countdown-clock">
          <p data-slot="sr-only">{{ 'Starts in ' + state.spoken }}</p>
          <div v-for="u in state.units" :key="u.id" data-slot="cta-countdown-unit" aria-hidden="true">
            <span data-slot="cta-countdown-digits">
              <span v-for="d in u.digits" :key="d.id" data-slot="cta-countdown-digit">{{ d.d }}</span>
            </span>
            <span data-slot="cta-countdown-label">{{ u.label }}</span>
          </div>
        </div>
      </template>
      <template v-else>
        <p data-slot="cta-countdown-live" role="status">{{ state.live }}</p>
      </template>
      <button type="button" data-slot="button" data-variant="solid" @click="controller.act()">{{ state.button }}</button>
    </div>
  </section>
</template>
