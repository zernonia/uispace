<script setup lang="ts">
// Generated from registry/uptime-bars/uptime-bars.spec.mjs: edit the spec, then run `pnpm generate`.
// A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createUptimeBars, type Service } from '@uispace/core/uptime-bars'

const props = defineProps<{ services: Service[]; label?: string }>()

const controller = createUptimeBars({
  services: props.services,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.services, (value) => controller.setServices(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'uptime-bars', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="uptime-bars" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :data-warm="state.warm ? '' : undefined">
    <header data-slot="uptime-bars-head" :data-ok="state.ok ? '' : undefined"><span aria-hidden="true"></span><b>{{ state.all }}</b></header>
    <div v-for="s in state.services" :key="s.id" data-slot="uptime-bars-service">
      <p data-slot="uptime-bars-name">
        <b>{{ s.name }}</b>
        <span :data-state="s.state">{{ s.stateText }}</span>
      </p>
      <ol data-slot="uptime-bars-days" :aria-label="s.name + ', ' + s.uptime">
        <li v-for="d in s.days" :key="d.id" data-slot="uptime-bars-day" tabindex="0" :data-day="d.d" :aria-label="d.tip" @pointerenter="controller.hover(d.key)" @focus="controller.hover(d.key)" @pointerleave="controller.leave()" @blur="controller.leave()" :style="{ '--i': d.i }">
          <span v-if="d.on" data-slot="uptime-bars-tip" role="tooltip">{{ d.tip }}</span>
        </li>
      </ol>
      <p data-slot="uptime-bars-foot">
        <small>{{ s.span }}</small>
        <small>{{ s.uptime }}</small>
        <small>Today</small>
      </p>
    </div>
  </section>
</template>
