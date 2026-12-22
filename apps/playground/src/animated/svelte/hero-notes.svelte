<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroNotes from '@registry/svelte/hero-notes.svelte'
  import { useLog } from '../../components/svelte/log'
  import { fieldNotes, fieldFindings } from '../items'

  const log = useLog()

</script>

<HeroNotes heading={'We go and ask'} subheading={'Then we turn four hundred notes into the three things you should build.'} primary={'Start a project'} secondary={'How we work'} notes={fieldNotes} findings={fieldFindings} onaction={(e) => log(`Clicked ${e.action}`)} />
