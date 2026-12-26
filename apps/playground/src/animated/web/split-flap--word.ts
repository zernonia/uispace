// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSplitFlap, type SplitFlapElement } from '@registry/web/split-flap'
import { boards, boardHello } from '../items'

export function mount(root: HTMLElement) {
  defineSplitFlap()
  let at = 0
  const el = document.createElement('us-split-flap') as SplitFlapElement
  const apply = () => {
    el.lines = boardHello
    el.label = 'Greeting'
  }
  apply()


  root.append(el)
}
