<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroGame from '@registry/vue/hero-game.vue'
import { useLog } from '../../components/vue/log'
import { gameRounds, gameCheers } from '../items'

const log = useLog()

</script>

<template>
  <HeroGame :heading="'Maths that feels like playing'" :subheading="'Ten-minute games about numbers, shapes and patterns, for ages 4 to 11. Try this one.'" :primary="'Play free'" :secondary="'For schools'" :note="'No ads. No streaks. No shouting.'" :rounds="gameRounds" :cheers="gameCheers" @action="(e) => log(`Clicked ${e.action}`)" @win="(e) => log(`${e.numbers.join(' + ')} makes ten`)" />
</template>
