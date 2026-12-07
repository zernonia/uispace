<script setup lang="ts">
import Lightbox from '@registry/vue/lightbox.vue'
import { useLog } from '../../components/vue/log'
import { photos } from '../items'

const log = useLog()
</script>

<template>
  <Lightbox :items="photos" @open-change="(e) => log(`${e.open ? 'Opened' : 'Closed'} ${e.item.title}`)" />
</template>
