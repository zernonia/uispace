<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ThemeToggle from '@registry/vue/theme-toggle.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-bar scene-bar-site">
    <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
    <ThemeToggle :dark="true" @change="(e) => log(`${e.dark ? 'Dark' : 'Light'} theme`)" />
    <div class="scene-site"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>
  </div>
</template>
