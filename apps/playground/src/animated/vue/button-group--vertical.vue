<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ButtonGroup from '@registry/vue/button-group.vue'

const orientation = ref('vertical')
</script>

<template>
  <ButtonGroup :orientation="orientation"><div class="group-demo"><button data-slot="button" data-variant="outline" type="button">Archive</button><button data-slot="button" data-variant="outline" type="button">Report</button><button data-slot="button" data-variant="outline" type="button">Snooze</button></div></ButtonGroup>
</template>
