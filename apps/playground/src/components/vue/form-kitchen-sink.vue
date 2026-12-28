<script setup lang="ts">
// Written by scripts/kitchen-sink.mjs: every form control, each as its own basic example.
import Input from './input.vue'
import ColorPicker from './color-picker.vue'
import Radio from './radio.vue'
import PasswordInput from './password-input.vue'
import PhoneInput from '../../animated/vue/phone-input.vue'
import Select from './select.vue'
import DatePicker from './date-picker.vue'
import SignaturePad from '../../animated/vue/signature-pad.vue'
import Combobox from './combobox.vue'
import Checkbox from './checkbox.vue'
import MaskedInput from '../../animated/vue/masked-input.vue'
import FileInput from './file-input.vue'
import Switch from './switch.vue'
import Autocomplete from './autocomplete.vue'
import NumberInput from './number-input.vue'
import Textarea from './textarea.vue'
import OtpInput from './otp-input.vue'
import InputGroup from '../../animated/vue/input-group.vue'
import TokenInput from './token-input.vue'
import AngleSlider from '../../animated/vue/angle-slider.vue'
import DateInput from './date-input.vue'
import TimeInput from './time-input.vue'
import Slider from './slider.vue'
import SegmentedControl from './segmented-control.vue'
import Toggle from './toggle.vue'
import Rating from './rating.vue'
import Editable from '../../animated/vue/editable.vue'
import Field from './field.vue'
import Label from './label.vue'
</script>

<template>
  <div data-slot="kitchen-sink">
    <section data-slot="kitchen-sink-item" data-of="input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/input/">Input</a></h3>
      <Input />
    </section>
    <section data-slot="kitchen-sink-item" data-of="color-picker">
      <h3 data-slot="kitchen-sink-label"><a href="/c/color-picker/">Color picker</a></h3>
      <ColorPicker />
    </section>
    <section data-slot="kitchen-sink-item" data-of="radio">
      <h3 data-slot="kitchen-sink-label"><a href="/c/radio/">Radio</a></h3>
      <Radio />
    </section>
    <section data-slot="kitchen-sink-item" data-of="password-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/password-input/">Password input</a></h3>
      <PasswordInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="phone-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/phone-input/">Phone input</a></h3>
      <PhoneInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="select">
      <h3 data-slot="kitchen-sink-label"><a href="/c/select/">Select</a></h3>
      <Select />
    </section>
    <section data-slot="kitchen-sink-item" data-of="date-picker">
      <h3 data-slot="kitchen-sink-label"><a href="/c/date-picker/">Date picker</a></h3>
      <DatePicker />
    </section>
    <section data-slot="kitchen-sink-item" data-of="signature-pad">
      <h3 data-slot="kitchen-sink-label"><a href="/c/signature-pad/">Signature pad</a></h3>
      <SignaturePad />
    </section>
    <section data-slot="kitchen-sink-item" data-of="combobox">
      <h3 data-slot="kitchen-sink-label"><a href="/c/combobox/">Combobox</a></h3>
      <Combobox />
    </section>
    <section data-slot="kitchen-sink-item" data-of="checkbox">
      <h3 data-slot="kitchen-sink-label"><a href="/c/checkbox/">Checkbox</a></h3>
      <Checkbox />
    </section>
    <section data-slot="kitchen-sink-item" data-of="masked-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/masked-input/">Masked input</a></h3>
      <MaskedInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="file-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/file-input/">File input</a></h3>
      <FileInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="switch">
      <h3 data-slot="kitchen-sink-label"><a href="/c/switch/">Switch</a></h3>
      <Switch />
    </section>
    <section data-slot="kitchen-sink-item" data-of="autocomplete">
      <h3 data-slot="kitchen-sink-label"><a href="/c/autocomplete/">Autocomplete</a></h3>
      <Autocomplete />
    </section>
    <section data-slot="kitchen-sink-item" data-of="number-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/number-input/">Number input</a></h3>
      <NumberInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="textarea">
      <h3 data-slot="kitchen-sink-label"><a href="/c/textarea/">Textarea</a></h3>
      <Textarea />
    </section>
    <section data-slot="kitchen-sink-item" data-of="otp-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/otp-input/">OTP input</a></h3>
      <OtpInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="input-group">
      <h3 data-slot="kitchen-sink-label"><a href="/c/input-group/">Input group</a></h3>
      <InputGroup />
    </section>
    <section data-slot="kitchen-sink-item" data-of="token-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/token-input/">Token input</a></h3>
      <TokenInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="angle-slider">
      <h3 data-slot="kitchen-sink-label"><a href="/c/angle-slider/">Angle slider</a></h3>
      <AngleSlider />
    </section>
    <section data-slot="kitchen-sink-item" data-of="date-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/date-input/">Date input</a></h3>
      <DateInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="time-input">
      <h3 data-slot="kitchen-sink-label"><a href="/c/time-input/">Time input</a></h3>
      <TimeInput />
    </section>
    <section data-slot="kitchen-sink-item" data-of="slider">
      <h3 data-slot="kitchen-sink-label"><a href="/c/slider/">Slider</a></h3>
      <Slider />
    </section>
    <section data-slot="kitchen-sink-item" data-of="segmented-control">
      <h3 data-slot="kitchen-sink-label"><a href="/c/segmented-control/">Segmented control</a></h3>
      <SegmentedControl />
    </section>
    <section data-slot="kitchen-sink-item" data-of="toggle">
      <h3 data-slot="kitchen-sink-label"><a href="/c/toggle/">Toggle</a></h3>
      <Toggle />
    </section>
    <section data-slot="kitchen-sink-item" data-of="rating">
      <h3 data-slot="kitchen-sink-label"><a href="/c/rating/">Rating</a></h3>
      <Rating />
    </section>
    <section data-slot="kitchen-sink-item" data-of="editable">
      <h3 data-slot="kitchen-sink-label"><a href="/c/editable/">Editable</a></h3>
      <Editable />
    </section>
    <section data-slot="kitchen-sink-item" data-of="field">
      <h3 data-slot="kitchen-sink-label"><a href="/c/field/">Field</a></h3>
      <Field />
    </section>
    <section data-slot="kitchen-sink-item" data-of="label">
      <h3 data-slot="kitchen-sink-label"><a href="/c/label/">Label</a></h3>
      <Label />
    </section>
  </div>
</template>
