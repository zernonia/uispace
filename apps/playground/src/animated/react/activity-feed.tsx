/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ActivityFeed } from '@registry/react/activity-feed'
import { useLog } from '../../components/react/log'
import { feedItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ActivityFeed heading={'What’s happening'} subheading={'Across your workspace.'} items={feedItems} onMore={(e) => log(`Showing ${e.shown}`)} />
  )
}
