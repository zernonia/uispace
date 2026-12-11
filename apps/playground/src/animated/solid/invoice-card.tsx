// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InvoiceCard } from '@registry/solid/invoice-card'
import { useLog } from '../../components/solid/log'
import { invoiceLines } from '../items'

export function Example() {
  const log = useLog()
  return (
    <InvoiceCard heading={'Invoice'} subheading={''} number={'INV-1042'} client={'Northwind Ltd'} due={'Jan 15'} lines={invoiceLines} onPaid={(e) => log(`Paid ${e.number}`)} />
  )
}
