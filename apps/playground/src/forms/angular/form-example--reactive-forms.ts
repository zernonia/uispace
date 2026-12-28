import { Component, inject, signal } from '@angular/core'
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { LucideCheck } from '@lucide/angular'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/angular/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/angular/field'
import { Input } from '@ui-sdk/angular/input'
import { ToggleGroup } from '@registry/angular/toggle-group'

@Component({
  selector: 'app-signup',
  imports: [Checkbox, CheckboxIndicator, Field, FieldError, FieldLabel, FieldLegend, FieldSet, Input, LucideCheck, ReactiveFormsModule, ToggleGroup],
  template: `
    <form class="signup" novalidate [formGroup]="signup" (ngSubmit)="save()">
      @let email = signup.controls.email;
      <div uiField [invalid]="wrong(email)">
        <label uiFieldLabel>Email</label>
        <input uiInput type="email" name="email" placeholder="ada@lovelace.dev" [value]="email.value" (valueChange)="email.setValue($event)" (blur)="email.markAsTouched()" />
        @if (wrong(email)) {
          <div *uiFieldError="true">Enter an email like ada&#64;lovelace.dev.</div>
        }
      </div>

      @let plan = signup.controls.plan;
      <fieldset uiFieldSet>
        <legend uiFieldLegend>Plan</legend>
        <div uiField [invalid]="wrong(plan)">
          <us-toggle-group [items]="plans" [value]="[plan.value]" (valueChange)="plan.setValue($event.value[0] ?? '')" />
          @if (wrong(plan)) {
            <div *uiFieldError="true">Pick a plan.</div>
          }
        </div>
      </fieldset>

      @let terms = signup.controls.terms;
      <div uiField [invalid]="wrong(terms)">
        <label data-slot="label">
          <button uiCheckbox name="terms" [checked]="terms.value" (checkedChange)="terms.setValue($event === true)">
            <span uiCheckboxIndicator><svg lucideCheck></svg></span>
          </button>
          I accept the terms
        </label>
        @if (wrong(terms)) {
          <div *uiFieldError="true">Accept the terms to go on.</div>
        }
      </div>

      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{{ saved() }}</p>
    </form>
  `,
})
export class Signup {
  readonly plans = ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan }))
  readonly saved = signal('')
  readonly signup = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    plan: ['', Validators.required],
    terms: [false, Validators.requiredTrue],
  })

  /** Shown once the field has been left, or the form sent. */
  wrong(field: AbstractControl) {
    return field.touched && field.invalid ? true : undefined
  }

  save() {
    this.signup.markAllAsTouched()
    if (this.signup.invalid) return
    const { email, plan } = this.signup.getRawValue()
    this.saved.set(`${email} is on the ${plan} plan.`)
  }
}
