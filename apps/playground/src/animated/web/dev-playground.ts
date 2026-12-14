// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDevPlayground, type DevPlaygroundElement } from '@registry/web/dev-playground'
import { log } from '../../components/web/log'
import { codeSample, terminalLines } from '../items'

export function mount(root: HTMLElement) {
  defineDevPlayground()

  const el = document.createElement('us-dev-playground') as DevPlaygroundElement
  const apply = () => {
    el.heading = 'Try it'
    el.subheading = 'Edit nothing, press Run, watch it build.'
    el.code = codeSample
    el.filename = 'Trips.tsx'
    el.output = terminalLines
  }
  apply()

  el.addEventListener('run', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Run ${e.runs}`)
  })
  root.append(el)
}
