<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { email, helpers, required, sameAs } from '@vuelidate/validators'
import { CheckIcon } from '@lucide/vue'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/vue/field'
import { Input } from '@ui-sdk/vue/input'
import ToggleGroup from '@registry/vue/toggle-group.vue'

const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

const values = reactive({ email: '', plan: '', terms: false })
const v$ = useVuelidate({
  email: {
    required: helpers.withMessage('Enter your email.', required),
    email: helpers.withMessage('Enter an email like ada@lovelace.dev.', email),
  },
  plan: { required: helpers.withMessage('Pick a plan.', required) },
  terms: { accepted: helpers.withMessage('Accept the terms to go on.', sameAs(true)) },
}, values)

const saved = ref('')
async function save() {
  // Marks every field as touched, so errors show, and follow every change from here.
  if (await v$.value.$validate()) saved.value = `${values.email} is on the ${values.plan} plan.`
}
</script>

<template>
  <form class="signup" novalidate @submit.prevent="save">
    <Field :invalid="v$.email.$errors[0]?.$message ? true : undefined">
      <FieldLabel>Email</FieldLabel>
      <Input v-model="values.email" type="email" name="email" placeholder="ada@lovelace.dev" />
      <FieldError v-if="v$.email.$errors[0]?.$message" match>{{ v$.email.$errors[0]?.$message }}</FieldError>
    </Field>

    <FieldSet>
      <FieldLegend>Plan</FieldLegend>
      <Field :invalid="v$.plan.$errors[0]?.$message ? true : undefined">
        <ToggleGroup :items="plans" :value="[values.plan]" @value-change="(e) => (values.plan = e.value[0] ?? '')" />
        <FieldError v-if="v$.plan.$errors[0]?.$message" match>{{ v$.plan.$errors[0]?.$message }}</FieldError>
      </Field>
    </FieldSet>

    <Field :invalid="v$.terms.$errors[0]?.$message ? true : undefined">
      <label data-slot="label">
        <Checkbox v-model:checked="values.terms" name="terms">
          <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
        </Checkbox>
        I accept the terms
      </label>
      <FieldError v-if="v$.terms.$errors[0]?.$message" match>{{ v$.terms.$errors[0]?.$message }}</FieldError>
    </Field>

    <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
    <p role="status">{{ saved }}</p>
  </form>
</template>
