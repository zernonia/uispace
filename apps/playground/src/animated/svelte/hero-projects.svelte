<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroProjects from '@registry/svelte/hero-projects.svelte'
  import { useLog } from '../../components/svelte/log'
  import { timberProjects } from '../items'

  const log = useLog()

</script>

<HeroProjects heading={'Buildings that start with the ground'} primary={'Start a project'} note={'The first site walk is on us.'} projects={timberProjects} onaction={(e) => log('Start a project')} onview={(e) => log(`Viewing ${e.id}`)} />
