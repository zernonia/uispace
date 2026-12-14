// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMemberList, type MemberListElement } from '@registry/web/member-list'
import { log } from '../../components/web/log'
import { members } from '../items'

export function mount(root: HTMLElement) {
  defineMemberList()

  const el = document.createElement('us-member-list') as MemberListElement
  const apply = () => {
    el.members = members.slice(0, 2)
  }
  apply()

  el.addEventListener('rolechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.id} is now ${e.role}`)
  })
  el.addEventListener('remove', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Removed ${e.id}`)
  })
  root.append(el)
}
