<script setup lang="ts">
// Generated from registry/signup-steps/signup-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign-up in three steps (account, profile, plan): each checks its fields, the panels slide the way you are going and the bar fills to match.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSignupSteps, type SignupPlan, type SignupDone } from '@uispace/core/blocks/signup-steps'

const props = defineProps<{ title: string; roles: string[]; plans: SignupPlan[] }>()
const emit = defineEmits<{ complete: [event: SignupDone] }>()

const controller = createSignupSteps({
  title: props.title,
  roles: props.roles,
  plans: props.plans,
  onComplete: (event) => emit('complete', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.roles, (value) => controller.setRoles(value))
watch(() => props.plans, (value) => controller.setPlans(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'signup-steps', controller: controller, agent: {'actions':{'back':'Go back a step.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="signup-steps" data-block="" data-us="" ref="root" :data-direction="state.direction">
    <div data-slot="signup-steps-card">
      <h2>{{ state.title }}</h2>
      <ol data-slot="signup-steps-progress">
        <li v-for="st in state.steps" :key="st.id" :data-current="st.current ? '' : undefined" :data-done="st.done ? '' : undefined" :aria-current="st.current ? 'step' : undefined"><span aria-hidden="true">{{ st.n }}</span>{{ st.label }}</li>
      </ol>
      <div data-slot="signup-steps-bar" aria-hidden="true" :style="{ '--fill': state.fill }"></div>
      <p data-slot="sr-only" role="status">{{ state.stepText }}</p>
      <template v-if="!state.done">
        <form data-slot="signup-steps-form" novalidate>
          <fieldset data-slot="signup-steps-panel" :data-current="state.step === 0 ? '' : undefined">
            <legend data-slot="sr-only">Account</legend>
            <label data-slot="signup-steps-field">
              <span>Email</span>
              <input type="email" name="email" autocomplete="email" placeholder="you@company.com" />
            </label>
            <label data-slot="signup-steps-field">
              <span>Password</span>
              <input type="password" name="password" autocomplete="new-password" />
              <small>At least 8 characters.</small>
            </label>
          </fieldset>
          <fieldset data-slot="signup-steps-panel" :data-current="state.step === 1 ? '' : undefined">
            <legend data-slot="sr-only">Profile</legend>
            <label data-slot="signup-steps-field">
              <span>Full name</span>
              <input type="text" name="name" autocomplete="name" />
            </label>
            <fieldset data-slot="signup-steps-choices">
              <legend>What do you do?</legend>
              <label v-for="r in state.roles" :key="r.id" data-slot="signup-steps-chip">
                <input type="radio" name="role" :value="r.id" />
                <span>{{ r.label }}</span>
              </label>
            </fieldset>
          </fieldset>
          <fieldset data-slot="signup-steps-panel" :data-current="state.step === 2 ? '' : undefined">
            <legend data-slot="sr-only">Plan</legend>
            <div data-slot="signup-steps-plans">
              <label v-for="p in state.plans" :key="p.id" data-slot="signup-steps-plan">
                <input type="radio" name="plan" :value="p.id" />
                <span><strong>{{ p.name }}</strong><span>{{ p.text }}</span></span>
                <b>{{ p.price }}</b>
              </label>
            </div>
          </fieldset>
          <p data-slot="signup-steps-error" aria-live="polite">{{ state.error }}</p>
          <div data-slot="signup-steps-actions">
            <button v-if="state.step > 0" type="button" data-slot="button" data-variant="ghost" @click="controller.back()">Back</button>
            <button type="submit" data-slot="button" data-variant="solid">{{ state.last ? 'Create account' : 'Continue' }}</button>
          </div>
        </form>
      </template>
      <template v-else>
        <div data-slot="signup-steps-done" role="status">
          <span data-slot="signup-steps-check" aria-hidden="true"></span>
          <h3>Welcome, {{ state.name }}</h3>
          <p>
            Your account is ready. We sent a link to confirm your email.
          </p>
        </div>
      </template>
    </div>
  </section>
</template>
