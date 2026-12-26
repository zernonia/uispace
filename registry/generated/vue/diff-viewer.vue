<script setup lang="ts">
// Generated from registry/diff-viewer/diff-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code diff in one column or side by side: removed and added lines in red and green, long unchanged runs folded into a bar that opens in place.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDiffViewer } from '@uispace/core/diff-viewer'

const props = defineProps<{ original: string; changed: string; file?: string; mode?: 'unified' | 'split'; context?: number }>()

const controller = createDiffViewer({
  original: props.original,
  changed: props.changed,
  file: props.file,
  mode: props.mode,
  context: props.context,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.original, (value) => controller.setOriginal(value))
watch(() => props.changed, (value) => controller.setChanged(value))
watch(() => props.file, (value) => controller.setFile(value))
watch(() => props.mode, (value) => controller.setMode(value))
watch(() => props.context, (value) => controller.setContext(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'diff-viewer', controller: controller, agent: {'actions':{'unfold':'Open a folded run of unchanged lines: pass its index.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="diff-viewer" data-us="" ref="root" :data-mode="state.split ? 'split' : 'unified'">
    <header data-slot="diff-viewer-head">
      <b>{{ state.file }}</b>
      <span data-slot="diff-viewer-stats"><ins>{{ state.added }}</ins><del>{{ state.removed }}</del></span>
      <div data-slot="diff-viewer-modes" role="group" aria-label="Layout">
        <button type="button" :aria-pressed="state.unified ? 'true' : 'false'" @click="controller.setModeTo('unified')">Unified</button>
        <button type="button" :aria-pressed="state.split ? 'true' : 'false'" @click="controller.setModeTo('split')">Split</button>
      </div>
    </header>
    <div data-slot="diff-viewer-body" role="region" aria-label="Changes" tabindex="0">
      <div v-for="r in state.rows" :key="r.id" data-slot="diff-viewer-line">
        <template v-if="r.fold">
          <button type="button" data-slot="diff-viewer-fold" @click="controller.unfold(r.at)">{{ r.text }}</button>
        </template>
        <template v-else>
          <template v-if="state.split">
            <div data-slot="diff-viewer-row" data-split="">
              <span data-slot="diff-viewer-num">{{ r.a }}</span>
              <code :data-kind="r.leftKind">{{ r.left }}</code>
              <span data-slot="diff-viewer-num">{{ r.b }}</span>
              <code :data-kind="r.rightKind">{{ r.right }}</code>
            </div>
          </template>
          <template v-else>
            <div data-slot="diff-viewer-row" :data-kind="r.kind">
              <span data-slot="diff-viewer-num">{{ r.a }}</span>
              <span data-slot="diff-viewer-num">{{ r.b }}</span>
              <span data-slot="diff-viewer-sign" aria-hidden="true">{{ r.sign }}</span>
              <code>{{ r.text }}</code>
            </div>
          </template>
        </template>
      </div>
    </div>
  </section>
</template>
