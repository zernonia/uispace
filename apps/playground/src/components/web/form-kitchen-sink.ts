// Written by scripts/kitchen-sink.mjs: every form control, each as its own basic example.
import { mount as Input } from './input'
import { mount as ColorPicker } from './color-picker'
import { mount as Radio } from './radio'
import { mount as PasswordInput } from './password-input'
import { mount as PhoneInput } from '../../animated/web/phone-input'
import { mount as Select } from './select'
import { mount as DatePicker } from './date-picker'
import { mount as SignaturePad } from '../../animated/web/signature-pad'
import { mount as Combobox } from './combobox'
import { mount as Checkbox } from './checkbox'
import { mount as MaskedInput } from '../../animated/web/masked-input'
import { mount as FileInput } from './file-input'
import { mount as Switch } from './switch'
import { mount as Autocomplete } from './autocomplete'
import { mount as NumberInput } from './number-input'
import { mount as Textarea } from './textarea'
import { mount as OtpInput } from './otp-input'
import { mount as InputGroup } from '../../animated/web/input-group'
import { mount as TokenInput } from './token-input'
import { mount as AngleSlider } from '../../animated/web/angle-slider'
import { mount as DateInput } from './date-input'
import { mount as TimeInput } from './time-input'
import { mount as Slider } from './slider'
import { mount as SegmentedControl } from './segmented-control'
import { mount as Toggle } from './toggle'
import { mount as Rating } from './rating'
import { mount as Editable } from '../../animated/web/editable'
import { mount as Field } from './field'
import { mount as Label } from './label'

const parts: [slug: string, name: string, mount: (root: HTMLElement) => unknown][] = [
  ['input', 'Input', Input],
  ['color-picker', 'Color picker', ColorPicker],
  ['radio', 'Radio', Radio],
  ['password-input', 'Password input', PasswordInput],
  ['phone-input', 'Phone input', PhoneInput],
  ['select', 'Select', Select],
  ['date-picker', 'Date picker', DatePicker],
  ['signature-pad', 'Signature pad', SignaturePad],
  ['combobox', 'Combobox', Combobox],
  ['checkbox', 'Checkbox', Checkbox],
  ['masked-input', 'Masked input', MaskedInput],
  ['file-input', 'File input', FileInput],
  ['switch', 'Switch', Switch],
  ['autocomplete', 'Autocomplete', Autocomplete],
  ['number-input', 'Number input', NumberInput],
  ['textarea', 'Textarea', Textarea],
  ['otp-input', 'OTP input', OtpInput],
  ['input-group', 'Input group', InputGroup],
  ['token-input', 'Token input', TokenInput],
  ['angle-slider', 'Angle slider', AngleSlider],
  ['date-input', 'Date input', DateInput],
  ['time-input', 'Time input', TimeInput],
  ['slider', 'Slider', Slider],
  ['segmented-control', 'Segmented control', SegmentedControl],
  ['toggle', 'Toggle', Toggle],
  ['rating', 'Rating', Rating],
  ['editable', 'Editable', Editable],
  ['field', 'Field', Field],
  ['label', 'Label', Label],
]

function mount(root: HTMLElement) {
  const sink = document.createElement('div')
  sink.dataset.slot = 'kitchen-sink'
  root.append(sink)
  const stops: unknown[] = []
  for (const [slug, name, part] of parts) {
    const item = document.createElement('section')
    item.dataset.slot = 'kitchen-sink-item'
    item.dataset.of = slug
    item.innerHTML = `<h3 data-slot="kitchen-sink-label"><a href="/c/${slug}/">${name}</a></h3><div></div>`
    sink.append(item)
    stops.push(part(item.lastElementChild as HTMLElement))
  }
  return () => { for (const stop of stops) if (typeof stop === 'function') stop() }
}

export { mount }
