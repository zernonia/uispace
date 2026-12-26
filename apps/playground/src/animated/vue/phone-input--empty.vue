<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PhoneInput from '@registry/vue/phone-input.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const phone = ref('')
</script>

<template>
  <div class="demo-scene scene-field">
    <b>Reservation phone</b>
    <PhoneInput :value="phone" :country="'FR'" :preferred="['MY', 'SG', 'GB', 'US']" :label="'Mobile number'" @value-change="(e) => { phone = e.value; log(`${e.value || 'Empty'}${e.valid ? ', valid' : ''}`) }" />
    <span class="scene-hint">We only call if we’re running late.</span>
  </div>
</template>
