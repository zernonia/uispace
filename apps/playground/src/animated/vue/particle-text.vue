<script setup lang="ts">
import { ref } from 'vue'
import ParticleText from '@registry-pro/vue/particle-text.vue'
import { words, nextWord } from '../items'

const word = ref(words[0])
</script>

<template>
  <div data-slot="stack">
    <ParticleText :text="word" />
    <div data-slot="controls"><button type="button" @click="word = nextWord(word)">Next word</button></div>
  </div>
</template>
