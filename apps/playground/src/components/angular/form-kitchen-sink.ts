// Written by scripts/kitchen-sink.mjs: every form control, each as its own basic example.
import { NgComponentOutlet } from '@angular/common'
import { Component } from '@angular/core'
import { Example as Input } from './input'
import { Example as ColorPicker } from './color-picker'
import { Example as Radio } from './radio'
import { Example as PasswordInput } from './password-input'
import { Example as PhoneInput } from '../../animated/angular/phone-input'
import { Example as Select } from './select'
import { Example as DatePicker } from './date-picker'
import { Example as SignaturePad } from '../../animated/angular/signature-pad'
import { Example as Combobox } from './combobox'
import { Example as Checkbox } from './checkbox'
import { Example as MaskedInput } from '../../animated/angular/masked-input'
import { Example as FileInput } from './file-input'
import { Example as Switch } from './switch'
import { Example as Autocomplete } from './autocomplete'
import { Example as NumberInput } from './number-input'
import { Example as Textarea } from './textarea'
import { Example as OtpInput } from './otp-input'
import { Example as InputGroup } from '../../animated/angular/input-group'
import { Example as TokenInput } from './token-input'
import { Example as AngleSlider } from '../../animated/angular/angle-slider'
import { Example as DateInput } from './date-input'
import { Example as TimeInput } from './time-input'
import { Example as Slider } from './slider'
import { Example as SegmentedControl } from './segmented-control'
import { Example as Toggle } from './toggle'
import { Example as Rating } from './rating'
import { Example as Editable } from '../../animated/angular/editable'
import { Example as Field } from './field'
import { Example as Label } from './label'

@Component({
  selector: 'demo-form-kitchen-sink',
  imports: [NgComponentOutlet],
  template: `
    <div data-slot="kitchen-sink">
      @for (part of parts; track part.slug) {
        <section data-slot="kitchen-sink-item" [attr.data-of]="part.slug">
          <h3 data-slot="kitchen-sink-label"><a [href]="'/c/' + part.slug + '/'">{{ part.name }}</a></h3>
          <ng-container *ngComponentOutlet="part.component" />
        </section>
      }
    </div>
  `,
})
class Example {
  readonly parts = [
    { slug: 'input', name: 'Input', component: Input },
    { slug: 'color-picker', name: 'Color picker', component: ColorPicker },
    { slug: 'radio', name: 'Radio', component: Radio },
    { slug: 'password-input', name: 'Password input', component: PasswordInput },
    { slug: 'phone-input', name: 'Phone input', component: PhoneInput },
    { slug: 'select', name: 'Select', component: Select },
    { slug: 'date-picker', name: 'Date picker', component: DatePicker },
    { slug: 'signature-pad', name: 'Signature pad', component: SignaturePad },
    { slug: 'combobox', name: 'Combobox', component: Combobox },
    { slug: 'checkbox', name: 'Checkbox', component: Checkbox },
    { slug: 'masked-input', name: 'Masked input', component: MaskedInput },
    { slug: 'file-input', name: 'File input', component: FileInput },
    { slug: 'switch', name: 'Switch', component: Switch },
    { slug: 'autocomplete', name: 'Autocomplete', component: Autocomplete },
    { slug: 'number-input', name: 'Number input', component: NumberInput },
    { slug: 'textarea', name: 'Textarea', component: Textarea },
    { slug: 'otp-input', name: 'OTP input', component: OtpInput },
    { slug: 'input-group', name: 'Input group', component: InputGroup },
    { slug: 'token-input', name: 'Token input', component: TokenInput },
    { slug: 'angle-slider', name: 'Angle slider', component: AngleSlider },
    { slug: 'date-input', name: 'Date input', component: DateInput },
    { slug: 'time-input', name: 'Time input', component: TimeInput },
    { slug: 'slider', name: 'Slider', component: Slider },
    { slug: 'segmented-control', name: 'Segmented control', component: SegmentedControl },
    { slug: 'toggle', name: 'Toggle', component: Toggle },
    { slug: 'rating', name: 'Rating', component: Rating },
    { slug: 'editable', name: 'Editable', component: Editable },
    { slug: 'field', name: 'Field', component: Field },
    { slug: 'label', name: 'Label', component: Label },
  ]
}

export { Example }
