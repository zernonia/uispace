<script lang="ts">
  import Lightbox from '@registry/svelte/lightbox.svelte'
  import { useLog } from '../../components/svelte/log'
  import { photos } from '../items'

  const log = useLog()
</script>

<Lightbox items={photos} onopenchange={(e) => log(`${e.open ? 'Opened' : 'Closed'} ${e.item.title}`)} />
