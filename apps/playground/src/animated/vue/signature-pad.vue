<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SignaturePad from '@registry/vue/signature-pad.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <SignaturePad @change="(e) => log(e.empty ? 'Cleared' : 'Signed')" />
</template>
