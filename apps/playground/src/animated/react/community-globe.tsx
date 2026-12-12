/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CommunityGlobe } from '@registry/react/community-globe'
import { useLog } from '../../components/react/log'
import { worldAtlas, communityMembers } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CommunityGlobe heading={'Our community'} subheading={'Members everywhere, and who is up right now.'} geo={worldAtlas} members={communityMembers} onSelect={(e) => log(`Facing ${e.id}`)} />
  )
}
