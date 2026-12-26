<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PhoneInput from '@registry/vue/phone-input.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const phone = ref('+60123456789')
</script>

<template>
  <div class="demo-scene scene-field">
    <b>Mobile number</b>
    <PhoneInput :value="phone" :country="'MY'" :preferred="['MY', 'SG', 'GB', 'US']" :label="'Mobile number'" @value-change="(e) => { phone = e.value; log(`${e.value || 'Empty'}${e.valid ? ', valid' : ''}`) }" />
    <span class="scene-hint">Try pasting +44 7700 900123: the country follows.</span>
  </div>
</template>
