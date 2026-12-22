/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroIssue } from '@registry/react/hero-issue'
import { useLog } from '../../components/react/log'
import { issuePages } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroIssue heading={'Cities, told by the people awake in them'} subheading={'A printed quarterly of long stories and photographs. Pull a page and look inside.'} primary={'Subscribe'} note={'Four issues a year. No adverts.'} masthead={'Inkwell'} issue={'Issue 24: Night shifts'} pages={issuePages} onAction={(e) => log(`Clicked ${e.action}`)} onTurn={(e) => log(`Page ${e.page}`)} />
  )
}
