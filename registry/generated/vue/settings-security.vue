<script setup lang="ts">
// Generated from registry/settings-security/settings-security.spec.mjs: edit the spec, then run `pnpm generate`.
// Security settings: a new password (Save waits for a strong one), an authenticator QR code and sign-in preferences.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsSecurity, type SettingsGroup } from '@uispace/core/blocks/settings-security'
import PasswordStrength from './password-strength.vue'
import QrCode from './qr-code.vue'
import SettingsList from './settings-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; groups: SettingsGroup[]; issuer?: string; account?: string; secret?: string }>()
const emit = defineEmits<{ save: [event: { password: string; score: number }] }>()

const controller = createSettingsSecurity({
  heading: props.heading,
  subheading: props.subheading,
  groups: props.groups,
  issuer: props.issuer,
  account: props.account,
  secret: props.secret,
  onSave: (event) => emit('save', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.groups, (value) => controller.setGroups(value))
watch(() => props.issuer, (value) => controller.setIssuer(value))
watch(() => props.account, (value) => controller.setAccount(value))
watch(() => props.secret, (value) => controller.setSecret(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-security', controller: controller, agent: {'actions':{'save':'Save the new password. It must be strong first.'},'secret':['otp']} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="settings-security" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="settings-security-grid">
      <div data-slot="settings-security-password">
        <PasswordStrength label="New password" @score="controller.score($event.score, $event.strong, $event.value)" />
        <div data-slot="block-actions">
          <small>{{ state.hint }}</small>
          <button type="button" data-slot="button" data-variant="solid" :disabled="!state.strong" :data-saved="state.saved ? '' : undefined" @click="controller.save()">{{ state.saveLabel }}</button>
        </div>
      </div>
      <article v-if="state.otp" data-slot="block-panel" data-panel="twofactor" data-agent-secret="">
        <header data-slot="block-panel-head"><h3>Authenticator app</h3></header>
        <QrCode label="Scan to add the account" :value="state.otp" />
        <p data-slot="block-note">{{ state.account }}</p>
      </article>
      <SettingsList :groups="state.groups" />
    </div>
  </section>
</template>
