/** @jsxImportSource react */
import { useState } from 'react'
import { revalidateLogic, useForm } from '@tanstack/react-form'
import * as z from 'zod'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { CheckIcon } from 'lucide-react'
import { ToggleGroup } from '@registry/react/toggle-group'

const schema = z.object({
  email: z.email('Enter an email like ada@lovelace.dev.'),
  plan: z.string().min(1, 'Pick a plan.'),
  terms: z.boolean().refine((on) => on, 'Accept the terms to go on.'),
})
const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

export function Signup() {
  const [saved, setSaved] = useState('')
  const form = useForm({
    defaultValues: { email: '', plan: '', terms: false },
    // Checks on submit first, then on every change.
    validationLogic: revalidateLogic(),
    validators: { onDynamic: schema },
    onSubmit: ({ value }) => setSaved(`${value.email} is on the ${value.plan} plan.`),
  })

  return (
    <form className="signup" noValidate onSubmit={(e) => { e.preventDefault(); void form.handleSubmit() }}>
      <form.Field name="email">
        {({ name, state, handleChange, handleBlur }) => (
          <Field invalid={state.meta.errors.length ? true : undefined}>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="ada@lovelace.dev" name={name} value={state.value} onValueChange={(value) => handleChange(value)} onBlur={handleBlur} />
            {state.meta.errors[0] && <FieldError match>{state.meta.errors[0].message}</FieldError>}
          </Field>
        )}
      </form.Field>

      <form.Field name="plan">
        {({ state, handleChange }) => (
          <FieldSet>
            <FieldLegend>Plan</FieldLegend>
            <Field invalid={state.meta.errors.length ? true : undefined}>
              <ToggleGroup items={plans} value={[state.value]} onValueChange={(e) => handleChange(e.value[0] ?? '')} />
              {state.meta.errors[0] && <FieldError match>{state.meta.errors[0].message}</FieldError>}
            </Field>
          </FieldSet>
        )}
      </form.Field>

      <form.Field name="terms">
        {({ name, state, handleChange }) => (
          <Field invalid={state.meta.errors.length ? true : undefined}>
            <label data-slot="label">
              <Checkbox name={name} checked={state.value} onCheckedChange={(on) => handleChange(on === true)}>
                <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
              </Checkbox>
              I accept the terms
            </label>
            {state.meta.errors[0] && <FieldError match>{state.meta.errors[0].message}</FieldError>}
          </Field>
        )}
      </form.Field>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{saved}</p>
    </form>
  )
}
