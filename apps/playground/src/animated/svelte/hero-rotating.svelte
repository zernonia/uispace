<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroRotating from '@registry/svelte/hero-rotating.svelte'
  import { useLog } from '../../components/svelte/log'
  import { heroWords } from '../items'

  const log = useLog()

</script>

<HeroRotating title={'Build interfaces that'} words={heroWords} subtitle={'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'} secondary={'Read the docs'} onaction={(e) => log(`Clicked ${e.action}`)} />
