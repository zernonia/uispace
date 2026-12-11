// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SignContract } from '@registry/solid/sign-contract'
import { useLog } from '../../components/solid/log'
import { contractTerms } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SignContract heading={'One signature away'} subheading={''} title={'Contractor agreement — Northwind'} terms={contractTerms} onSign={(e) => log(`Signed by ${e.name}`)} />
  )
}
