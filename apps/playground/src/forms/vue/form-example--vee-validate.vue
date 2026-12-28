<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { CheckIcon } from '@lucide/vue'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/vue/field'
import { Input } from '@ui-sdk/vue/input'
import ToggleGroup from '@registry/vue/toggle-group.vue'

const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

const { defineField, errors, handleSubmit } = useForm({
  initialValues: { email: '', plan: '', terms: false },
  validationSchema: {
    email: (value: string) => /^\S+@\S+\.\S+$/.test(value) || 'Enter an email like ada@lovelace.dev.',
    plan: (value: string) => !!value || 'Pick a plan.',
    terms: (value: boolean) => value || 'Accept the terms to go on.',
  },
})
// Checks on submit first; a field with an error checks again as it changes.
const again = (state: { errors: string[] }) => ({ validateOnModelUpdate: state.errors.length > 0 })
const [email] = defineField('email', again)
const [plan] = defineField('plan', again)
const [terms] = defineField('terms', again)

const saved = ref('')
const save = handleSubmit((values) => {
  saved.value = `${values.email} is on the ${values.plan} plan.`
})
</script>

<template>
  <form class="signup" novalidate @submit="save">
    <Field :invalid="errors.email ? true : undefined">
      <FieldLabel>Email</FieldLabel>
      <Input v-model="email" type="email" name="email" placeholder="ada@lovelace.dev" />
      <FieldError v-if="errors.email" match>{{ errors.email }}</FieldError>
    </Field>

    <FieldSet>
      <FieldLegend>Plan</FieldLegend>
      <Field :invalid="errors.plan ? true : undefined">
        <ToggleGroup :items="plans" :value="[plan]" @value-change="(e) => (plan = e.value[0] ?? '')" />
        <FieldError v-if="errors.plan" match>{{ errors.plan }}</FieldError>
      </Field>
    </FieldSet>

    <Field :invalid="errors.terms ? true : undefined">
      <label data-slot="label">
        <Checkbox v-model:checked="terms" name="terms">
          <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
        </Checkbox>
        I accept the terms
      </label>
      <FieldError v-if="errors.terms" match>{{ errors.terms }}</FieldError>
    </Field>

    <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
    <p role="status">{{ saved }}</p>
  </form>
</template>
