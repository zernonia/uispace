<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsBilling from '@registry/svelte/settings-billing.svelte'
  import { useLog } from '../../components/svelte/log'
  import { billingPlans, invoices } from '../items'

  const log = useLog()

</script>

<SettingsBilling plans={billingPlans} plan={'pro'} card={{ brand: 'Visa', last4: '4417', expires: '08/28' }} invoices={invoices} renews={'Jan 9, 2027'} onchangeplan={(e) => log(`Switched to ${e.id}`)} ondownload={(e) => log(`Downloading ${e.id}`)} />
