import { Component, signal } from '@angular/core'
import { FormGroup, ReactiveFormsModule } from '@angular/forms'
import { FieldType, FormlyForm, provideFormlyCore, type FieldTypeConfig, type FormlyFieldConfig } from '@ngx-formly/core'
import { LucideCheck } from '@lucide/angular'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/angular/checkbox'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/angular/field'
import { Input } from '@ui-sdk/angular/input'
import { ToggleGroup } from '@registry/angular/toggle-group'

// One field type per control, written once for the app. Formly draws forms out of them.
@Component({
  selector: 'app-formly-input',
  imports: [Field, FieldError, FieldLabel, Input],
  template: `
    <div uiField [invalid]="showError || undefined">
      <label uiFieldLabel>{{ props.label }}</label>
      <input uiInput [type]="props.type ?? 'text'" [placeholder]="props.placeholder ?? ''" [value]="formControl.value ?? ''" (valueChange)="formControl.setValue($event)" (blur)="formControl.markAsTouched()" />
      @if (showError) { <div *uiFieldError="true">{{ props['error'] }}</div> }
    </div>
  `,
})
class FormlyInput extends FieldType<FieldTypeConfig> {}

@Component({
  selector: 'app-formly-choice',
  imports: [Field, FieldError, FieldLegend, FieldSet, ToggleGroup],
  template: `
    <fieldset uiFieldSet>
      <legend uiFieldLegend>{{ props.label }}</legend>
      <div uiField [invalid]="showError || undefined">
        <us-toggle-group [items]="props['items']" [value]="[formControl.value ?? '']" (valueChange)="formControl.setValue($event.value[0] ?? '')" />
        @if (showError) { <div *uiFieldError="true">{{ props['error'] }}</div> }
      </div>
    </fieldset>
  `,
})
class FormlyChoice extends FieldType<FieldTypeConfig> {}

@Component({
  selector: 'app-formly-checkbox',
  imports: [Checkbox, CheckboxIndicator, Field, FieldError, LucideCheck],
  template: `
    <div uiField [invalid]="showError || undefined">
      <label data-slot="label">
        <button uiCheckbox [checked]="!!formControl.value" (checkedChange)="formControl.setValue($event === true)">
          <span uiCheckboxIndicator><svg lucideCheck></svg></span>
        </button>
        {{ props.label }}
      </label>
      @if (showError) { <div *uiFieldError="true">{{ props['error'] }}</div> }
    </div>
  `,
})
class FormlyCheckbox extends FieldType<FieldTypeConfig> {}

@Component({
  selector: 'app-signup',
  imports: [FormlyForm, ReactiveFormsModule],
  // In an app, this goes in app.config.ts.
  providers: [provideFormlyCore({ types: [
    { name: 'input', component: FormlyInput },
    { name: 'choice', component: FormlyChoice },
    { name: 'checkbox', component: FormlyCheckbox },
  ] })],
  template: `
    <form class="signup" novalidate [formGroup]="form" (ngSubmit)="save()">
      <formly-form class="signup" [form]="form" [fields]="fields" [model]="model" />
      <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
      <p role="status">{{ saved() }}</p>
    </form>
  `,
})
export class Signup {
  readonly saved = signal('')
  readonly form = new FormGroup({})
  model: { email?: string; plan?: string; terms?: boolean } = {}
  readonly fields: FormlyFieldConfig[] = [
    { key: 'email', type: 'input', props: { label: 'Email', type: 'email', placeholder: 'ada@lovelace.dev', required: true, pattern: /^\S+@\S+\.\S+$/, error: 'Enter an email like ada@lovelace.dev.' } },
    { key: 'plan', type: 'choice', props: { label: 'Plan', required: true, items: ['Solo', 'Team', 'Company'].map((plan) => ({ value: plan, label: plan })), error: 'Pick a plan.' } },
    { key: 'terms', type: 'checkbox', props: { label: 'I accept the terms', required: true, error: 'Accept the terms to go on.' }, validators: { accepted: (control: { value: unknown }) => control.value === true } },
  ]

  save() {
    this.form.markAllAsTouched()
    if (this.form.valid) this.saved.set(`${this.model.email} is on the ${this.model.plan} plan.`)
  }
}
