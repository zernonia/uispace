// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAvatarStack, type AvatarStackElement } from '@registry/web/avatar-stack'
import { people } from '../items'

export function mount(root: HTMLElement) {
  defineAvatarStack()

  const el = document.createElement('uv-avatar-stack') as AvatarStackElement
  const apply = () => {
    el.items = people
  }
  apply()

  root.append(el)
}
