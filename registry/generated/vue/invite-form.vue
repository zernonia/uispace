<script setup lang="ts">
// Generated from registry/invite-form/invite-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createInviteForm } from '@uispace/core/invite-form'

const props = defineProps<{ roles?: ('admin' | 'member' | 'viewer')[]; domain?: string }>()
const emit = defineEmits<{ invite: [event: { emails: string[]; role: 'admin' | 'member' | 'viewer' }] }>()

const controller = createInviteForm({
  roles: props.roles,
  domain: props.domain,
  onInvite: (event) => emit('invite', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.roles, (value) => controller.setRoles(value))
watch(() => props.domain, (value) => controller.setDomain(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'invite-form', controller: controller, agent: {'actions':{'add':'Add an email address (or several, separated by commas) to the invitations.','remove':'Take an email address off the list.','setRoleTo':'The role the invited people get, by its name.','send':'Send the invitations.'},'confirm':{'send':'Send the invitations.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="invite-form" data-us="" ref="root">
    <h3>Invite your team</h3>
    <div data-slot="invite-form-box" :data-bad="state.bad ? '' : undefined">
      <span v-for="c in state.chips" :key="c.id" data-slot="invite-form-chip" :data-bad="c.bad ? '' : undefined">
        {{ c.email }}
        <button type="button" :aria-label="'Remove ' + c.email" @click="controller.remove(c.email)">×</button>
      </span>
      <input type="email" data-slot="invite-form-input" aria-label="Email addresses" multiple :placeholder="state.placeholder" />
    </div>
    <div data-slot="invite-form-row">
      <div data-slot="invite-form-roles" role="group" aria-label="Role">
        <button v-for="r in state.roles" :key="r.id" type="button" :aria-pressed="r.on ? 'true' : 'false'" @click="controller.setRoleTo(r.id)">{{ r.label }}</button>
      </div>
      <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send the invitations." :disabled="!state.canSend" @click="controller.send()">{{ state.sendLabel }}</button>
    </div>
    <ul v-if="state.anySent" data-slot="invite-form-sent">
      <li v-for="s in state.sent" :key="s.id" :style="{ '--i': s.i }">
        <span>{{ s.email }}</span>
        <small>{{ s.role }} · pending</small>
      </li>
    </ul>
  </section>
</template>
