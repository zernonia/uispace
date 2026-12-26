<script setup lang="ts">
// Generated from registry/dynamic-island/dynamic-island.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill at the top of the screen that grows to hold what is happening, a call, a timer or a song, and springs back when it is over.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDynamicIsland, type IslandActivity } from '@uispace/core/dynamic-island'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ activity?: IslandActivity | null; expanded?: boolean; label?: string }>(), { expanded: undefined })
const emit = defineEmits<{ expandedChange: [event: { expanded: boolean }]; action: [event: { id: string; activity: string }] }>()

const controller = createDynamicIsland({
  activity: props.activity,
  expanded: props.expanded,
  label: props.label,
  onExpandedChange: (event) => emit('expandedChange', event),
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.activity, (value) => controller.setActivity(value))
watch(() => props.expanded, (value) => controller.setExpanded(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dynamic-island', controller: controller, agent: {'actions':{'toggle':'Open it, or fold it back to a pill.','act':'Press one of its buttons: pass the button id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="dynamic-island" role="region" data-us="" ref="root" :aria-label="state.label">
    <div data-slot="dynamic-island-shell" :data-open="state.open ? '' : undefined" :data-kind="state.kind">
      <div v-for="f in state.faces" :key="f.id" data-slot="dynamic-island-face" :data-face="state.open ? 'full' : state.has ? 'small' : 'rest'">
        <button v-if="state.has" type="button" data-slot="dynamic-island-toggle" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.toggle()">
          <template v-if="state.image">
            <img alt="" decoding="async" :src="state.image" />
          </template>
          <template v-else>
            <i data-slot="dynamic-island-icon" aria-hidden="true"></i>
          </template>
          <span data-slot="dynamic-island-words">
            <b>{{ state.title }}</b>
            <small v-if="state.text">{{ state.text }}</small>
          </span>
          <span v-if="state.value" data-slot="dynamic-island-value">{{ state.value }}</span>
          <span v-if="state.kind === 'music'" data-slot="dynamic-island-beat" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </button>
        <div v-if="state.open" data-slot="dynamic-island-more">
          <span v-if="state.hasBar" data-slot="dynamic-island-bar" aria-hidden="true" :style="{ '--part': state.part }"><i></i></span>
          <div data-slot="dynamic-island-actions">
            <button v-for="a in state.actions" :key="a.id" type="button" :data-tone="a.tone" @click="controller.act(a.id)">{{ a.label }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
