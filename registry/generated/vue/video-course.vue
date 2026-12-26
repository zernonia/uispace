<script setup lang="ts">
// Generated from registry/video-course/video-course.spec.mjs: edit the spec, then run `pnpm generate`.
// A video course: the lesson playing, the lesson list with progress, Mark complete and a course ring.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVideoCourse, type Lesson } from '@uispace/core/blocks/video-course'
import VideoPlayer from './video-player.vue'
import ProgressRing from './progress-ring.vue'

const props = defineProps<{ heading?: string; subheading?: string; course: string; lessons: Lesson[]; poster?: string; src?: string }>()
const emit = defineEmits<{ complete: [event: { id: string; done: number; total: number }] }>()

const controller = createVideoCourse({
  heading: props.heading,
  subheading: props.subheading,
  course: props.course,
  lessons: props.lessons,
  poster: props.poster,
  src: props.src,
  onComplete: (event) => emit('complete', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.course, (value) => controller.setCourse(value))
watch(() => props.lessons, (value) => controller.setLessons(value))
watch(() => props.poster, (value) => controller.setPoster(value))
watch(() => props.src, (value) => controller.setSrc(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'video-course', controller: controller, agent: {'actions':{'pick':'Play a lesson: pass its id.','complete':'Mark the lesson playing as complete.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="video-course" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="video-course-grid">
      <div data-slot="video-course-main">
        <VideoPlayer :src="state.src" :poster="state.poster" :caption="state.caption" :duration="state.duration" />
        <div data-slot="block-actions">
          <small>{{ state.caption }}</small>
          <button type="button" data-slot="button" :disabled="state.curDone" @click="controller.complete()">{{ state.markLabel }}</button>
        </div>
      </div>
      <article data-slot="block-panel" data-panel="lessons">
        <header data-slot="block-panel-head"><h3>{{ state.course }}</h3></header>
        <div data-slot="video-course-progress">
          <ProgressRing :value="state.percent" />
          <b aria-live="polite">{{ state.doneText }}</b>
        </div>
        <ol data-slot="video-course-list">
          <li v-for="x in state.list" :key="x.id">
            <button type="button" :aria-current="x.on ? 'true' : undefined" :data-done="x.finished ? '' : undefined" @click="controller.pick(x.id)">
              <span aria-hidden="true">{{ x.n }}</span>
              <span><b>{{ x.title }}</b><small>{{ x.meta }}</small></span>
            </button>
          </li>
        </ol>
      </article>
    </div>
  </section>
</template>
