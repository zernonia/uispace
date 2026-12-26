<script setup lang="ts">
// Generated from registry/settings-list/settings-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsList, type SettingsGroup } from '@uispace/core/settings-list'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

const props = defineProps<{ groups: SettingsGroup[] }>()
const emit = defineEmits<{ change: [event: { id: string; value: boolean | string }] }>()

const controller = createSettingsList({
  groups: props.groups,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.groups, (value) => controller.setGroups(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-list', controller: controller, agent: {'actions':{'flip':'Switch a setting on or off: pass its id.','choose':'Set a choice: pass the setting id and the value.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="settings-list" data-us="" ref="root">
    <section v-for="g in state.groups" :key="g.id" data-slot="settings-list-group">
      <h4>{{ g.label }}</h4>
      <div v-for="s in g.items" :key="s.id" data-slot="settings-list-row" :style="{ '--i': s.i }">
        <span data-slot="settings-list-text">
          <b>
            {{ s.label }}
            <em v-if="s.saved" data-slot="settings-list-saved" role="status">Saved</em>
          </b>
          <small>{{ s.text }}</small>
        </span>
        <button v-if="s.isSwitch" type="button" role="switch" data-slot="settings-list-switch" :aria-checked="s.on ? 'true' : 'false'" :aria-label="s.label" @click="controller.flip(s.id)"><i></i></button>
        <template v-if="s.isChoice">
          <SegmentedControl data-part="settings-list-choice" :aria-label="s.label" :value="s.pick" @value-change="($value: any) => controller.choose(s.id, $value)">
            <SegmentedControlIndicator></SegmentedControlIndicator>
            <SegmentedControlItem v-for="o in s.options" :key="o.id" :value="o.id">{{ o.label }}</SegmentedControlItem>
          </SegmentedControl>
        </template>
      </div>
    </section>
  </div>
</template>
