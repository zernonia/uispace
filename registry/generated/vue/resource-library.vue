<script setup lang="ts">
// Generated from registry/resource-library/resource-library.spec.mjs: edit the spec, then run `pnpm generate`.
// Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createResourceLibrary, type Resource } from '@uispace/core/blocks/resource-library'

const props = defineProps<{ heading: string; subheading?: string; resources: Resource[] }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createResourceLibrary({
  heading: props.heading,
  subheading: props.subheading,
  resources: props.resources,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.resources, (value) => controller.setResources(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'resource-library', controller: controller, agent: {'actions':{'tab':'Switch the kind of resource: pass the tab id.','open':'Open a resource: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="resource-library" data-block="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="resource-library-tabs" role="tablist" aria-label="Kind" :style="{ '--at': state.at, '--n': state.count }">
      <button v-for="t in state.tabs" :key="t.id" type="button" role="tab" :aria-selected="t.on ? 'true' : 'false'" @click="controller.tab(t.id)">{{ t.label }}</button>
      <span data-slot="resource-library-pill" aria-hidden="true"></span>
    </div>
    <div data-slot="resource-library-panel" role="tabpanel">
      <ul data-slot="resource-library-grid">
        <li v-for="r in state.cards" :key="r.key" data-slot="resource-library-card" :data-kind="r.kindId" :style="{ '--hue': r.hue, '--i': r.i }">
          <div data-slot="resource-library-art" aria-hidden="true">
            <img v-if="r.image" data-slot="resource-library-image" alt="" draggable="false" decoding="async" :src="r.image" />
            <i></i>
          </div>
          <small>{{ r.kind }} · {{ r.meta }}</small>
          <h3>
            <button type="button" @click="controller.open(r.id)">{{ r.title }}</button>
          </h3>
          <p>{{ r.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
