<script setup lang="ts">
// Generated from registry/dashboard-activity/dashboard-activity.spec.mjs: edit the spec, then run `pnpm generate`.
// A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardActivity, type Activity } from '@uispace/core/blocks/dashboard-activity'

const props = defineProps<{ heading?: string; items: Activity[]; incoming?: Omit<Activity, 'id' | 'time'>[]; interval?: number }>()

const controller = createDashboardActivity({
  heading: props.heading,
  items: props.items,
  incoming: props.incoming,
  interval: props.interval,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.incoming, (value) => controller.setIncoming(value))
watch(() => props.interval, (value) => controller.setInterval(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-activity', controller: controller, agent: {'actions':{'toggle':'Pause the live feed, or start it again.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-activity" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :data-live="state.live ? '' : undefined">
    <div data-slot="dashboard-activity-card">
      <header data-slot="dashboard-activity-head">
        <h2>{{ state.heading }}</h2>
        <button type="button" data-slot="dashboard-activity-live" :aria-pressed="state.live ? 'true' : 'false'" @click="controller.toggle()"><i aria-hidden="true"></i>Live</button>
      </header>
      <dl data-slot="dashboard-activity-stats">
        <div v-for="s in state.stats" :key="s.id" :data-kind="s.id"><dt>{{ s.label }}</dt><dd>{{ s.n }}</dd></div>
      </dl>
      <ul data-slot="dashboard-activity-feed" aria-live="polite">
        <li v-for="a in state.items" :key="a.id" data-slot="dashboard-activity-item" :data-kind="a.kind" :data-fresh="a.fresh ? '' : undefined" :style="{ '--i': a.i }">
          <span data-slot="dashboard-activity-avatar" aria-hidden="true">
            <img v-if="a.avatar" data-slot="dashboard-activity-image" alt="" draggable="false" decoding="async" :src="a.avatar" />
            {{ a.initials }}
          </span>
          <p><b>{{ a.who }}</b> {{ a.action }} <b>{{ a.target }}</b></p>
          <small>{{ a.time }}</small>
        </li>
      </ul>
    </div>
  </section>
</template>
