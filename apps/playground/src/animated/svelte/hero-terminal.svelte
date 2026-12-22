<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroTerminal from '@registry/svelte/hero-terminal.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<HeroTerminal badge={'v1.0 is out'} title={'Motion-first components for every framework'} subtitle={'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'} command={'npx uispace add pricing-toggle'} output={'Ready. Import the component and press save.'} oncopy={(e) => log(`Copied ${e.command}`)} onstart={(e) => log('Get started')} />
