<script setup lang="ts">
// Generated from registry/org-chart/org-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Who reports to whom. Teams fold and unfold from the person who leads them; drag to look around, zoom, and walk it with the arrow keys.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOrgChart, type OrgPerson } from '@uispace/core/org-chart'

const props = defineProps<{ people: OrgPerson[]; picked?: string; label?: string }>()
const emit = defineEmits<{ pick: [event: { person: OrgPerson }] }>()

const controller = createOrgChart({
  people: props.people,
  picked: props.picked,
  label: props.label,
  onPick: (event) => emit('pick', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.people, (value) => controller.setPeople(value))
watch(() => props.picked, (value) => controller.setPicked(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'org-chart', controller: controller, agent: {'actions':{'find':'Unfold down to a person and bring them to the middle: pass their id.','fold':'Fold or unfold a person’s team: pass their id.','pick':'Pick a person: pass their id.','zoom':'Closer or further: pass 1 or -1.','fit':'Show the whole chart.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="org-chart" role="group" data-us="" ref="root" :aria-label="state.label">
    <div data-slot="org-chart-view" :data-grabbing="state.grabbing ? '' : undefined">
      <div data-slot="org-chart-sheet" :style="{ '--w': state.w, '--h': state.h }">
        <svg data-slot="org-chart-lines" aria-hidden="true">
          <path v-for="l in state.lines" :key="l.id" :d="l.d" :data-lit="l.lit ? '' : undefined"></path>
        </svg>
        <div v-for="c in state.cards" :key="c.id" data-slot="org-chart-card" :data-id="c.id" :data-picked="c.picked ? '' : undefined" :data-chain="c.chain ? '' : undefined" :style="{ '--c': c.color, '--x': c.x, '--y': c.y }">
          <button type="button" data-slot="org-chart-press" :aria-label="c.aria" :aria-pressed="c.picked ? 'true' : 'false'" @click="controller.pick(c.id)">
            <template v-if="c.image">
              <img alt="" draggable="false" decoding="async" :src="c.image" />
            </template>
            <template v-else>
              <i>{{ c.initials }}</i>
            </template>
            <span><b>{{ c.name }}</b><small>{{ c.role }}</small></span>
          </button>
          <button v-if="c.team" type="button" data-slot="org-chart-fold" :aria-label="c.foldLabel" :aria-expanded="c.open ? 'true' : 'false'" @click="controller.fold(c.id)">
            <span>{{ c.count }}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.500 3.500 3.500-3.500"></path></svg>
          </button>
        </div>
      </div>
    </div>
    <div data-slot="org-chart-tools" role="toolbar" aria-label="Zoom">
      <button type="button" data-slot="org-chart-tool" aria-label="Further away" @click="controller.zoom(-1)">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
      </button>
      <span data-slot="org-chart-percent" aria-live="polite">{{ state.percent }}</span>
      <button type="button" data-slot="org-chart-tool" aria-label="Closer" @click="controller.zoom(1)">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
      </button>
      <button type="button" data-slot="org-chart-tool" aria-label="Show everyone" @click="controller.fit()">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2.500 6V3.500a1 1 0 0 1 1-1H6"></path>
          <path d="M10 2.500h2.500a1 1 0 0 1 1 1V6"></path>
          <path d="M13.500 10v2.500a1 1 0 0 1-1 1H10"></path>
          <path d="M6 13.500H3.500a1 1 0 0 1-1-1V10"></path>
        </svg>
      </button>
    </div>
  </section>
</template>
