import { createSignal, Show } from 'solid-js'
import { createForm, Field as FormField, Form } from '@formisch/solid/v2'
import * as v from 'valibot'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/solid/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/solid/field'
import { Input } from '@ui-sdk/solid/input'
import { ToggleGroup } from '@registry/solid/toggle-group'

const schema = v.object({
  email: v.pipe(v.string(), v.email('Enter an email like ada@lovelace.dev.')),
  plan: v.pipe(v.string(), v.minLength(1, 'Pick a plan.')),
  terms: v.pipe(v.boolean(), v.check((on) => on, 'Accept the terms to go on.')),
})
const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))

export function Signup() {
  const [saved, setSaved] = createSignal('')
  const form = createForm({ schema, initialInput: { email: '', plan: '', terms: false } })

  return (
    <Form of={form} class="signup" onSubmit={(values) => { setSaved(`${values.email} is on the ${values.plan} plan.`) }}>
      <FormField of={form} path={['email']}>
        {(field) => (
          <Field invalid={field.errors ? true : undefined}>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" name="email" placeholder="ada@lovelace.dev" ref={field.props.ref} value={field.input ?? ''} onValueChange={(value) => field.onInput(value)} onFocus={field.props.onFocus} onBlur={field.props.onBlur} />
            <Show when={field.errors}><FieldError match>{field.errors![0]}</FieldError></Show>
          </Field>
        )}
      </FormField>

      <FormField of={form} path={['plan']}>
        {(field) => (
          <FieldSet>
            <FieldLegend>Plan</FieldLegend>
            <Field invalid={field.errors ? true : undefined}>
              <ToggleGroup items={plans} value={[field.input ?? '']} onValueChange={(e) => field.onInput(e.value[0] ?? '')} />
              <Show when={field.errors}><FieldError match>{field.errors![0]}</FieldError></Show>
            </Field>
          </FieldSet>
        )}
      </FormField>

      <FormField of={form} path={['terms']}>
        {(field) => (
          <Field invalid={field.errors ? true : undefined}>
            <label data-slot="label">
              <Checkbox checked={field.input ?? false} onCheckedChange={(on) => field.onInput(on === true)}>
                <CheckboxIndicator><Check /></CheckboxIndicator>
              </Checkbox>
              I accept the terms
            </label>
            <Show when={field.errors}><FieldError match>{field.errors![0]}</FieldError></Show>
          </Field>
        )}
      </FormField>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{saved()}</p>
    </Form>
  )
}

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
