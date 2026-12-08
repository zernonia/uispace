<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import InputGroup from '@registry/vue/input-group.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <InputGroup :placeholder="'my-site'" @value-change="(e) => log(`Address: ${e.value}`)"><template #prefix><span>https://</span></template><template #suffix><span>.uiverse.dev</span></template></InputGroup>
</template>
