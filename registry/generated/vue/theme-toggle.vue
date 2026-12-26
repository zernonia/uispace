<script setup lang="ts">
// Generated from registry/theme-toggle/theme-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// A sun that turns into a moon: rays tuck in and a bite slides across.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createThemeToggle } from '@uispace/core/theme-toggle'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ dark?: boolean }>(), { dark: undefined })
const emit = defineEmits<{ change: [event: { dark: boolean }] }>()

const controller = createThemeToggle({
  dark: props.dark,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.dark, (value) => controller.setDark(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'theme-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between light and dark.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <button type="button" data-slot="theme-toggle" data-us="" ref="root" :aria-label="state.label" :aria-pressed="state.dark ? 'true' : 'false'" @click="controller.toggle()">
    <span data-slot="theme-toggle-icon" aria-hidden="true"></span>
  </button>
</template>
