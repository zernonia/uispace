<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CaseStudy from '@registry/svelte/case-study.svelte'
  import { useLog } from '../../components/svelte/log'
  import { caseMetrics } from '../items'

  const log = useLog()

</script>

<CaseStudy company={'Northwind'} quote={'We rebuilt our onboarding with uiverse in a sprint. The motion is what people mention first, and it shipped to our React app and our Vue admin from the same code.'} author={'Ada Lovelace'} byline={'Head of Product, Northwind'} metrics={caseMetrics} hue={160} onread={(e) => log('Read the story')} />
