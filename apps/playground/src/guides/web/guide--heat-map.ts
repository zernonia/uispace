import { defineHeatmapMap, type HeatmapMapElement } from '@registry/web/heatmap-map'
import { loadQuakes, magnitude } from '../shared/quakes'

export function mount(root: HTMLElement) {
  defineHeatmapMap()
  const map = document.createElement('us-heatmap-map') as HeatmapMapElement
  map.points = []
  map.label = 'Earthquakes'
  map.format = magnitude

  const box = document.createElement('div')
  box.className = 'quakes'
  box.append(map)
  root.append(box)

  loadQuakes().then(
    (all) => { map.points = all },
    (e) => {
      const error = document.createElement('p')
      error.setAttribute('role', 'alert')
      error.textContent = e.message
      box.append(error)
    },
  )
}
