<script setup lang="ts">
import { ref } from 'vue'
import NumberTicker from '@registry/vue/number-ticker.vue'
import { money, nextValue } from '../items'

const value = ref(1234.5)
</script>

<template>
  <div data-slot="stack" class="ticker-demo">
    <NumberTicker :value="value" :format="money" />
    <div data-slot="controls"><button type="button" @click="value = nextValue(value)">Shuffle</button></div>
  </div>
</template>
