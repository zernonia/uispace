<script lang="ts">
  import Dock from '@registry/svelte/dock.svelte'
  import { useLog } from '../../components/svelte/log'
  import { apps } from '../items'

  const log = useLog()
</script>

<Dock items={apps} onselect={(e) => log(`Opened ${e.item.label}`)} />
