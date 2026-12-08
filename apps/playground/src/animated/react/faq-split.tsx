/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FaqSplit } from '@registry/react/faq-split'
import { faqs } from '../items'

export function Example() {
  return (
    <FaqSplit title={'Questions, answered'} subtitle={'Can’t find what you need? Write to us and a person will reply.'} items={faqs} />
  )
}
