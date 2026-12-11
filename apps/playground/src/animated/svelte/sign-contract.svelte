<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SignContract from '@registry/svelte/sign-contract.svelte'
  import { useLog } from '../../components/svelte/log'
  import { contractTerms } from '../items'

  const log = useLog()

</script>

<SignContract heading={'One signature away'} subheading={''} title={'Contractor agreement — Northwind'} terms={contractTerms} onsign={(e) => log(`Signed by ${e.name}`)} />
