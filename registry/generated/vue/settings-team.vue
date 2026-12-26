<script setup lang="ts">
// Generated from registry/settings-team/settings-team.spec.mjs: edit the spec, then run `pnpm generate`.
// Team settings: invite people (they join the list at once), change roles, remove people, and see the seats used.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsTeam, type Member } from '@uispace/core/blocks/settings-team'
import AvatarStack from './avatar-stack.vue'
import InviteForm from './invite-form.vue'
import MemberList from './member-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; members: Member[]; seats?: number; domain?: string }>()
const emit = defineEmits<{ invite: [event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }]; remove: [event: { id: string }] }>()

const controller = createSettingsTeam({
  heading: props.heading,
  subheading: props.subheading,
  members: props.members,
  seats: props.seats,
  domain: props.domain,
  onInvite: (event) => emit('invite', event),
  onRemove: (event) => emit('remove', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.members, (value) => controller.setMembers(value))
watch(() => props.seats, (value) => controller.setSeats(value))
watch(() => props.domain, (value) => controller.setDomain(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-team', controller: controller, agent: {'actions':{'invite':'Invite people to the team: pass a list of email addresses and a role (\'admin\', \'member\' or \'viewer\').','remove':'Remove a person from the team: pass their id.','role':'Change a person’s role: pass their id and \'admin\', \'member\' or \'viewer\'.'},'confirm':{'invite':'Invite people to the team.','remove':'Remove a person from the team.','role':'Change a person’s role.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="settings-team" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="settings-team-seats">
      <AvatarStack :items="state.avatars" :max="5" />
      <div>
        <b>{{ state.seatsText }}</b>
        <span data-slot="block-meter" aria-hidden="true" :data-full="state.full ? '' : undefined" :style="{ '--used': state.used }"><i></i></span>
      </div>
    </div>
    <div data-slot="settings-team-grid">
      <InviteForm :domain="state.domain" @invite="controller.invite($event.emails, $event.role)" />
      <MemberList :members="state.members" @remove="controller.remove($event.id)" @roleChange="controller.role($event.id, $event.role)" />
    </div>
  </section>
</template>
