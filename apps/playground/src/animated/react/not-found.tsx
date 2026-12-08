/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { NotFound } from '@registry/react/not-found'
import { useLog } from '../../components/react/log'
import { lostLinks } from '../items'

export function Example() {
  const log = useLog()
  return (
    <NotFound title={'This page drifted off'} subtitle={'The link may be old, or the page moved. Try a search, or start from one of these.'} links={lostLinks} onFind={(e) => log(`Searched ${e.query}`)} onNavigate={(e) => log(`Went to ${e.id}`)} />
  )
}
