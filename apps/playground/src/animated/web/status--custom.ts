// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatus, type StatusElement } from '@registry/web/status'
import { cycle, statuses } from '../items'

export function mount(root: HTMLElement) {
  defineStatus()
  let status = 'degraded'
  const el = document.createElement('uv-status') as StatusElement
  const apply = () => {
    el.status = status
    el.label = 'Slow API responses'
  }
  apply()

  root.append(el)
}
