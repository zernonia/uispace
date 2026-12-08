<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import NativeSelect from '@registry/vue/native-select.vue'
import { useLog } from '../../components/vue/log'
import { selectOptions } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-field">
    <small class="scene-eyebrow">New project</small><b>Which framework do you use?</b>
    <NativeSelect :options="selectOptions" :placeholder="'Framework'" @value-change="(e) => log(`Picked ${e.value}`)" />
    <p class="scene-hint">We copy the components in that framework’s idiom.</p>
  </div>
</template>
