// Every form primitive in one place, each as its own basic example: the form kitchen sink.
// Kept by pnpm examples (scripts/extract-examples.mjs), which rewrites the files around it.
import { Component } from "@angular/core"
import { NgComponentOutlet } from "@angular/common"
import { Example as Input } from './input'
import { Example as PasswordInput } from './password-input'
import { Example as NumberInput } from './number-input'
import { Example as Textarea } from './textarea'
import { Example as Select } from './select'
import { Example as Combobox } from './combobox'
import { Example as Autocomplete } from './autocomplete'
import { Example as TokenInput } from './token-input'
import { Example as DateInput } from './date-input'
import { Example as TimeInput } from './time-input'
import { Example as DatePicker } from './date-picker'
import { Example as OtpInput } from './otp-input'
import { Example as ColorPicker } from './color-picker'
import { Example as FileInput } from './file-input'
import { Example as Checkbox } from './checkbox'
import { Example as Radio } from './radio'
import { Example as Switch } from './switch'
import { Example as Toggle } from './toggle'
import { Example as SegmentedControl } from './segmented-control'
import { Example as Slider } from './slider'
import { Example as Rating } from './rating'
import { Example as Field } from './field'
import { Example as Label } from './label'

@Component({
  imports: [NgComponentOutlet],
  template: `
    <div data-slot="kitchen-sink">
      @for (part of parts; track part.name) {
        <section data-slot="kitchen-sink-item">
          <h3 data-slot="kitchen-sink-label">{{ part.name }}</h3>
          <ng-container *ngComponentOutlet="part.component" />
        </section>
      }
    </div>
  `,
})
class Example {
  readonly parts = [
    { name: 'Input', component: Input },
    { name: 'Password input', component: PasswordInput },
    { name: 'Number input', component: NumberInput },
    { name: 'Textarea', component: Textarea },
    { name: 'Select', component: Select },
    { name: 'Combobox', component: Combobox },
    { name: 'Autocomplete', component: Autocomplete },
    { name: 'Token input', component: TokenInput },
    { name: 'Date input', component: DateInput },
    { name: 'Time input', component: TimeInput },
    { name: 'Date picker', component: DatePicker },
    { name: 'OTP input', component: OtpInput },
    { name: 'Color picker', component: ColorPicker },
    { name: 'File input', component: FileInput },
    { name: 'Checkbox', component: Checkbox },
    { name: 'Radio', component: Radio },
    { name: 'Switch', component: Switch },
    { name: 'Toggle', component: Toggle },
    { name: 'Segmented control', component: SegmentedControl },
    { name: 'Slider', component: Slider },
    { name: 'Rating', component: Rating },
    { name: 'Field', component: Field },
    { name: 'Label', component: Label },
  ]
}

export { Example }
