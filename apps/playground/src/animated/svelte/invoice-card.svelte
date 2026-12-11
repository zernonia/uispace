<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import InvoiceCard from '@registry/svelte/invoice-card.svelte'
  import { useLog } from '../../components/svelte/log'
  import { invoiceLines } from '../items'

  const log = useLog()

</script>

<InvoiceCard heading={'Invoice'} subheading={''} number={'INV-1042'} client={'Northwind Ltd'} due={'Jan 15'} lines={invoiceLines} onpaid={(e) => log(`Paid ${e.number}`)} />
