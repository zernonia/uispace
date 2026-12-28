/** @jsxImportSource react */
import { useState, type FormEvent } from 'react'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { CheckIcon } from 'lucide-react'

export function Signup() {
  const [saved, setSaved] = useState('')

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSaved(`${data.get('email')} is on the ${data.get('plan')} plan.`)
  }

  return (
    <form className="signup" onSubmit={save}>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required placeholder="ada@lovelace.dev" />
        <FieldError match="valueMissing">Enter your email.</FieldError>
        <FieldError match="typeMismatch">Enter an email like ada@lovelace.dev.</FieldError>
      </Field>

      <FieldSet>
        <FieldLegend>Plan</FieldLegend>
        <RadioGroup name="plan" defaultValue="Team">
          {['Solo', 'Team', 'Company'].map((plan) => (
            <label key={plan} data-slot="label">
              <Radio value={plan}><RadioIndicator /></Radio>
              {plan}
            </label>
          ))}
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
      <p role="status">{saved}</p>
    </form>
  )
}
