// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAnimatedBeam, type AnimatedBeamElement } from '@registry/web/animated-beam'
import { beamFrom, beamTo, beamFromMore } from '../items'

export function mount(root: HTMLElement) {
  defineAnimatedBeam()

  const el = document.createElement('us-animated-beam') as AnimatedBeamElement
  const apply = () => {
    el.from = beamFromMore
    el.to = beamTo
    el.hub = 'uispace'
  }
  apply()


  root.append(el)
}
