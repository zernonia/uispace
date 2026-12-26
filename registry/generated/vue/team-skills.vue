<script setup lang="ts">
// Generated from registry/team-skills/team-skills.spec.mjs: edit the spec, then run `pnpm generate`.
// Team skills: pick a person and the radar compares them with the team average.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTeamSkills, type SkillPerson } from '@uispace/core/blocks/team-skills'
import RadarChart from './radar-chart.vue'

const props = defineProps<{ heading?: string; subheading?: string; people: SkillPerson[]; skills: string[]; person?: string }>()
const emit = defineEmits<{ pick: [event: { id: string }] }>()

const controller = createTeamSkills({
  heading: props.heading,
  subheading: props.subheading,
  people: props.people,
  skills: props.skills,
  person: props.person,
  onPick: (event) => emit('pick', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.people, (value) => controller.setPeople(value))
watch(() => props.skills, (value) => controller.setSkills(value))
watch(() => props.person, (value) => controller.setPerson(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'team-skills', controller: controller, agent: {'actions':{'pick':'Compare one person with the team: pass their id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="team-skills" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="team-skills-grid">
      <ul data-slot="team-skills-people">
        <li v-for="x in state.list" :key="x.id">
          <button type="button" :aria-pressed="x.on ? 'true' : 'false'" @click="controller.pick(x.id)">
            <span data-slot="social-post-avatar" aria-hidden="true">
              <img v-if="x.avatar" alt="" decoding="async" :src="x.avatar" />
              {{ x.initials }}
            </span>
            <span><b>{{ x.name }}</b><small>{{ x.role }}</small></span>
          </button>
        </li>
      </ul>
      <article data-slot="block-panel" data-panel="radar">
        <header data-slot="block-panel-head">
          <h3>{{ state.name }}</h3>
          <span data-slot="block-note">{{ state.role }}</span>
        </header>
        <RadarChart :series="state.series" :data="state.rows" :max="100" />
        <p data-slot="block-note" aria-live="polite">{{ state.best }}</p>
      </article>
    </div>
  </section>
</template>
