<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import RichText from '@registry/vue/rich-text.vue'
import { useLog } from '../../components/vue/log'
import { boatNote } from '../items'

const log = useLog()
const note = ref(boatNote)
</script>

<template>
  <div data-slot="stack">
    <RichText :value="note" :label="'Note to passengers'" :toolbar="false" @value-change="(e) => { note = e.value; log(`${e.words} words`) }" />
    <div data-slot="controls"><button type="button" @click="note = ''">Empty page</button><button type="button" @click="note = boatNote">The note</button></div>
  </div>
</template>
