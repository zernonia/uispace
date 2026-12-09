<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CtaDownload from '@registry/svelte/cta-download.svelte'
  import { useLog } from '../../components/svelte/log'
  import { platforms } from '../items'

  const log = useLog()

</script>

<CtaDownload heading={'Take uiverse offline'} subheading={'The desktop app keeps every component, block and template on your machine, with copy-paste code for all six frameworks.'} app={'uiverse for desktop'} version={'2.4'} platforms={platforms} ondownload={(e) => log(`Downloading for ${e.platform}`)} />
