<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BannerAnnouncement from '@registry/svelte/banner-announcement.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<BannerAnnouncement tag={'New'} text={'Twenty new blocks just landed, from pricing sliders to cookie notices.'} link={'See what’s new'} onaction={(e) => log('Opened the announcement')} ondismiss={(e) => log('Dismissed')} />
