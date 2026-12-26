<script setup lang="ts">
// Generated from registry/filter-builder/filter-builder.spec.mjs: edit the spec, then run `pnpm generate`.
// Rules people can build themselves: a field, a condition and a value, joined by and / or, in groups inside groups. A small helper runs the result over your rows.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFilterBuilder, type FilterField, type FilterGroup } from '@uispace/core/filter-builder'

const props = defineProps<{ fields: FilterField[]; value?: FilterGroup; depth?: number }>()
const emit = defineEmits<{ valueChange: [event: { value: FilterGroup; count: number }] }>()

const controller = createFilterBuilder({
  fields: props.fields,
  value: props.value,
  depth: props.depth,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.fields, (value) => controller.setFields(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.depth, (value) => controller.setDepth(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'filter-builder', controller: controller, agent: {'actions':{'addRule':'Add a rule: pass the group id, or \'root\'.','addGroup':'Add a group of rules: pass the group id it goes in, or \'root\'.','remove':'Remove a rule or a group: pass its id.','toggleJoin':'Switch a group between \'and\' and \'or\': pass its id.','clear':'Remove every rule.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="filter-builder" role="group" aria-label="Filters" data-us="" ref="root">
    <ul data-slot="filter-builder-rows">
      <li v-for="r in state.rows" :key="r.id" data-slot="filter-builder-row" :data-level="r.level" :data-start="r.start" :data-end="r.end">
        <div data-slot="filter-builder-line" :data-group="r.group ? '' : undefined">
          <template v-if="r.canJoin">
            <button type="button" data-slot="filter-builder-join" :aria-label="r.joinLabel" @click="controller.toggleJoin(r.joinId)">{{ r.lead }}</button>
          </template>
          <template v-else>
            <span data-slot="filter-builder-lead">{{ r.lead }}</span>
          </template>
          <template v-if="r.group">
            <span data-slot="filter-builder-group">{{ r.name }}</span>
          </template>
          <template v-else>
            <div data-slot="filter-builder-fields">
              <span data-slot="filter-builder-select" data-for="field">
                <select data-part="field" aria-label="Field" :data-rule="r.id" :data-value="r.field">
                  <option v-for="o in state.fields" :key="o.value" :value="o.value">{{ o.label }}</option>
                </select>
              </span>
              <span data-slot="filter-builder-select" data-for="op">
                <select data-part="op" aria-label="Condition" :data-rule="r.id" :data-value="r.op">
                  <option v-for="o in r.ops" :key="o.value" :value="o.value">{{ o.label }}</option>
                </select>
              </span>
              <span v-if="r.kind === 'choice'" data-slot="filter-builder-select" data-for="value">
                <select data-part="value" aria-label="Value" :data-rule="r.id" :data-value="r.value">
                  <option v-for="o in r.choices" :key="o.value" :value="o.value">{{ o.label }}</option>
                </select>
              </span>
              <input v-if="r.kind === 'input'" data-slot="filter-builder-value" data-part="value" placeholder="Value" aria-label="Value" :data-rule="r.id" :data-value="r.value" :type="r.input" />
            </div>
          </template>
          <button v-if="r.group" type="button" data-slot="filter-builder-add" :data-to="r.id" @click="controller.addRule(r.id)">Add rule</button>
          <button v-if="r.deep" type="button" data-slot="filter-builder-add" @click="controller.addGroup(r.id)">Add group</button>
          <button type="button" data-slot="filter-builder-remove" :aria-label="r.removeLabel" @click="controller.remove(r.id)"></button>
        </div>
      </li>
    </ul>
    <p v-if="state.empty" data-slot="filter-builder-empty">No rules yet: everything is shown.</p>
    <footer data-slot="filter-builder-foot">
      <button type="button" data-slot="filter-builder-add" @click="controller.addRule('root')">Add rule</button>
      <button v-if="state.canGroup" type="button" data-slot="filter-builder-add" @click="controller.addGroup('root')">Add group</button>
      <span data-slot="filter-builder-count" aria-live="polite">{{ state.summary }}</span>
    </footer>
  </section>
</template>
