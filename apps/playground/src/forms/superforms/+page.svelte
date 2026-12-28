<script lang="ts">
  import { superForm } from 'sveltekit-superforms'
  import { zod4Client } from 'sveltekit-superforms/adapters'
  import { CheckIcon } from '@lucide/svelte'
  import { Checkbox, CheckboxIndicator } from '@ui-sdk/svelte/checkbox'
  import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/svelte/field'
  import { Input } from '@ui-sdk/svelte/input'
  import ToggleGroup from '#lib/components/uispace/toggle-group.svelte'
  import { schema } from './schema'

  let { data } = $props()
  // svelte-ignore state_referenced_locally
  const { form, errors, message, enhance } = superForm(data.form, { validators: zod4Client(schema) })
  const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))
</script>

<form class="signup" method="post" novalidate use:enhance>
  <Field name="email" invalid={$errors.email ? true : undefined}>
    <FieldLabel>Email</FieldLabel>
    <Input type="email" placeholder="ada@lovelace.dev" bind:value={$form.email} />
    {#if $errors.email}<FieldError match>{$errors.email[0]}</FieldError>{/if}
  </Field>

  <FieldSet>
    <FieldLegend>Plan</FieldLegend>
    <Field invalid={$errors.plan ? true : undefined}>
      <ToggleGroup items={plans} value={[$form.plan]} onvaluechange={(e) => ($form.plan = e.value[0] ?? '')} />
      <!-- A uispace component has no name of its own: this sends its value with the form. -->
      <input type="hidden" name="plan" value={$form.plan} />
      {#if $errors.plan}<FieldError match>{$errors.plan[0]}</FieldError>{/if}
    </Field>
  </FieldSet>

  <Field name="terms" invalid={$errors.terms ? true : undefined}>
    <label data-slot="label">
      <Checkbox checked={$form.terms} onCheckedChange={(on) => ($form.terms = on === true)}>
        <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
      </Checkbox>
      I accept the terms
    </label>
    {#if $errors.terms}<FieldError match>{$errors.terms[0]}</FieldError>{/if}
  </Field>

  <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
  <p role="status">{$message ?? ''}</p>
</form>
