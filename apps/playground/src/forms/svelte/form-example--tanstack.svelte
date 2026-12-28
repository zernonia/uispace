<script lang="ts">
  import { createForm, revalidateLogic } from '@tanstack/svelte-form'
  import * as z from 'zod'
  import { CheckIcon } from '@lucide/svelte'
  import { Checkbox, CheckboxIndicator } from '@ui-sdk/svelte/checkbox'
  import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/svelte/field'
  import { Input } from '@ui-sdk/svelte/input'
  import ToggleGroup from '@registry/svelte/toggle-group.svelte'

  const schema = z.object({
    email: z.email('Enter an email like ada@lovelace.dev.'),
    plan: z.string().min(1, 'Pick a plan.'),
    terms: z.boolean().refine((on) => on, 'Accept the terms to go on.'),
  })
  const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

  let saved = $state('')
  const form = createForm(() => ({
    defaultValues: { email: '', plan: '', terms: false },
    // Checks on submit first, then on every change.
    validationLogic: revalidateLogic(),
    validators: { onDynamic: schema },
    onSubmit: ({ value }) => {
      saved = `${value.email} is on the ${value.plan} plan.`
    },
  }))
</script>

<form class="signup" novalidate onsubmit={(e) => { e.preventDefault(); form.handleSubmit() }}>
  <form.Field name="email">
    {#snippet children(field)}
      {@const error = field.state.meta.errors[0]}
      <Field invalid={error ? true : undefined}>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="ada@lovelace.dev" name={field.name} value={field.state.value} onValueChange={(value) => field.handleChange(value)} onblur={field.handleBlur} />
        {#if error}<FieldError match>{error.message}</FieldError>{/if}
      </Field>
    {/snippet}
  </form.Field>

  <form.Field name="plan">
    {#snippet children(field)}
      {@const error = field.state.meta.errors[0]}
      <FieldSet>
        <FieldLegend>Plan</FieldLegend>
        <Field invalid={error ? true : undefined}>
          <ToggleGroup items={plans} value={[field.state.value]} onvaluechange={(e) => field.handleChange(e.value[0] ?? '')} />
          {#if error}<FieldError match>{error.message}</FieldError>{/if}
        </Field>
      </FieldSet>
    {/snippet}
  </form.Field>

  <form.Field name="terms">
    {#snippet children(field)}
      {@const error = field.state.meta.errors[0]}
      <Field invalid={error ? true : undefined}>
        <label data-slot="label">
          <Checkbox name={field.name} checked={field.state.value} onCheckedChange={(on) => field.handleChange(on === true)}>
            <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
          </Checkbox>
          I accept the terms
        </label>
        {#if error}<FieldError match>{error.message}</FieldError>{/if}
      </Field>
    {/snippet}
  </form.Field>

  <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
  <p role="status">{saved}</p>
</form>
