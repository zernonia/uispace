<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroSplit from '@registry/svelte/hero-split.svelte'
  import { useLog } from '../../components/svelte/log'
  import { heroPoints, splitPhoto } from '../items'

  const log = useLog()

</script>

<HeroSplit title={'Ship the interface your product deserves'} subtitle={'Copy a block, keep the motion. Every piece works in six frameworks.'} points={heroPoints} cta={'Start building'} image={splitPhoto} alt={'A bright studio with desks behind glass'} onaction={(e) => log('Started')} />
