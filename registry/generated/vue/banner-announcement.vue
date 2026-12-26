<script setup lang="ts">
// Generated from registry/banner-announcement/banner-announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBannerAnnouncement } from '@uispace/core/blocks/banner-announcement'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ tag?: string; text: string; link?: string; persistent?: boolean }>(), { persistent: undefined })
const emit = defineEmits<{ action: [event: { link: string }]; dismiss: [event: { text: string }] }>()

const controller = createBannerAnnouncement({
  tag: props.tag,
  text: props.text,
  link: props.link,
  persistent: props.persistent,
  onAction: (event) => emit('action', event),
  onDismiss: (event) => emit('dismiss', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.tag, (value) => controller.setTag(value))
watch(() => props.text, (value) => controller.setText(value))
watch(() => props.link, (value) => controller.setLink(value))
watch(() => props.persistent, (value) => controller.setPersistent(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'banner-announcement', controller: controller, agent: {'actions':{'act':'Follow the banner’s link.','dismiss':'Close the banner.','show':'Bring a closed banner back.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="banner-announcement" data-block="" aria-label="Announcement" data-us="" ref="root" :data-closing="state.closing ? '' : undefined" :data-closed="state.closed ? '' : undefined">
    <div v-if="!state.closed" data-slot="banner-announcement-fold">
      <div data-slot="banner-announcement-bar">
        <span v-if="state.tag" data-slot="banner-announcement-tag">{{ state.tag }}</span>
        <p>{{ state.text }}</p>
        <button v-if="state.link" type="button" data-slot="banner-announcement-link" @click="controller.act()">{{ state.link }}<span aria-hidden="true"> →</span></button>
        <button v-if="!state.persistent" type="button" data-slot="banner-announcement-close" aria-label="Dismiss announcement" @click="controller.dismiss()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>
        </button>
      </div>
    </div>
    <p v-if="state.closed" data-slot="banner-announcement-gone" role="status">
      Announcement dismissed. 
      <button type="button" @click="controller.show()">Show it again</button>
    </p>
  </section>
</template>
