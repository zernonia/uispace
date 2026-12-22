<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroAnswer from '@registry/svelte/hero-answer.svelte'
  import { useLog } from '../../components/svelte/log'
  import { answerQuestions } from '../items'

  const log = useLog()

</script>

<HeroAnswer heading={'Research that cites its sources'} subheading={'Every sentence links to the line it came from. Point at a number and check.'} primary={'Ask your own question'} note={'Five reports a month, free.'} questions={answerQuestions} onaction={(e) => log(`Clicked ${e.action}`)} onsource={(e) => log(`Source ${e.id}`)} />
