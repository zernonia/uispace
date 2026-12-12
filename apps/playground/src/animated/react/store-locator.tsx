/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { StoreLocator } from '@registry/react/store-locator'
import { useLog } from '../../components/react/log'
import { coffeeStores } from '../items'

export function Example() {
  const log = useLog()
  return (
    <StoreLocator heading={'Find a café'} subheading={'Seven roasters across the city: search, or pick one on the map.'} stores={coffeeStores} onSelect={(e) => log(`Store: ${e.id}`)} />
  )
}
