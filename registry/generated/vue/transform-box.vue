<script setup lang="ts">
// Generated from registry/transform-box/transform-box.spec.mjs: edit the spec, then run `pnpm generate`.
// Select, move, resize and rotate items on a board, after react-moveable: eight resize handles and a rotate handle, snapping guides to the other items and the board, and a live size and angle badge.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTransformBox, type BoardItem } from '@uispace/core/transform-box'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ items: BoardItem[]; disableSnap?: boolean }>(), { disableSnap: undefined })
const emit = defineEmits<{ change: [event: { items: BoardItem[] }]; select: [event: { id: string | null }] }>()

const controller = createTransformBox({
  items: props.items,
  disableSnap: props.disableSnap,
  onChange: (event) => emit('change', event),
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.disableSnap, (value) => controller.setDisableSnap(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'transform-box', controller: controller, agent: {'actions':{'select':'Select an item: pass its id, or null for none.','remove':'Delete the selected item.','duplicate':'Copy the selected item and select the copy.','bringToFront':'Bring the selected item in front of the others.'},'confirm':{'remove':'Delete the selected item.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="transform-box" data-us="" ref="root" :data-mode="state.mode || undefined">
    <div data-slot="transform-box-board" tabindex="-1" role="group" aria-roledescription="design board" :aria-label="state.summary">
      <div v-for="i in state.items" :key="i.id" data-slot="transform-box-item" tabindex="0" role="button" :data-id="i.id" :data-kind="i.kind" :aria-pressed="i.selected ? 'true' : 'false'" :aria-label="i.aria" :style="{ '--x': i.x, '--y': i.y, '--w': i.w, '--h': i.h, '--rotate': i.rotate, '--c': i.color, '--z': i.z }">
        <img v-if="i.kind === 'image'" alt="" decoding="async" draggable="false" :src="i.src" />
        <span v-if="i.kind !== 'image' && i.label" data-slot="transform-box-label">{{ i.label }}</span>
      </div>
      <i v-for="g in state.guides" :key="g.id" data-slot="transform-box-guide" aria-hidden="true" :data-axis="g.axis" :style="{ '--at': g.pos, '--from': g.start, '--size': g.size }"></i>
      <div v-if="state.selection" data-slot="transform-box-frame" aria-hidden="true" :style="{ '--x': state.selection?.x ?? '0px', '--y': state.selection?.y ?? '0px', '--w': state.selection?.w ?? '0px', '--h': state.selection?.h ?? '0px', '--rotate': state.selection?.rotate ?? '0deg', '--counter': state.selection?.counter ?? '0deg' }">
        <span data-slot="transform-box-rotate"></span>
        <span v-for="h in state.handles" :key="h.id" data-slot="transform-box-handle" :data-handle="h.id" :style="{ '--cursor': h.cursor }"></span>
        <span v-if="state.badge" data-slot="transform-box-badge">{{ state.badge }}</span>
      </div>
    </div>
    <div v-if="state.hasSelection" data-slot="transform-box-toolbar" role="toolbar" aria-label="Selected item">
      <button type="button" data-slot="transform-box-button" aria-label="Duplicate (D)" title="Duplicate (D)" @click="controller.duplicate()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M8 8h12v12H8z"></path>
          <path d="M16 8V4H4v12h4"></path>
        </svg>
      </button>
      <button type="button" data-slot="transform-box-button" aria-label="Bring to front" title="Bring to front" @click="controller.bringToFront()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M4 14h10v6H4z"></path>
          <path d="M10 4h10v10H10z"></path>
        </svg>
      </button>
      <button type="button" data-slot="transform-box-button" aria-label="Delete" title="Delete" data-agent-confirm="Delete the selected item." @click="controller.remove()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 6h18"></path>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </div>
  </div>
</template>
