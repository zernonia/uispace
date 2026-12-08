/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ChangelogTimeline } from '@registry/react/changelog-timeline'
import { releases } from '../items'

export function Example() {
  return (
    <ChangelogTimeline title={'Changelog'} subtitle={'New components, fixes and improvements, every week.'} items={releases} />
  )
}
