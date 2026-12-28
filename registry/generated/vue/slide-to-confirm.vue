<script setup lang="ts">
// Generated from registry/slide-to-confirm/slide-to-confirm.spec.mjs: edit the spec, then run `pnpm generate`.
// For payments, deletes and anything that can’t be taken back: slide the handle across, or hold until it fills. Let go early and it springs back.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSlideToConfirm, type ConfirmMode, type ConfirmStatus } from '@uispace/core/slide-to-confirm'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ label?: string; mode?: ConfirmMode; tone?: 'primary' | 'danger'; status?: ConfirmStatus; pendingLabel?: string; doneLabel?: string; failedLabel?: string; holdFor?: number; disabled?: boolean }>(), { disabled: undefined })
const emit = defineEmits<{ confirm: [event: { mode: ConfirmMode }] }>()

const controller = createSlideToConfirm({
  label: props.label,
  mode: props.mode,
  tone: props.tone,
  status: props.status,
  pendingLabel: props.pendingLabel,
  doneLabel: props.doneLabel,
  failedLabel: props.failedLabel,
  holdFor: props.holdFor,
  disabled: props.disabled,
  onConfirm: (event) => emit('confirm', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.mode, (value) => controller.setMode(value))
watch(() => props.tone, (value) => controller.setTone(value))
watch(() => props.status, (value) => controller.setStatus(value))
watch(() => props.pendingLabel, (value) => controller.setPendingLabel(value))
watch(() => props.doneLabel, (value) => controller.setDoneLabel(value))
watch(() => props.failedLabel, (value) => controller.setFailedLabel(value))
watch(() => props.holdFor, (value) => controller.setHoldFor(value))
watch(() => props.disabled, (value) => controller.setDisabled(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'slide-to-confirm', controller: controller, agent: {'actions':{'reset':'Make it ready to be confirmed again.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="slide-to-confirm" data-us="" ref="root" :data-mode="state.mode" :data-tone="state.tone" :data-status="state.status" :data-armed="state.armed ? '' : undefined" :data-disabled="state.disabled ? '' : undefined">
    <div data-slot="slide-to-confirm-track">
      <span data-slot="slide-to-confirm-label" aria-hidden="true">{{ state.armed ? state.hint : state.said }}</span>
      <span data-slot="slide-to-confirm-fill" aria-hidden="true">
        <span data-slot="slide-to-confirm-label">{{ state.armed ? state.hint : state.said }}</span>
      </span>
      <button type="button" data-slot="slide-to-confirm-thumb" :aria-label="state.label" :disabled="state.disabled" :aria-disabled="state.busy ? 'true' : undefined">
        <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="go">
          <path d="m5 4.500 5.500 5.500L5 15.500M10.500 4.500 16 10l-5.500 5.500"></path>
        </svg>
        <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="wait"><path d="M10 3a7 7 0 1 0 7 7"></path></svg>
        <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="done"><path d="m4.500 10.500 3.800 3.800 7.500-8.300"></path></svg>
        <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="failed"><path d="m5.500 5.500 9 9M14.500 5.500l-9 9"></path></svg>
      </button>
    </div>
    <span data-slot="sr-only" role="status">{{ state.live }}</span>
  </div>
</template>
