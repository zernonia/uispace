import { FormApi, revalidateLogic } from '@tanstack/form-core'
import * as z from 'zod'
import '@ui-sdk/web/checkbox'
import '@ui-sdk/web/field'
import '@ui-sdk/web/input'
import { Check, createElement } from 'lucide'
import { defineToggleGroup, type ToggleGroupElement } from '@registry/web/toggle-group'

defineToggleGroup()

const schema = z.object({
  email: z.email('Enter an email like ada@lovelace.dev.'),
  plan: z.string().min(1, 'Pick a plan.'),
  terms: z.boolean().refine((on) => on, 'Accept the terms to go on.'),
})
const plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))
const check = createElement(Check, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = `
    <form class="signup" novalidate>
      <ui-field data-field="email">
        <ui-field-label>Email</ui-field-label>
        <ui-input><input type="email" name="email" placeholder="ada@lovelace.dev" /></ui-input>
      </ui-field>

      <ui-field-set><fieldset>
        <legend>Plan</legend>
        <ui-field data-field="plan"><us-toggle-group></us-toggle-group></ui-field>
      </fieldset></ui-field-set>

      <ui-field data-field="terms">
        <label data-slot="label">
          <ui-checkbox name="terms"><ui-checkbox-indicator>${check}</ui-checkbox-indicator></ui-checkbox>
          I accept the terms
        </label>
      </ui-field>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status"></p>
    </form>
  `
  const $ = <T extends Element>(selector: string) => root.querySelector<T>(selector)!
  const toggle = $<ToggleGroupElement>('us-toggle-group')
  toggle.items = plans

  const form = new FormApi({
    defaultValues: { email: '', plan: '', terms: false },
    // Checks on submit first, then on every change.
    validationLogic: revalidateLogic(),
    validators: { onDynamic: schema },
    onSubmit: ({ value }) => {
      $('[role="status"]').textContent = `${value.email} is on the ${value.plan} plan.`
    },
  })
  const stop = form.mount()

  // Values in: each component reports a change, the form keeps it.
  $('ui-input').addEventListener('valuechange', (e) => form.setFieldValue('email', (e as CustomEvent).detail.value))
  toggle.addEventListener('valuechange', (e) => form.setFieldValue('plan', (e as CustomEvent).detail.value[0] ?? ''))
  $('ui-checkbox').addEventListener('checkedchange', (e) => form.setFieldValue('terms', (e as CustomEvent).detail.value === true))
  $('form').addEventListener('submit', (e) => {
    e.preventDefault()
    void form.handleSubmit()
  })

  // Values and errors out: the form changes, the components show it.
  const show = () => {
    toggle.value = [form.state.values.plan]
    for (const name of ['email', 'plan', 'terms'] as const) {
      const field = $<HTMLElement & { invalid?: boolean }>(`[data-field="${name}"]`)
      const message = (form.state.errorMap.onDynamic as Record<string, { message: string }[]> | undefined)?.[name]?.[0]?.message
      let error = field.querySelector('ui-field-error')
      if (message && !error) {
        error = document.createElement('ui-field-error')
        error.setAttribute('match', 'true')
        field.append(error)
      }
      if (message) error!.textContent = message
      else error?.remove()
      field.invalid = message ? true : undefined
    }
  }
  const subscription = form.store.subscribe(show)

  return () => {
    subscription.unsubscribe()
    stop()
  }
}
