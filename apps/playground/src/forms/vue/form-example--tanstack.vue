<script setup lang="ts">
import { ref } from 'vue'
import { revalidateLogic, useForm } from '@tanstack/vue-form'
import * as z from 'zod'
import { CheckIcon } from '@lucide/vue'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/vue/field'
import { Input } from '@ui-sdk/vue/input'
import ToggleGroup from '@registry/vue/toggle-group.vue'

const schema = z.object({
  email: z.email('Enter an email like ada@lovelace.dev.'),
  plan: z.string().min(1, 'Pick a plan.'),
  terms: z.boolean().refine((on) => on, 'Accept the terms to go on.'),
})
const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

const saved = ref('')
const form = useForm({
  defaultValues: { email: '', plan: '', terms: false },
  // Checks on submit first, then on every change.
  validationLogic: revalidateLogic(),
  validators: { onDynamic: schema },
  onSubmit: ({ value }) => {
    saved.value = `${value.email} is on the ${value.plan} plan.`
  },
})
</script>

<template>
  <form class="signup" novalidate @submit.prevent="form.handleSubmit()">
    <form.Field v-slot="{ field, state }" name="email">
      <Field :invalid="state.meta.errors.length ? true : undefined">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="ada@lovelace.dev" :name="field.name" :model-value="state.value" @value-change="(value) => field.handleChange(value)" @blur="field.handleBlur" />
        <FieldError v-if="state.meta.errors[0]" match>{{ state.meta.errors[0].message }}</FieldError>
      </Field>
    </form.Field>

    <form.Field v-slot="{ field, state }" name="plan">
      <FieldSet>
        <FieldLegend>Plan</FieldLegend>
        <Field :invalid="state.meta.errors.length ? true : undefined">
          <ToggleGroup :items="plans" :value="[state.value]" @value-change="(e) => field.handleChange(e.value[0] ?? '')" />
          <FieldError v-if="state.meta.errors[0]" match>{{ state.meta.errors[0].message }}</FieldError>
        </Field>
      </FieldSet>
    </form.Field>

    <form.Field v-slot="{ field, state }" name="terms">
      <Field :invalid="state.meta.errors.length ? true : undefined">
        <label data-slot="label">
          <Checkbox :name="field.name" :checked="state.value" @checked-change="(on) => field.handleChange(on === true)">
            <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
          </Checkbox>
          I accept the terms
        </label>
        <FieldError v-if="state.meta.errors[0]" match>{{ state.meta.errors[0].message }}</FieldError>
      </Field>
    </form.Field>

    <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
    <p role="status">{{ saved }}</p>
  </form>
</template>
