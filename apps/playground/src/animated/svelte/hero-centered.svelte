<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<HeroCentered badge={'50 Pro shaders are here'} title={'Motion that feels native, in every framework'} subtitle={'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'} primary={'Browse components'} secondary={'Read the docs'} onaction={(e) => log(`Clicked ${e.action}`)} />
