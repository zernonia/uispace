<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroTypewriter from '@registry/svelte/hero-typewriter.svelte'
  import { useLog } from '../../components/svelte/log'
  import { heroWords, logoNames } from '../items'

  const log = useLog()

</script>

<HeroTypewriter subheading={'Motion-first components for React, Vue, Svelte, Solid, Angular and the web.'} lead={'Interfaces that'} words={heroWords} logos={logoNames} onaction={(e) => log(`Pressed ${e.action}`)} />
