<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroIssue from '@registry/svelte/hero-issue.svelte'
  import { useLog } from '../../components/svelte/log'
  import { issuePages } from '../items'

  const log = useLog()

</script>

<HeroIssue heading={'Cities, told by the people awake in them'} subheading={'A printed quarterly of long stories and photographs. Pull a page and look inside.'} primary={'Subscribe'} note={'Four issues a year. No adverts.'} masthead={'Inkwell'} issue={'Issue 24: Night shifts'} pages={issuePages} onaction={(e) => log(`Clicked ${e.action}`)} onturn={(e) => log(`Page ${e.page}`)} />
