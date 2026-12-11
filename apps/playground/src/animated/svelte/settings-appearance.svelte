<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsAppearance from '@registry/svelte/settings-appearance.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<SettingsAppearance heading={'Appearance'} subheading={'Pick a mode and an accent; the preview follows.'} onchange={(e) => log(`${e.dark ? "Dark" : "Light"}, ${e.accent}`)} />
