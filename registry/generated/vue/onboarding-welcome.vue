<script setup lang="ts">
// Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
// A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOnboardingWelcome, type Choice } from '@uispace/core/blocks/onboarding-welcome'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ product?: string; question?: string; hint?: string; roles: Choice[]; interestsQuestion?: string; interests: Choice[] }>()
const emit = defineEmits<{ finish: [event: { role: string; interests: string[] }] }>()

const controller = createOnboardingWelcome({
  product: props.product,
  question: props.question,
  hint: props.hint,
  roles: props.roles,
  interestsQuestion: props.interestsQuestion,
  interests: props.interests,
  onFinish: (event) => emit('finish', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.product, (value) => controller.setProduct(value))
watch(() => props.question, (value) => controller.setQuestion(value))
watch(() => props.hint, (value) => controller.setHint(value))
watch(() => props.roles, (value) => controller.setRoles(value))
watch(() => props.interestsQuestion, (value) => controller.setInterestsQuestion(value))
watch(() => props.interests, (value) => controller.setInterests(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'onboarding-welcome', controller: controller, agent: {'actions':{'role':'Choose what you do: pass the role id.','interest':'Add or remove an interest: pass its id.','next':'Go to the next step.','back':'Go back a step.','restart':'Start the welcome again.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="onboarding-welcome" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="onboarding-welcome-card" :data-last="state.last ? '' : undefined">
      <div data-slot="onboarding-welcome-top">
        <span data-slot="onboarding-welcome-progress" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-label="Progress" :aria-valuenow="state.step + 1" :style="{ '--pct': state.pct }"></span>
        <small>{{ state.count }}</small>
      </div>
      <div data-slot="onboarding-welcome-viewport">
        <div data-slot="onboarding-welcome-track" :style="{ '--shift': state.shift }">
          <div data-slot="onboarding-welcome-step" :aria-hidden="state.step !== 0 ? 'true' : undefined">
            <h2>
              <span v-if="state.product">Welcome to {{ state.product }}. </span>
              {{ state.question }}
            </h2>
            <p>{{ state.hint }}</p>
            <RadioGroup data-part="onboarding-welcome-chips" data-variant="chips" aria-label="Role" :value="state.rolePick" @value-change="($value: any) => controller.role($value)">
              <Radio v-for="r in state.roles" :key="r.id" :style="{ '--i': r.i }" :value="r.id">
                <span v-if="r.emoji" aria-hidden="true">{{ r.emoji }}</span>
                {{ r.label }}
              </Radio>
            </RadioGroup>
          </div>
          <div data-slot="onboarding-welcome-step" :aria-hidden="state.step !== 1 ? 'true' : undefined">
            <h2>{{ state.next2 }}</h2>
            <p>Pick as many as you like. <b>{{ state.picked }}</b></p>
            <div data-slot="onboarding-welcome-chips" role="group" aria-label="Interests">
              <button v-for="x in state.interests" :key="x.id" type="button" role="checkbox" :aria-checked="x.on ? 'true' : 'false'" @click="controller.interest(x.id)" :style="{ '--i': x.i }">
                <span v-if="x.emoji" aria-hidden="true">{{ x.emoji }}</span>
                {{ x.label }}
              </button>
            </div>
          </div>
          <div data-slot="onboarding-welcome-step" data-done="" :aria-hidden="state.step !== 2 ? 'true' : undefined">
            <span data-slot="onboarding-welcome-burst" aria-hidden="true">
              <i v-for="d in state.dots" :key="d.id" :style="{ '--i': d.i, '--hue': d.hue }"></i>
            </span>
            <h2>You’re all set</h2>
            <p>Starting with {{ state.summary }}.</p>
            <button type="button" data-slot="button" data-variant="ghost" data-size="sm" @click="controller.restart()">Start over</button>
          </div>
        </div>
      </div>
      <div v-if="!state.last" data-slot="onboarding-welcome-nav">
        <button type="button" data-slot="button" data-variant="ghost" :disabled="state.first" @click="controller.back()">Back</button>
        <button type="button" data-slot="button" data-variant="solid" :disabled="!state.canNext" @click="controller.next()">{{ state.next }}</button>
      </div>
    </div>
  </section>
</template>
