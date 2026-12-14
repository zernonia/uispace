// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAnimatedTooltip, type AnimatedTooltipElement } from '@registry/web/animated-tooltip'
import { tooltipPeople } from '../items'

export function mount(root: HTMLElement) {
  defineAnimatedTooltip()

  const el = document.createElement('us-animated-tooltip') as AnimatedTooltipElement
  const apply = () => {
    el.items = tooltipPeople.slice(0, 2)
  }
  apply()


  root.append(el)
}
