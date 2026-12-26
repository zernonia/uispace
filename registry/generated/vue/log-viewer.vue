<script setup lang="ts">
// Generated from registry/log-viewer/log-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A log viewer that follows new lines as they stream in until you scroll up, filtered by level and search with the matches marked.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLogViewer, type LogLine } from '@uispace/core/log-viewer'

const props = defineProps<{ lines: LogLine[]; heading?: string }>()

const controller = createLogViewer({
  lines: props.lines,
  heading: props.heading,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.heading, (value) => controller.setHeading(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'log-viewer', controller: controller, agent: {'actions':{'filter':'Show one level: pass \'all\', \'info\', \'warn\' or \'error\'.','search':'Filter the lines: pass the search text.','resume':'Follow new lines again after scrolling up.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="log-viewer" data-us="" ref="root">
    <header data-slot="log-viewer-head">
      <b>{{ state.heading }}</b>
      <div data-slot="log-viewer-levels" role="group" aria-label="Level">
        <button v-for="v in state.levels" :key="v.id" type="button" :data-level="v.id" :aria-pressed="v.on ? 'true' : 'false'" @click="controller.filter(v.id)">{{ v.label }}</button>
      </div>
      <input type="search" data-slot="log-viewer-search" placeholder="Search logs" aria-label="Search logs" />
    </header>
    <ol data-slot="log-viewer-lines" tabindex="0" aria-live="polite">
      <li v-for="ln in state.lines" :key="ln.id" data-slot="log-viewer-line" :data-level="ln.level">
        <time>{{ ln.time }}</time>
        <span data-slot="log-viewer-level">{{ ln.level }}</span>
        <span>{{ ln.before }}<mark>{{ ln.hit }}</mark>{{ ln.after }}</span>
      </li>
    </ol>
    <p v-if="state.none" data-slot="log-viewer-empty">No lines match.</p>
    <button v-if="state.paused" type="button" data-slot="log-viewer-resume" @click="controller.resume()">↓ Follow new lines</button>
  </section>
</template>
