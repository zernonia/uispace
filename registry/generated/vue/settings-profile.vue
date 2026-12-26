<script setup lang="ts">
// Generated from registry/settings-profile/settings-profile.spec.mjs: edit the spec, then run `pnpm generate`.
// A profile form: any edit brings up a bar from the bottom with Reset and Save, saving flashes a tick, and the avatar’s colour comes from swatches.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsProfile, type Profile } from '@uispace/core/blocks/settings-profile'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ profile: Profile; hues?: number[] }>()
const emit = defineEmits<{ save: [event: Profile] }>()

const controller = createSettingsProfile({
  profile: props.profile,
  hues: props.hues,
  onSave: (event) => emit('save', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.profile, (value) => controller.setProfile(value))
watch(() => props.hues, (value) => controller.setHues(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-profile', controller: controller, agent: {'actions':{'hue':'Set the avatar colour: pass a hue, 0 to 360.','reset':'Put the form back as it was.','save':'Save the profile.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="settings-profile" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <form data-slot="settings-profile-card" :data-dirty="state.dirty ? '' : undefined">
      <header>
        <h2>Profile</h2>
        <p>How others see you across the workspace.</p>
      </header>
      <div data-slot="settings-profile-avatar">
        <span data-slot="settings-profile-face" aria-hidden="true" :style="{ '--hue': state.hue }">
          <img v-if="state.avatar" data-slot="settings-profile-image" alt="" draggable="false" decoding="async" :src="state.avatar" />
          {{ state.initials }}
        </span>
        <div>
          <b>{{ state.shown }}</b>
          <RadioGroup data-part="settings-profile-hues" data-variant="swatches" aria-label="Avatar colour" :value="state.huePick" @value-change="($value: any) => controller.hue($value)">
            <Radio v-for="h in state.hues" :key="h.id" :aria-label="h.label" :style="{ '--hue': h.h }" :value="h.id"></Radio>
          </RadioGroup>
        </div>
      </div>
      <div data-slot="settings-profile-fields">
        <label data-slot="settings-profile-field"><span>Name</span><input name="name" autocomplete="name" /></label>
        <label data-slot="settings-profile-field">
          <span>Username</span>
          <span data-slot="settings-profile-at"><i>@</i><input name="username" autocomplete="username" /></span>
        </label>
        <label data-slot="settings-profile-field">
          <span>Email</span>
          <input name="email" type="email" autocomplete="email" />
        </label>
        <label data-slot="settings-profile-field" data-wide=""><span>Bio</span><textarea name="bio"></textarea></label>
      </div>
      <div data-slot="settings-profile-bar" role="region" aria-label="Unsaved changes">
        <span>You have unsaved changes</span>
        <button type="button" data-slot="button" data-variant="ghost" data-size="sm" @click="controller.reset()">Reset</button>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" @click="controller.save()">Save</button>
      </div>
      <p v-if="state.saved" data-slot="settings-profile-saved" role="status"><i aria-hidden="true"></i>Profile saved</p>
    </form>
  </section>
</template>
