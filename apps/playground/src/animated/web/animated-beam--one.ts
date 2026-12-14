// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAnimatedBeam, type AnimatedBeamElement } from '@registry/web/animated-beam'
import { beamFrom, beamTo } from '../items'

export function mount(root: HTMLElement) {
  defineAnimatedBeam()

  const el = document.createElement('us-animated-beam') as AnimatedBeamElement
  const apply = () => {
    el.from = beamFrom.slice(0, 1)
    el.to = beamTo
    el.hub = 'core'
  }
  apply()


  root.append(el)
}
