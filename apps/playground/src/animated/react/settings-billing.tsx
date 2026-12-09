/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsBilling } from '@registry/react/settings-billing'
import { useLog } from '../../components/react/log'
import { billingPlans, invoices } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsBilling plans={billingPlans} plan={'pro'} card={{ brand: 'Visa', last4: '4417', expires: '08/28' }} invoices={invoices} renews={'Jan 9, 2027'} onChangePlan={(e) => log(`Switched to ${e.id}`)} onDownload={(e) => log(`Downloading ${e.id}`)} />
  )
}
