// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePuzzleCube, type PuzzleCubeElement } from '@registry-pro/web/puzzle-cube'

export function mount(root: HTMLElement) {
  definePuzzleCube()

  const el = document.createElement('us-puzzle-cube') as PuzzleCubeElement
  el.innerHTML = "<strong class=\"pro-label\">Twist it</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
