<script setup lang="ts">
// Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMemberList, type Member } from '@uispace/core/member-list'

const props = defineProps<{ members: Member[] }>()
const emit = defineEmits<{ roleChange: [event: { id: string; role: string }]; remove: [event: { id: string }] }>()

const controller = createMemberList({
  members: props.members,
  onRoleChange: (event) => emit('roleChange', event),
  onRemove: (event) => emit('remove', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.members, (value) => controller.setMembers(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'member-list', controller: controller, agent: {'actions':{'setRole':'Give a member (by id) a role, by its name.','remove':'Remove a member by id. It can be undone for a few seconds.','undo':'Bring back the member just removed.'},'confirm':{'setRole':'Change this person’s role.','remove':'Remove this person from the team.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="member-list" data-us="" ref="root">
    <header data-slot="member-list-head"><h3>Members</h3><small>{{ state.count }}</small></header>
    <ul>
      <li v-for="m in state.members" :key="m.id" data-slot="member-list-member" :data-removing="m.removing ? '' : undefined" :style="{ '--i': m.i }">
        <span data-slot="member-list-avatar" aria-hidden="true" :style="{ '--hue': m.hue }">
          <img v-if="m.avatar" data-slot="member-list-photo" alt="" draggable="false" decoding="async" :src="m.avatar" />
          {{ m.initials }}
        </span>
        <span data-slot="member-list-who">
          <b>{{ m.name }}<small v-if="m.you"> (you)</small></b>
          <small>{{ m.email }}</small>
        </span>
        <template v-if="m.editable">
          <button type="button" data-slot="member-list-role" data-agent-confirm="Change this person’s role." :data-role="m.role" :aria-label="'Role for ' + m.name + ': ' + m.roleLabel + '. Change'" @click="controller.cycle(m.id)"><span>{{ m.roleLabel }}</span></button>
        </template>
        <template v-else>
          <span data-slot="member-list-badge" :data-role="m.role">{{ m.role }}</span>
        </template>
        <template v-if="m.editable">
          <button type="button" data-slot="member-list-remove" data-agent-confirm="Remove this person from the team." :aria-label="'Remove ' + m.name" @click="controller.remove(m.id)">Remove</button>
        </template>
        <template v-else>
          <span></span>
        </template>
      </li>
    </ul>
    <div v-if="state.undo" data-slot="member-list-undo" role="status">
      <span>{{ state.undoName }} removed</span>
      <button type="button" @click="controller.undo()">Undo</button>
    </div>
  </section>
</template>
