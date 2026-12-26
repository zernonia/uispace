<script setup lang="ts">
// Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill that links to news ("New · Page templates are here →"), with a light running across it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAnnouncement } from '@uispace/core/announcement'

const props = defineProps<{ href?: string }>()
defineSlots<{ tag?(props: {  }): unknown; default?(props: {  }): unknown }>()

const controller = createAnnouncement({
  href: props.href,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.href, (value) => controller.setHref(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'announcement', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <a data-slot="announcement" data-us="" ref="root" :href="state.href ?? '#'">
    <span data-slot="announcement-tag">
      <slot name="tag">

      </slot>
    </span>
    <span data-slot="announcement-title">
      <slot>

      </slot>
    </span>
    <span data-slot="announcement-arrow" aria-hidden="true">→</span>
  </a>
</template>
