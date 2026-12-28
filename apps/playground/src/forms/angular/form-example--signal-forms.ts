import { Component, signal } from '@angular/core'
import { email, form, required, submit, validate } from '@angular/forms/signals'
import { LucideCheck } from '@lucide/angular'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/angular/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/angular/field'
import { Input } from '@ui-sdk/angular/input'
import { ToggleGroup } from '@registry/angular/toggle-group'

@Component({
  selector: 'app-signup',
  imports: [Checkbox, CheckboxIndicator, Field, FieldError, FieldLabel, FieldLegend, FieldSet, Input, LucideCheck, ToggleGroup],
  template: `
    <form class="signup" novalidate (submit)="save($event)">
      <div uiField [invalid]="wrong(signup.email())">
        <label uiFieldLabel>Email</label>
        <input uiInput type="email" name="email" placeholder="ada@lovelace.dev" [(value)]="signup.email().value" (blur)="signup.email().markAsTouched()" />
        @if (wrong(signup.email())) {
          <div *uiFieldError="true">{{ signup.email().errors()[0].message }}</div>
        }
      </div>

      <fieldset uiFieldSet>
        <legend uiFieldLegend>Plan</legend>
        <div uiField [invalid]="wrong(signup.plan())">
          <us-toggle-group [items]="plans" [value]="[signup.plan().value()]" (valueChange)="signup.plan().value.set($event.value[0] ?? '')" />
          @if (wrong(signup.plan())) {
            <div *uiFieldError="true">{{ signup.plan().errors()[0].message }}</div>
          }
        </div>
      </fieldset>

      <div uiField [invalid]="wrong(signup.terms())">
        <label data-slot="label">
          <button uiCheckbox name="terms" [checked]="signup.terms().value()" (checkedChange)="signup.terms().value.set($event === true)">
            <span uiCheckboxIndicator><svg lucideCheck></svg></span>
          </button>
          I accept the terms
        </label>
        @if (wrong(signup.terms())) {
          <div *uiFieldError="true">{{ signup.terms().errors()[0].message }}</div>
        }
      </div>

      <button type="submit" data-slot="button" data-variant="solid" [disabled]="signup().submitting()">Sign up</button>
      <p role="status">{{ saved() }}</p>
    </form>
  `,
})
export class Signup {
  readonly plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))
  readonly saved = signal('')
  readonly signup = form(signal({ email: '', plan: '', terms: false }), (path) => {
    required(path.email, { message: 'Enter your email.' })
    email(path.email, { message: 'Enter an email like ada@lovelace.dev.' })
    required(path.plan, { message: 'Pick a plan.' })
    validate(path.terms, ({ value }) => (value() ? undefined : { kind: 'terms', message: 'Accept the terms to go on.' }))
  })

  /** Shown once the field has been left, or the form sent. */
  wrong(field: { touched(): boolean; invalid(): boolean }) {
    return field.touched() && field.invalid() ? true : undefined
  }

  async save(event: SubmitEvent) {
    event.preventDefault()
    await submit(this.signup, async (signup) => {
      const { email, plan } = signup().value()
      this.saved.set(`${email} is on the ${plan} plan.`)
    })
  }
}
