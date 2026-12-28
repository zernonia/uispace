/** @jsxImportSource react */
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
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
  const { control, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '', plan: '', terms: false },
  })
  const { isSubmitSuccessful, isSubmitting } = formState

  async function save(values: z.infer<typeof schema>) {
    // await fetch('/api/signup', { method: 'POST', body: JSON.stringify(values) })
  }

  return (
    <form className="signup" onSubmit={handleSubmit(save)} noValidate>
      <Controller
        name="email"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <Field invalid={error ? true : undefined}>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="ada@lovelace.dev" ref={field.ref} name={field.name} value={field.value} onValueChange={field.onChange} onBlur={field.onBlur} />
            {error && <FieldError match>{error.message}</FieldError>}
          </Field>
        )}
      />

      <Controller
        name="plan"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <FieldSet>
            <FieldLegend>Plan</FieldLegend>
            <Field invalid={error ? true : undefined}>
              <ToggleGroup items={plans} value={[field.value]} onValueChange={(e) => field.onChange(e.value[0] ?? '')} />
              {error && <FieldError match>{error.message}</FieldError>}
            </Field>
          </FieldSet>
        )}
      />

      <Controller
        name="terms"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <Field invalid={error ? true : undefined}>
            <label data-slot="label">
              <Checkbox ref={field.ref} name={field.name} checked={field.value} onCheckedChange={(on) => field.onChange(on === true)}>
                <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
              </Checkbox>
              I accept the terms
            </label>
            {error && <FieldError match>{error.message}</FieldError>}
          </Field>
        )}
      />

      <button type="submit" data-slot="button" data-variant="solid" disabled={isSubmitting}>Sign up</button>
      <p role="status">{isSubmitSuccessful && 'You are signed up.'}</p>
    </form>
  )
}
