<script setup lang="ts">
import { ref } from 'vue'
import { CheckIcon } from '@lucide/vue'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/vue/field'
import { Input } from '@ui-sdk/vue/input'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/vue/radio'

const saved = ref('')

function save(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  saved.value = `${data.get('email')} is on the ${data.get('plan')} plan.`
}
</script>

<template>
  <form class="signup" @submit.prevent="save">
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" required placeholder="ada@lovelace.dev" />
      <FieldError match="valueMissing">Enter your email.</FieldError>
      <FieldError match="typeMismatch">Enter an email like ada@lovelace.dev.</FieldError>
    </Field>

    <FieldSet>
      <FieldLegend>Plan</FieldLegend>
      <RadioGroup name="plan" default-value="Team">
        <label v-for="plan in ['Solo', 'Team', 'Company']" :key="plan" data-slot="label">
          <Radio :value="plan"><RadioIndicator /></Radio>
          {{ plan }}
        </label>
      </RadioGroup>
    </FieldSet>

    <Field name="terms">
      <label data-slot="label">
        <Checkbox required>
          <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
        </Checkbox>
        I accept the terms
      </label>
      <FieldError>Accept the terms to go on.</FieldError>
    </Field>

    <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
    <p role="status">{{ saved }}</p>
  </form>
</template>
