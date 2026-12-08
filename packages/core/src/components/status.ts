// Status: a live dot and a label for online, degraded, offline and maintenance states.
import { store } from '../store'

export type StatusKind = 'online' | 'degraded' | 'offline' | 'maintenance'
const LABELS: Record<StatusKind, string> = { online: 'Operational', degraded: 'Degraded', offline: 'Down', maintenance: 'Maintenance' }

export function createStatus(options: { status?: StatusKind; label?: string }) {
  let label = options.label
  const state = (status: StatusKind) => ({ status, text: label ?? LABELS[status] })
  const s = store(state(options.status ?? 'online'))
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setStatus(next: StatusKind | undefined) {
      s.set(state(next ?? 'online'))
    },
    setLabel(next: string | undefined) {
      label = next
      s.set(state(s.getState().status))
    },
    destroy() {},
  }
}
