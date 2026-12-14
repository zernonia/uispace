// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTimer, type TimerElement } from '@registry/web/timer'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineTimer()

  const el = document.createElement('us-timer') as TimerElement
  const apply = () => {
    el.duration = 1500
  }
  apply()

  el.addEventListener('complete', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.duration}s are up`)
  })
  root.append(el)
}
