<script setup lang="ts">
// Generated from registry/team-grid/team-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// The people behind the product, as cards that turn over on hover or focus to show a line about each person.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTeamGrid, type Member } from '@uispace/core/blocks/team-grid'

const props = defineProps<{ title: string; subtitle?: string; members: Member[] }>()

const controller = createTeamGrid({
  title: props.title,
  subtitle: props.subtitle,
  members: props.members,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.members, (value) => controller.setMembers(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'team-grid', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="team-grid" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <ul data-slot="team-grid-list">
      <li v-for="m in state.members" :key="m.id" data-slot="team-grid-card" :style="{ '--member-color': m.color }">
        <button type="button" data-slot="team-grid-inner">
          <div data-slot="team-grid-front">
            <span data-slot="team-grid-avatar" aria-hidden="true">
              <img v-if="m.avatar" data-slot="team-grid-image" alt="" draggable="false" decoding="async" :src="m.avatar" />
              {{ m.initials }}
            </span>
            <b>{{ m.name }}</b>
            <small>{{ m.role }}</small>
          </div>
          <div data-slot="team-grid-back"><p>{{ m.bio }}</p></div>
        </button>
      </li>
    </ul>
  </section>
</template>
