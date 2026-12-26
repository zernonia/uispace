<script setup lang="ts">
// Generated from registry/usage-meter/usage-meter.spec.mjs: edit the spec, then run `pnpm generate`.
// Plan usage: a meter per limit that fills as it scrolls in, turning amber near the limit and red past it, with what is left and when it resets.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createUsageMeter, type Usage } from '@uispace/core/usage-meter'

const props = defineProps<{ items: Usage[]; plan?: string; resets?: string }>()
const emit = defineEmits<{ upgrade: [event: Record<string, never>] }>()

const controller = createUsageMeter({
  items: props.items,
  plan: props.plan,
  resets: props.resets,
  onUpgrade: (event) => emit('upgrade', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.plan, (value) => controller.setPlan(value))
watch(() => props.resets, (value) => controller.setResets(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'usage-meter', controller: controller, agent: {'actions':{'upgrade':'Follow the Upgrade button.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="usage-meter" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="usage-meter-head">
      <div>
        <h3>{{ state.plan }}</h3>
        <small v-if="state.resets">{{ state.resets }}</small>
      </div>
      <button v-if="state.warn" type="button" data-slot="button" data-variant="solid" data-size="sm" @click="controller.upgrade()">Upgrade</button>
    </header>
    <ul>
      <li v-for="u in state.items" :key="u.id" data-slot="usage-meter-item" :data-level="u.level" :style="{ '--pct': u.pct, '--i': u.i }">
        <div data-slot="usage-meter-row"><b>{{ u.label }}</b><span>{{ u.text }}</span></div>
        <div data-slot="usage-meter-track" role="meter" aria-valuemin="0" :aria-valuemax="u.limit" :aria-valuenow="u.used" :aria-label="u.label"><span data-slot="usage-meter-fill"></span></div>
        <small>{{ u.left }}</small>
      </li>
    </ul>
  </section>
</template>
