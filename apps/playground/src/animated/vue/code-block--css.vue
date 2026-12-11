<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CodeBlock from '@registry/vue/code-block.vue'
import { useLog } from '../../components/vue/log'
import { codeSample, cssSample } from '../items'

const log = useLog()

</script>

<template>
  <CodeBlock :code="cssSample" :filename="'theme.css'" :highlight="'6-8'" @copied="(e) => log('Copied the code')" />
</template>
