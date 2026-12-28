<script setup lang="ts">
import { ref } from 'vue'
import { useRegle } from '@regle/core'
import { checked, email, required, withMessage } from '@regle/rules'
import { CheckIcon } from '@lucide/vue'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/vue/field'
import { Input } from '@ui-sdk/vue/input'
import ToggleGroup from '@registry/vue/toggle-group.vue'

const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

const { r$ } = useRegle(
  { email: '', plan: '', terms: false },
  {
    email: {
      required: withMessage(required, 'Enter your email.'),
      email: withMessage(email, 'Enter an email like ada@lovelace.dev.'),
    },
    plan: { required: withMessage(required, 'Pick a plan.') },
    terms: { checked: withMessage(checked, 'Accept the terms to go on.') },
  },
  // Errors wait for the first submit, then follow every change.
  { autoDirty: false },
)

const saved = ref('')
async function save() {
  const { valid, data } = await r$.$validate()
  if (valid) saved.value = `${data.email} is on the ${data.plan} plan.`
}
</script>

<template>
  <form class="signup" novalidate @submit.prevent="save">
    <Field :invalid="r$.email.$errors[0] ? true : undefined">
      <FieldLabel>Email</FieldLabel>
      <Input v-model="r$.$value.email" type="email" name="email" placeholder="ada@lovelace.dev" />
      <FieldError v-if="r$.email.$errors[0]" match>{{ r$.email.$errors[0] }}</FieldError>
    </Field>

    <FieldSet>
      <FieldLegend>Plan</FieldLegend>
      <Field :invalid="r$.plan.$errors[0] ? true : undefined">
        <ToggleGroup :items="plans" :value="[r$.$value.plan]" @value-change="(e) => (r$.$value.plan = e.value[0] ?? '')" />
        <FieldError v-if="r$.plan.$errors[0]" match>{{ r$.plan.$errors[0] }}</FieldError>
      </Field>
    </FieldSet>

    <Field :invalid="r$.terms.$errors[0] ? true : undefined">
      <label data-slot="label">
        <Checkbox v-model:checked="r$.$value.terms" name="terms">
          <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
        </Checkbox>
        I accept the terms
      </label>
      <FieldError v-if="r$.terms.$errors[0]" match>{{ r$.terms.$errors[0] }}</FieldError>
    </Field>

    <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
    <p role="status">{{ saved }}</p>
  </form>
</template>
