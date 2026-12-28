import { afterNextRender, Component, signal } from '@angular/core'
import { HeatmapMap } from '@registry/angular/heatmap-map'
import { loadQuakes, magnitude } from '../shared/quakes'

@Component({
  selector: 'app-quakes',
  imports: [HeatmapMap],
  template: `
    <div class="quakes">
      <us-heatmap-map [points]="points()" label="Earthquakes" [format]="magnitude" />
      @if (error()) { <p role="alert">{{ error() }}</p> }
    </div>
  `,
})
export class Quakes {
  readonly magnitude = magnitude
  readonly points = signal<Awaited<ReturnType<typeof loadQuakes>>>([])
  readonly error = signal('')

  constructor() {
    afterNextRender(() => {
      loadQuakes().then((all) => this.points.set(all), (e) => this.error.set(e.message))
    })
  }
}
