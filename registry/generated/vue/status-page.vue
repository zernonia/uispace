<script setup lang="ts">
// Generated from registry/status-page/status-page.spec.mjs: edit the spec, then run `pnpm generate`.
// A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStatusPage, type StatusComponent, type Incident } from '@uispace/core/blocks/status-page'

const props = defineProps<{ brand: string; components: StatusComponent[]; incidents?: Incident[] }>()
const emit = defineEmits<{ subscribe: [event: Record<string, never>] }>()

const controller = createStatusPage({
  brand: props.brand,
  components: props.components,
  incidents: props.incidents,
  onSubscribe: (event) => emit('subscribe', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.components, (value) => controller.setComponents(value))
watch(() => props.incidents, (value) => controller.setIncidents(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'status-page', controller: controller, agent: {'actions':{'toggle':'Unfold or fold an incident’s earlier updates: pass its id.','follow':'Subscribe to status updates.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="status-page" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="status-page-head">
      <b>{{ state.brand }} status</b>
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" :disabled="state.subscribed" @click="controller.follow()">
        <template v-if="state.subscribed">
          <span>✓ Subscribed</span>
        </template>
        <template v-else>
          <span>Subscribe to updates</span>
        </template>
      </button>
    </header>
    <p data-slot="status-page-banner" role="status" :data-state="state.state"><i aria-hidden="true"></i>{{ state.headline }}</p>
    <ul data-slot="status-page-components">
      <li v-for="c in state.components" :key="c.id" :style="{ '--i': c.i }">
        <p>
          <b>{{ c.name }}</b>
          <span data-slot="status-page-state" :data-state="c.state">{{ c.word }}</span>
        </p>
        <ol data-slot="status-page-days" aria-hidden="true">
          <li v-for="d in c.days" :key="d.id" :data-day="d.d" :style="{ '--j': d.j }"></li>
        </ol>
        <small><span>90 days ago</span>{{ c.uptime }}<span>Today</span></small>
      </li>
    </ul>
    <div data-slot="status-page-incidents">
      <h3>Past incidents</h3>
      <p v-if="state.quiet" data-slot="status-page-quiet">No incidents in the last 90 days.</p>
      <article v-for="x in state.incidents" :key="x.id" data-slot="status-page-incident" :style="{ '--i': x.i }">
        <p data-slot="status-page-when">{{ x.date }}</p>
        <h4>{{ x.title }}</h4>
        <p>
          <span data-slot="status-page-step" :data-step="x.latestState">{{ x.latest }}</span>

          {{ x.summary }}
        </p>
        <button v-if="x.more" type="button" data-slot="status-page-more" :aria-expanded="x.open ? 'true' : 'false'" @click="controller.toggle(x.id)">{{ x.more }}</button>
        <ol v-if="x.open" data-slot="status-page-updates">
          <li v-for="u in x.earlier" :key="u.id" :style="{ '--j': u.j }">
            <span data-slot="status-page-step" :data-step="u.state">{{ u.word }}</span>
            <small>{{ u.time }}</small>
            <p>{{ u.text }}</p>
          </li>
        </ol>
      </article>
    </div>
  </section>
</template>
