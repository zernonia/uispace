import '@ui-sdk/web/checkbox'
import '@ui-sdk/web/field'
import '@ui-sdk/web/input'
import '@ui-sdk/web/radio'
import { Check, createElement } from 'lucide'

const check = createElement(Check, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = `
    <form class="signup">
      <ui-field name="email">
        <ui-field-label>Email</ui-field-label>
        <ui-input><input type="email" required placeholder="ada@lovelace.dev" /></ui-input>
        <ui-field-error match="valueMissing">Enter your email.</ui-field-error>
        <ui-field-error match="typeMismatch">Enter an email like ada@lovelace.dev.</ui-field-error>
      </ui-field>

      <ui-field-set><fieldset>
        <legend>Plan</legend>
        <ui-radio-group name="plan" default-value="Team">
          ${['Solo', 'Team', 'Company'].map((plan) => `
            <label data-slot="label">
              <ui-radio value="${plan}"><ui-radio-indicator></ui-radio-indicator></ui-radio>
              ${plan}
            </label>`).join('')}
        </ui-radio-group>
      </fieldset></ui-field-set>

      <ui-field name="terms">
        <label data-slot="label">
          <ui-checkbox required><ui-checkbox-indicator>${check}</ui-checkbox-indicator></ui-checkbox>
          I accept the terms
        </label>
        <ui-field-error>Accept the terms to go on.</ui-field-error>
      </ui-field>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status"></p>
    </form>
  `
  const form = root.querySelector('form')!
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = new FormData(form)
    form.querySelector('[role="status"]')!.textContent = `${data.get('email')} is on the ${data.get('plan')} plan.`
  })
}
