<script setup lang="ts">
// Generated from registry/mention-input/mention-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A message box that knows @people and /commands: a list opens at the caret, and what you pick becomes a chip inside the text.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMentionInput, type MentionTrigger, type Mention } from '@uispace/core/mention-input'

const props = defineProps<{ triggers: MentionTrigger[]; value?: string; placeholder?: string; label?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string; mentions: Mention[] }] }>()

const controller = createMentionInput({
  triggers: props.triggers,
  value: props.value,
  placeholder: props.placeholder,
  label: props.label,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.triggers, (value) => controller.setTriggers(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'mention-input', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="mention-input" data-us="" ref="root">
    <span v-if="state.empty" data-slot="mention-input-hint" aria-hidden="true">{{ state.placeholder }}</span>
    <div data-slot="mention-input-field" role="textbox" tabindex="0" aria-multiline="true" aria-autocomplete="list" aria-haspopup="listbox" :aria-label="state.label" :aria-placeholder="state.placeholder" :aria-controls="state.open ? 'mention-input-options' : undefined" :aria-activedescendant="state.activeId"></div>
    <div v-if="state.open" data-slot="mention-input-list" popover="manual" id="mention-input-options" role="listbox" :aria-label="state.listLabel" :data-up="state.up ? '' : undefined" :style="{ '--x': state.x, '--y': state.y }">
      <div v-for="m in state.items" :key="m.id" data-slot="mention-input-option" role="option" :id="m.dom" :aria-selected="m.active ? 'true' : 'false'" :data-active="m.active ? '' : undefined" @pointermove="controller.hover(m.i)" @click="controller.pick(m.id)">
        <img v-if="m.image" alt="" width="28" height="28" decoding="async" :src="m.image" />
        <i v-if="m.icon" aria-hidden="true">{{ m.icon }}</i>
        <span>
          <b>{{ m.label }}</b>
          <small v-if="m.hint">{{ m.hint }}</small>
        </span>
      </div>
    </div>
  </div>
</template>
