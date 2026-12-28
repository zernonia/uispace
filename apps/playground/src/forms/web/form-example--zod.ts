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
  terms: z.literal('on', 'Accept the terms to go on.'),
})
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
        <input type="hidden" name="plan" />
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
  const form = root.querySelector('form')!
  const plan = form.querySelector<HTMLInputElement>('[name="plan"]')!
  const toggle = root.querySelector<ToggleGroupElement>('us-toggle-group')!
  toggle.items = ['Solo', 'Team', 'Company'].map((value) => ({ value, label: value }))

  // The form's own data is the state: read it, check it, show what is wrong.
  function validate() {
    const result = schema.safeParse(Object.fromEntries(new FormData(form)))
    const errors: Record<string, string[] | undefined> = result.success ? {} : z.flattenError(result.error).fieldErrors
    for (const field of form.querySelectorAll<HTMLElement & { invalid?: boolean }>('[data-field]')) {
      const message = errors[field.dataset.field!]?.[0]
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
    return result
  }

  // Checks on submit first, then on every change.
  let sent = false
  const changed = () => { if (sent) validate() }
  form.addEventListener('input', changed)
  form.querySelector('ui-checkbox')!.addEventListener('checkedchange', () => queueMicrotask(changed))
  toggle.addEventListener('valuechange', (e) => {
    plan.value = (e as CustomEvent).detail.value[0] ?? ''
    changed()
  })
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    sent = true
    const result = validate()
    if (result.success) form.querySelector('[role="status"]')!.textContent = `${result.data.email} is on the ${result.data.plan} plan.`
  })
}
