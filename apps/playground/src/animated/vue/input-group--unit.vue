<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import InputGroup from '@registry/vue/input-group.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <InputGroup :placeholder="'1200'" :type="'number'" @value-change="(e) => log(`Width: ${e.value}px`)"><template #suffix><span>px</span></template></InputGroup>
</template>
