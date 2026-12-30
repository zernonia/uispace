<script setup lang="ts">
// Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDeployPipeline, type Stage } from '@uispace/core/deploy-pipeline'

const props = defineProps<{ stages: Stage[]; speed?: number }>()
const emit = defineEmits<{ finish: [event: { ok: boolean; stage?: string }] }>()

const controller = createDeployPipeline({
  stages: props.stages,
  speed: props.speed,
  onFinish: (event) => emit('finish', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.stages, (value) => controller.setStages(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'deploy-pipeline', controller: controller, agent: {'actions':{'deploy':'Run the deploy pipeline.'},'confirm':{'deploy':'Run the deploy pipeline.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="deploy-pipeline" data-us="" ref="root" :data-running="state.running ? '' : undefined" :data-failed="state.failed ? '' : undefined" :data-done="state.done ? '' : undefined">
    <header data-slot="deploy-pipeline-head">
      <p aria-live="polite">{{ state.summary }}</p>
      <button type="button" data-slot="button" data-variant="solid" data-size="sm" data-agent-confirm="Run the deploy pipeline." :disabled="state.running" @click="controller.deploy()">{{ state.action }}</button>
    </header>
    <ol data-slot="deploy-pipeline-stages">
      <li v-for="s in state.stages" :key="s.id" data-slot="deploy-pipeline-stage" :data-status="s.status" :aria-label="s.label" :style="{ '--i': s.i }">
        <span data-slot="deploy-pipeline-dot" aria-hidden="true"></span>
        <b>{{ s.name }}</b>
        <small>{{ s.time }}</small>
      </li>
    </ol>
  </section>
</template>
