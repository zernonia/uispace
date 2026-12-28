/** @jsxImportSource react */
import { useState } from 'react'
import { useForm, useInputControl } from '@conform-to/react'
import { parseWithZod } from '@conform-to/zod/v4'
import * as z from 'zod'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { CheckIcon } from 'lucide-react'
import { ToggleGroup } from '@registry/react/toggle-group'

const schema = z.object({
  email: z.email('Enter an email like ada@lovelace.dev.'),
  plan: z.string('Pick a plan.'),
  terms: z.boolean('Accept the terms to go on.'),
})
const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

export function Signup() {
  const [saved, setSaved] = useState('')
  const [form, fields] = useForm({
    // Checks on submit first, then on every change.
    shouldValidate: 'onSubmit',
    shouldRevalidate: 'onInput',
    onValidate: ({ formData }) => parseWithZod(formData, { schema }),
    // With a server action, pass it to the form as `action`, give its result to `lastResult`,
    // and parse the same FormData there with the same schema.
    onSubmit(event, { submission }) {
      event.preventDefault()
      if (submission?.status === 'success') setSaved(`${submission.value.email} is on the ${submission.value.plan} plan.`)
    },
  })
  // Keeps a component that isn't a native input in the form's data, under the field's name.
  const plan = useInputControl(fields.plan)
  const terms = useInputControl(fields.terms)

  return (
    <form className="signup" id={form.id} onSubmit={form.onSubmit} noValidate>
      <Field invalid={fields.email.errors ? true : undefined}>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" name={fields.email.name} placeholder="ada@lovelace.dev" />
        {fields.email.errors && <FieldError match>{fields.email.errors[0]}</FieldError>}
      </Field>

      <FieldSet>
        <FieldLegend>Plan</FieldLegend>
        <Field invalid={fields.plan.errors ? true : undefined}>
          <ToggleGroup items={plans} value={[plan.value ?? '']} onValueChange={(e) => plan.change(e.value[0] ?? '')} />
          {fields.plan.errors && <FieldError match>{fields.plan.errors[0]}</FieldError>}
        </Field>
      </FieldSet>

      <Field invalid={fields.terms.errors ? true : undefined}>
        <label data-slot="label">
          <Checkbox checked={terms.value === 'on'} onCheckedChange={(on) => terms.change(on === true ? 'on' : '')}>
            <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
          </Checkbox>
          I accept the terms
        </label>
        {fields.terms.errors && <FieldError match>{fields.terms.errors[0]}</FieldError>}
      </Field>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{saved}</p>
    </form>
  )
}
