<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FileManager from '@registry/vue/file-manager.vue'
import { useLog } from '../../components/vue/log'
import { fileNodes, pretendSend } from '../items'

const log = useLog()

</script>

<template>
  <FileManager :heading="'Files'" :subheading="'Your project, and anything you drop in.'" :files="fileNodes" :send="pretendSend" @upload="(e) => log(`Uploaded ${e.name}`)" @open="(e) => log(`Opened ${e.path}`)" />
</template>
