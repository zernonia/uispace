/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SignContract } from '@registry/react/sign-contract'
import { useLog } from '../../components/react/log'
import { contractTerms } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SignContract heading={'One signature away'} subheading={''} title={'Contractor agreement — Northwind'} terms={contractTerms} onSign={(e) => log(`Signed by ${e.name}`)} />
  )
}
