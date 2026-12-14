// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCommunityGlobe, type CommunityGlobeElement } from '@registry/web/community-globe'
import { log } from '../../components/web/log'
import { worldAtlas, communityMembers } from '../items'

export function mount(root: HTMLElement) {
  defineCommunityGlobe()

  const el = document.createElement('us-community-globe') as CommunityGlobeElement
  const apply = () => {
    el.heading = 'Our community'
    el.subheading = 'Members everywhere, and who is up right now.'
    el.geo = worldAtlas
    el.members = communityMembers
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Facing ${e.id}`)
  })
  root.append(el)
}
