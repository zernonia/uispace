/** @jsxImportSource react */
// Every form primitive in one place, each as its own basic example: the form kitchen sink.
// Kept by pnpm examples (scripts/extract-examples.mjs), which rewrites the files around it.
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

function Example() {
  return (
    <div data-slot="kitchen-sink">
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Input</h3>
        <Input />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Password input</h3>
        <PasswordInput />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Number input</h3>
        <NumberInput />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Textarea</h3>
        <Textarea />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Select</h3>
        <Select />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Combobox</h3>
        <Combobox />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Autocomplete</h3>
        <Autocomplete />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Token input</h3>
        <TokenInput />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Date input</h3>
        <DateInput />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Time input</h3>
        <TimeInput />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Date picker</h3>
        <DatePicker />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">OTP input</h3>
        <OtpInput />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Color picker</h3>
        <ColorPicker />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">File input</h3>
        <FileInput />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Checkbox</h3>
        <Checkbox />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Radio</h3>
        <Radio />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Switch</h3>
        <Switch />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Toggle</h3>
        <Toggle />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Segmented control</h3>
        <SegmentedControl />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Slider</h3>
        <Slider />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Rating</h3>
        <Rating />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Field</h3>
        <Field />
      </section>
      <section data-slot="kitchen-sink-item">
        <h3 data-slot="kitchen-sink-label">Label</h3>
        <Label />
      </section>
    </div>
  )
}

export { Example }
