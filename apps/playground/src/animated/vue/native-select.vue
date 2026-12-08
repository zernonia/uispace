<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import NativeSelect from '@registry/vue/native-select.vue'
import { useLog } from '../../components/vue/log'
import { selectOptions } from '../items'

const log = useLog()

</script>

<template>
  <NativeSelect :options="selectOptions" :placeholder="'Framework'" @value-change="(e) => log(`Picked ${e.value}`)" />
</template>
