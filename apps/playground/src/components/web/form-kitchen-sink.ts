// Every form primitive in one place, each as its own basic example: the form kitchen sink.
// Kept by pnpm examples (scripts/extract-examples.mjs), which rewrites the files around it.
import { mount as Input } from './input'
import { mount as PasswordInput } from './password-input'
import { mount as NumberInput } from './number-input'
import { mount as Textarea } from './textarea'
import { mount as Select } from './select'
import { mount as Combobox } from './combobox'
import { mount as Autocomplete } from './autocomplete'
import { mount as TokenInput } from './token-input'
import { mount as DateInput } from './date-input'
import { mount as TimeInput } from './time-input'
import { mount as DatePicker } from './date-picker'
import { mount as OtpInput } from './otp-input'
import { mount as ColorPicker } from './color-picker'
import { mount as FileInput } from './file-input'
import { mount as Checkbox } from './checkbox'
import { mount as Radio } from './radio'
import { mount as Switch } from './switch'
import { mount as Toggle } from './toggle'
import { mount as SegmentedControl } from './segmented-control'
import { mount as Slider } from './slider'
import { mount as Rating } from './rating'
import { mount as Field } from './field'
import { mount as Label } from './label'

const parts: [string, (root: HTMLElement) => unknown][] = [
  ['Input', Input],
  ['Password input', PasswordInput],
  ['Number input', NumberInput],
  ['Textarea', Textarea],
  ['Select', Select],
  ['Combobox', Combobox],
  ['Autocomplete', Autocomplete],
  ['Token input', TokenInput],
  ['Date input', DateInput],
  ['Time input', TimeInput],
  ['Date picker', DatePicker],
  ['OTP input', OtpInput],
  ['Color picker', ColorPicker],
  ['File input', FileInput],
  ['Checkbox', Checkbox],
  ['Radio', Radio],
  ['Switch', Switch],
  ['Toggle', Toggle],
  ['Segmented control', SegmentedControl],
  ['Slider', Slider],
  ['Rating', Rating],
  ['Field', Field],
  ['Label', Label],
]

function mount(root: HTMLElement) {
  const sink = document.createElement('div')
  sink.dataset.slot = 'kitchen-sink'
  root.append(sink)
  const stops: unknown[] = []
  for (const [name, part] of parts) {
    const item = document.createElement('section')
    item.dataset.slot = 'kitchen-sink-item'
    const label = document.createElement('h3')
    label.dataset.slot = 'kitchen-sink-label'
    label.textContent = name
    const body = document.createElement('div')
    item.append(label, body)
    sink.append(item)
    stops.push(part(body))
  }
  return () => { for (const stop of stops) if (typeof stop === 'function') stop() }
}

export { mount }
