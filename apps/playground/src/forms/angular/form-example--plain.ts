import { Component, signal } from '@angular/core'
import { LucideCheck } from '@lucide/angular'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/angular/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/angular/field'
import { Input } from '@ui-sdk/angular/input'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/angular/radio'

@Component({
  selector: 'app-signup',
  imports: [Checkbox, CheckboxIndicator, Field, FieldError, FieldLabel, FieldLegend, FieldSet, Input, LucideCheck, Radio, RadioGroup, RadioIndicator],
  template: `
    <form class="signup" (submit)="save($event)">
      <div uiField name="email">
        <label uiFieldLabel>Email</label>
        <input uiInput type="email" required placeholder="ada@lovelace.dev" />
        <div uiFieldError match="valueMissing">Enter your email.</div>
        <div uiFieldError match="typeMismatch">Enter an email like ada&#64;lovelace.dev.</div>
      </div>

      <fieldset uiFieldSet>
        <legend uiFieldLegend>Plan</legend>
        <div uiRadioGroup name="plan" defaultValue="Team">
          @for (plan of plans; track plan) {
            <label data-slot="label">
              <button uiRadio [value]="plan"><span uiRadioIndicator></span></button>
              {{ plan }}
            </label>
          }
        </div>
      </fieldset>

      <div uiField name="terms">
        <label data-slot="label">
          <button uiCheckbox required>
            <span uiCheckboxIndicator><svg lucideCheck></svg></span>
          </button>
          I accept the terms
        </label>
        <div uiFieldError>Accept the terms to go on.</div>
      </div>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{{ saved() }}</p>
    </form>
  `,
})
export class Signup {
  readonly plans = ['Solo', 'Team', 'Company']
  readonly saved = signal('')

  save(event: SubmitEvent) {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    this.saved.set(`${data.get('email')} is on the ${data.get('plan')} plan.`)
  }
}
