<script setup lang="ts">
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
} from "@ui-sdk/vue/color-picker"
</script>

<template>
  <ColorPicker
    aria-label="Accent"
    space="hsv" format="hex"
    default-value="#3b82f6"
  >
    <ColorPickerArea>
      <ColorPickerAreaCanvas />
      <ColorPickerAreaThumb />
    </ColorPickerArea>
    <ColorPickerSlider channel="hue">
      <ColorPickerSliderThumb />
    </ColorPickerSlider>
    <ColorPickerSlider channel="alpha">
      <ColorPickerSliderThumb />
    </ColorPickerSlider>
    <div data-slot="row">
      <ColorPickerSwatch />
      <ColorPickerInput aria-label="Hex" />
    </div>
  </ColorPicker>
</template>
