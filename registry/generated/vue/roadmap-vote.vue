<script setup lang="ts">
// Generated from registry/roadmap-vote/roadmap-vote.spec.mjs: edit the spec, then run `pnpm generate`.
// A roadmap you rank: drag features into your order, see where each stands, and save your vote.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRoadmapVote, type SortableItem, type Step } from '@uispace/core/blocks/roadmap-vote'
import SortableList from './sortable-list.vue'
import Steps from './steps.vue'

const props = defineProps<{ heading?: string; subheading?: string; items: SortableItem[]; stages: Step[]; stage?: number }>()
const emit = defineEmits<{ reorder: [event: { ids: string[] }] }>()

const controller = createRoadmapVote({
  heading: props.heading,
  subheading: props.subheading,
  items: props.items,
  stages: props.stages,
  stage: props.stage,
  onReorder: (event) => emit('reorder', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.stages, (value) => controller.setStages(value))
watch(() => props.stage, (value) => controller.setStage(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'roadmap-vote', controller: controller, agent: {'actions':{'save':'Save the vote in its current order.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="roadmap-vote" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="roadmap-vote-grid">
      <article data-slot="block-panel" data-panel="rank">
        <header data-slot="block-panel-head"><h3>Drag to rank</h3></header>
        <SortableList :items="state.items" @reorder="controller.reorder($event.items)" />
        <div data-slot="block-actions">
          <small aria-live="polite">{{ state.top }}</small>
          <button type="button" data-slot="button" data-variant="solid" :disabled="!state.changed || state.saved" @click="controller.save()">{{ state.saveLabel }}</button>
        </div>
      </article>
      <article data-slot="block-panel" data-panel="stage">
        <header data-slot="block-panel-head"><h3>Where we are</h3></header>
        <Steps :items="state.stages" :current="state.stage" />
      </article>
    </div>
  </section>
</template>
