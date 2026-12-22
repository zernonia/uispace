<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroGame from '@registry/svelte/hero-game.svelte'
  import { useLog } from '../../components/svelte/log'
  import { gameRounds, gameCheers } from '../items'

  const log = useLog()

</script>

<HeroGame heading={'Maths that feels like playing'} subheading={'Ten-minute games about numbers, shapes and patterns, for ages 4 to 11. Try this one.'} primary={'Play free'} secondary={'For schools'} note={'No ads. No streaks. No shouting.'} rounds={gameRounds} cheers={gameCheers} onaction={(e) => log(`Clicked ${e.action}`)} onwin={(e) => log(`${e.numbers.join(" + ")} makes ten`)} />
