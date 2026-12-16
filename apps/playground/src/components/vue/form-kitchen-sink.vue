<script setup lang="ts">
// Every form primitive in one place, each as its own basic example: the form kitchen sink.
// Kept by pnpm examples (scripts/extract-examples.mjs), which rewrites the files around it.
import Input from './input.vue'
import PasswordInput from './password-input.vue'
import NumberInput from './number-input.vue'
import Textarea from './textarea.vue'
import Select from './select.vue'
import Combobox from './combobox.vue'
import Autocomplete from './autocomplete.vue'
import TokenInput from './token-input.vue'
import DateInput from './date-input.vue'
import TimeInput from './time-input.vue'
import DatePicker from './date-picker.vue'
import OtpInput from './otp-input.vue'
import ColorPicker from './color-picker.vue'
import FileInput from './file-input.vue'
import Checkbox from './checkbox.vue'
import Radio from './radio.vue'
import Switch from './switch.vue'
import Toggle from './toggle.vue'
import SegmentedControl from './segmented-control.vue'
import Slider from './slider.vue'
import Rating from './rating.vue'
import Field from './field.vue'
import Label from './label.vue'
</script>

<template>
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
</template>
