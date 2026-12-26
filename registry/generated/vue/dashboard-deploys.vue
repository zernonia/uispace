<script setup lang="ts">
// Generated from registry/dashboard-deploys/dashboard-deploys.spec.mjs: edit the spec, then run `pnpm generate`.
// Deploys: run the pipeline, see the commits going out, and watch the result land in the build log.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardDeploys, type Stage, type Commit, type LogLine } from '@uispace/core/blocks/dashboard-deploys'
import DeployPipeline from './deploy-pipeline.vue'
import CommitList from './commit-list.vue'
import LogViewer from './log-viewer.vue'

const props = defineProps<{ heading?: string; subheading?: string; stages: Stage[]; commits: Commit[]; lines: LogLine[]; branch?: string }>()
const emit = defineEmits<{ finish: [event: { ok: boolean; stage?: string }] }>()

const controller = createDashboardDeploys({
  heading: props.heading,
  subheading: props.subheading,
  stages: props.stages,
  commits: props.commits,
  lines: props.lines,
  branch: props.branch,
  onFinish: (event) => emit('finish', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.stages, (value) => controller.setStages(value))
watch(() => props.commits, (value) => controller.setCommits(value))
watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.branch, (value) => controller.setBranch(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-deploys', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-deploys" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <p data-slot="block-note" data-bar="" aria-live="polite" :data-tone="state.result">{{ state.resultText }}</p>
    <div data-slot="dashboard-deploys-grid">
      <DeployPipeline :stages="state.stages" @finish="controller.finish($event.ok, $event.stage)" />
      <CommitList :commits="state.commits" :branch="state.branch" />
      <LogViewer heading="production" :lines="state.lines" />
    </div>
  </section>
</template>
