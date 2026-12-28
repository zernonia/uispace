/** @jsxImportSource react */
import { useState } from 'react'
import { useFormik } from 'formik'
import { boolean, object, string } from 'yup'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { CheckIcon } from 'lucide-react'
import { ToggleGroup } from '@registry/react/toggle-group'

const schema = object({
  email: string().required('Enter your email.').email('Enter an email like ada@lovelace.dev.'),
  plan: string().required('Pick a plan.'),
  terms: boolean().oneOf([true], 'Accept the terms to go on.'),
})
const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

export function Signup() {
  const [saved, setSaved] = useState('')
  const form = useFormik({
    initialValues: { email: '', plan: '', terms: false },
    validationSchema: schema,
    onSubmit: (values) => setSaved(`${values.email} is on the ${values.plan} plan.`),
  })
  // Formik knows every error from the start; show one once the field was left or the form sent.
  const wrong = (name: keyof typeof form.values) => (form.touched[name] ? form.errors[name] : undefined)

  return (
    <form className="signup" onSubmit={form.handleSubmit} noValidate>
      <Field invalid={wrong('email') ? true : undefined}>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="ada@lovelace.dev" {...form.getFieldProps('email')} />
        {wrong('email') && <FieldError match>{wrong('email')}</FieldError>}
      </Field>

      <FieldSet>
        <FieldLegend>Plan</FieldLegend>
        <Field invalid={wrong('plan') ? true : undefined}>
          <ToggleGroup items={plans} value={[form.values.plan]} onValueChange={(e) => form.setFieldValue('plan', e.value[0] ?? '')} />
          {wrong('plan') && <FieldError match>{wrong('plan')}</FieldError>}
        </Field>
      </FieldSet>

      <Field invalid={wrong('terms') ? true : undefined}>
        <label data-slot="label">
          <Checkbox name="terms" checked={form.values.terms} onCheckedChange={(on) => form.setFieldValue('terms', on === true)}>
            <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
          </Checkbox>
          I accept the terms
        </label>
        {wrong('terms') && <FieldError match>{wrong('terms')}</FieldError>}
      </Field>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{saved}</p>
    </form>
  )
}
