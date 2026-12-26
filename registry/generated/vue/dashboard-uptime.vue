<script setup lang="ts">
// Generated from registry/dashboard-uptime/dashboard-uptime.spec.mjs: edit the spec, then run `pnpm generate`.
// Uptime at a glance: the overall status and figures, bars per service and a response-time chart.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardUptime, type Service, type ChartDatum, type StatusKind } from '@uispace/core/blocks/dashboard-uptime'
import Status from './status.vue'
import UptimeBars from './uptime-bars.vue'
import LineChart from './line-chart.vue'

const props = defineProps<{ heading?: string; subheading?: string; services: Service[]; latency: ChartDatum[]; status?: StatusKind; label?: string }>()

const controller = createDashboardUptime({
  heading: props.heading,
  subheading: props.subheading,
  services: props.services,
  latency: props.latency,
  status: props.status,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.services, (value) => controller.setServices(value))
watch(() => props.latency, (value) => controller.setLatency(value))
watch(() => props.status, (value) => controller.setStatus(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-uptime', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-uptime" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dashboard-uptime-top">
      <Status :status="state.status" :label="state.label" />
      <dl data-slot="block-figures">
        <div v-for="f in state.figures" :key="f.id"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
      </dl>
    </div>
    <div data-slot="dashboard-uptime-grid">
      <UptimeBars :services="state.services" />
      <article data-slot="block-panel" data-panel="latency">
        <header data-slot="block-panel-head"><h3>Response time (ms)</h3></header>
        <LineChart :data="state.latency" />
      </article>
    </div>
  </section>
</template>
