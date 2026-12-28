<script lang="ts">
  import { createForm } from 'felte'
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
  const { form, data, errors, setFields } = createForm({
    initialValues: { email: '', plan: '', terms: false },
    // An object of messages by field; Felte shows one once its field was left or the form sent.
    validate: (values) => z.flattenError(schema.safeParse(values).error ?? new z.ZodError([])).fieldErrors,
    onSubmit: (values) => {
      saved = `${values.email} is on the ${values.plan} plan.`
    },
  })
</script>

<form class="signup" novalidate use:form>
  <Field invalid={$errors.email ? true : undefined}>
    <FieldLabel>Email</FieldLabel>
    <Input type="email" name="email" placeholder="ada@lovelace.dev" />
    {#if $errors.email}<FieldError match>{$errors.email[0]}</FieldError>{/if}
  </Field>

  <FieldSet>
    <FieldLegend>Plan</FieldLegend>
    <Field invalid={$errors.plan ? true : undefined}>
      <ToggleGroup items={plans} value={[$data.plan]} onvaluechange={(e) => setFields('plan', e.value[0] ?? '', true)} />
      {#if $errors.plan}<FieldError match>{$errors.plan[0]}</FieldError>{/if}
    </Field>
  </FieldSet>

  <Field invalid={$errors.terms ? true : undefined}>
    <label data-slot="label">
      <Checkbox checked={$data.terms} onCheckedChange={(on) => setFields('terms', on === true, true)}>
        <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
      </Checkbox>
      I accept the terms
    </label>
    {#if $errors.terms}<FieldError match>{$errors.terms[0]}</FieldError>{/if}
  </Field>

  <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
  <p role="status">{saved}</p>
</form>
