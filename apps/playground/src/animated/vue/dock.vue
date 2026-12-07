<script setup lang="ts">
import Dock from '@registry/vue/dock.vue'
import { useLog } from '../../components/vue/log'
import { apps } from '../items'

const log = useLog()
</script>

<template>
  <Dock :items="apps" @select="(e) => log(`Opened ${e.item.label}`)" />
</template>
