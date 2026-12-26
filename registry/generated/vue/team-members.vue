<script setup lang="ts">
// Generated from registry/team-members/team-members.spec.mjs: edit the spec, then run `pnpm generate`.
// The team as cards dealt in one after another; each flips over to say what the person does and where they are.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTeamMembers, type Person } from '@uispace/core/blocks/team-members'

const props = defineProps<{ heading: string; subheading?: string; people: Person[] }>()

const controller = createTeamMembers({
  heading: props.heading,
  subheading: props.subheading,
  people: props.people,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.people, (value) => controller.setPeople(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'team-members', controller: controller, agent: {'actions':{'flip':'Turn a person’s card over: pass their id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="team-members" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <ul data-slot="team-members-grid">
      <li v-for="x in state.people" :key="x.id" data-slot="team-members-card" :data-flipped="x.flipped ? '' : undefined" :style="{ '--i': x.i, '--hue': x.hue }">
        <button type="button" :aria-pressed="x.flipped ? 'true' : 'false'" @click="controller.flip(x.id)">
          <span data-slot="team-members-front">
            <span data-slot="team-members-photo" aria-hidden="true">
              <i></i>
              <b>{{ x.initials }}</b>
              <img v-if="x.avatar" data-slot="team-members-image" alt="" draggable="false" decoding="async" :src="x.avatar" />
            </span>
            <b>{{ x.name }}</b>
            <small>{{ x.role }}</small>
          </span>
          <span data-slot="team-members-back">
            <b>{{ x.name }}</b>
            <span>{{ x.bio }}</span>
            <small v-if="x.location">📍 {{ x.location }}</small>
          </span>
        </button>
      </li>
    </ul>
  </section>
</template>
