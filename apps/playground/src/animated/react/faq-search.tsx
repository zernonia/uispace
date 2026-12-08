/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FaqSearch } from '@registry/react/faq-search'
import { faqs } from '../items'

export function Example() {
  return (
    <FaqSearch title={'How can we help?'} subtitle={'Search the questions people ask most.'} items={faqs} />
  )
}
