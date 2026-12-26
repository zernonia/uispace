<script setup lang="ts">
// Generated from registry/number-ticker/number-ticker.spec.mjs: edit the spec, then run `pnpm generate`.
// A number whose digits roll to their new value on a spring, place by place.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNumberTicker } from '@uispace/core/number-ticker'

const props = defineProps<{ value: number; format?: Intl.NumberFormatOptions }>()

const controller = createNumberTicker({
  value: props.value,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'number-ticker', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="number-ticker" role="img" data-us="" ref="root" :aria-label="state.label">
    <span v-for="char in state.chars" :key="char.key" data-slot="number-ticker-char" aria-hidden="true" :data-digit="char.digit" :style="{ '--digit': char.digit ?? 0 }">
      <template v-if="char.digit !== null">
        <span data-slot="number-ticker-reel"><span v-for="n in state.reel" :key="n">{{ n }}</span></span>
      </template>
      <template v-else>
        {{ char.char }}
      </template>
    </span>
  </span>
</template>
