<script setup lang="ts">
// Generated from registry/community-globe/community-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// Where the members of a community are, on a turning globe, beside a list with each one’s local time; “Awake now” keeps only those in daytime, and choosing a member turns the globe to them.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCommunityGlobe, type GeoInput, type CommunityMember } from '@uispace/maps/blocks/community-globe'
import GlobeMap from './globe-map.vue'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ heading?: string; subheading?: string; geo: GeoInput; members: CommunityMember[]; awakeOnly?: boolean }>(), { awakeOnly: undefined })
const emit = defineEmits<{ select: [event: { id: string }] }>()

const controller = createCommunityGlobe({
  heading: props.heading,
  subheading: props.subheading,
  geo: props.geo,
  members: props.members,
  awakeOnly: props.awakeOnly,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.members, (value) => controller.setMembers(value))
watch(() => props.awakeOnly, (value) => controller.setAwakeOnly(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'community-globe', controller: controller, agent: {'actions':{'select':'Turn the globe to a member: pass their id.','toggleAwake':'Keep only members in daytime, or show everyone again.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="community-globe" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="community-globe-grid">
      <div data-slot="community-globe-stage">
        <GlobeMap :geo="state.geo" :markers="state.markers" :selected="state.selected" :still="state.still" :list="false" @select="controller.select($event.id)" />
      </div>
      <article data-slot="block-panel" data-panel="members">
        <header data-slot="block-panel-head">
          <h3>Members</h3>
          <button type="button" data-slot="community-globe-awake" :aria-pressed="state.awakeOnly ? 'true' : 'false'" @click="controller.toggleAwake()">Awake now</button>
        </header>
        <ul data-slot="community-globe-list">
          <li v-for="m in state.members" :key="m.id">
            <button type="button" :aria-pressed="m.on ? 'true' : 'false'" @click="controller.select(m.id)">
              <span data-slot="community-globe-avatar" aria-hidden="true">
                <img v-if="m.photo" alt="" decoding="async" :src="m.photo" />
                {{ m.initials }}
              </span>
              <span aria-hidden="true">
                <b>{{ m.name }}</b>
                <small>{{ m.city }} · {{ m.role }}</small>
              </span>
              <span data-slot="community-globe-time" aria-hidden="true" :data-awake="m.awake ? '' : undefined"><b>{{ m.time }}</b><small>{{ m.state }}</small></span>
              <span data-slot="sr-only">{{ m.label }}</span>
            </button>
          </li>
        </ul>
      </article>
    </div>
    <p data-slot="block-note" data-bar="">{{ state.count }} · {{ state.awakeCount }}</p>
  </section>
</template>
