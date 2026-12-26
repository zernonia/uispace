<script setup lang="ts">
// Generated from registry/data-table/data-table.spec.mjs: edit the spec, then run `pnpm generate`.
// A table sortable by any column (again to reverse, again to clear); rows glide to their new places.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDataTable, type TableColumn, type TableRow } from '@uispace/core/data-table'

const props = defineProps<{ columns: TableColumn[]; rows: TableRow[] }>()
const emit = defineEmits<{ sort: [event: { key: string | null; direction: 'ascending' | 'descending' | null }] }>()

const controller = createDataTable({
  columns: props.columns,
  rows: props.rows,
  onSort: (event) => emit('sort', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.columns, (value) => controller.setColumns(value))
watch(() => props.rows, (value) => controller.setRows(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'data-table', controller: controller, agent: {'actions':{'sort':'Sort by a column: pass its key. Again reverses, a third time clears.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="data-table" data-us="" ref="root">
    <table data-slot="table">
      <thead>
        <tr>
          <th v-for="head in state.heads" :key="head.key" scope="col" :aria-sort="head.sortable ? head.sort : undefined" :data-align="head.align">
            <template v-if="head.sortable">
              <button type="button" data-slot="data-table-sort" :data-sort="head.sort" @click="controller.sort(head.key)">
                {{ head.label }}
                <span data-slot="data-table-sort-icon" aria-hidden="true"></span>
              </button>
            </template>
            <template v-else>
              <span>{{ head.label }}</span>
            </template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="line in state.lines" :key="line.id" :data-id="line.id">
          <td v-for="cell in line.cells" :key="cell.key" :data-align="cell.align">{{ cell.text }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
