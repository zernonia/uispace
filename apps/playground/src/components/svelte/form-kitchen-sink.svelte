<script lang="ts">
  // Every form primitive in one place, each as its own basic example: the form kitchen sink.
  // Kept by pnpm examples (scripts/extract-examples.mjs), which rewrites the files around it.
  import Input from './input.svelte'
  import PasswordInput from './password-input.svelte'
  import NumberInput from './number-input.svelte'
  import Textarea from './textarea.svelte'
  import Select from './select.svelte'
  import Combobox from './combobox.svelte'
  import Autocomplete from './autocomplete.svelte'
  import TokenInput from './token-input.svelte'
  import DateInput from './date-input.svelte'
  import TimeInput from './time-input.svelte'
  import DatePicker from './date-picker.svelte'
  import OtpInput from './otp-input.svelte'
  import ColorPicker from './color-picker.svelte'
  import FileInput from './file-input.svelte'
  import Checkbox from './checkbox.svelte'
  import Radio from './radio.svelte'
  import Switch from './switch.svelte'
  import Toggle from './toggle.svelte'
  import SegmentedControl from './segmented-control.svelte'
  import Slider from './slider.svelte'
  import Rating from './rating.svelte'
  import Field from './field.svelte'
  import Label from './label.svelte'
</script>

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
