import { createSignal, For } from 'solid-js'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/solid/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/solid/field'
import { Input } from '@ui-sdk/solid/input'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/solid/radio'

export function Signup() {
  const [saved, setSaved] = createSignal('')

  function save(event: SubmitEvent) {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    setSaved(`${data.get('email')} is on the ${data.get('plan')} plan.`)
  }

  return (
    <form class="signup" onSubmit={save}>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required placeholder="ada@lovelace.dev" />
        <FieldError match="valueMissing">Enter your email.</FieldError>
        <FieldError match="typeMismatch">Enter an email like ada@lovelace.dev.</FieldError>
      </Field>

      <FieldSet>
        <FieldLegend>Plan</FieldLegend>
        <RadioGroup name="plan" defaultValue="Team">
          <For each={['Solo', 'Team', 'Company']}>
            {(plan) => (
              <label data-slot="label">
                <Radio value={plan}><RadioIndicator /></Radio>
                {plan}
              </label>
            )}
          </For>
        </RadioGroup>
      </FieldSet>

      <Field name="terms">
        <label data-slot="label">
          <Checkbox required>
            <CheckboxIndicator><Check /></CheckboxIndicator>
          </Checkbox>
          I accept the terms
        </label>
        <FieldError>Accept the terms to go on.</FieldError>
      </Field>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{saved()}</p>
    </form>
  )
}

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
