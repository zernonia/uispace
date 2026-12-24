// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSparkline, type SparklineElement } from '@registry/web/sparkline'
import { sparkSets } from '../items'

export function mount(root: HTMLElement) {
  defineSparkline()

  const el = document.createElement('us-sparkline') as SparklineElement
  const apply = () => {
    el.data = sparkSets[2]
    el.label = 'Response time'
    el.tone = 'neutral'
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-kpi"
  scene.innerHTML = "<span class=\"scene-who\"><small>Response time</small><b class=\"scene-big\">200 ms</b><em class=\"scene-delta\" data-flat=\"\">Steady</em></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
