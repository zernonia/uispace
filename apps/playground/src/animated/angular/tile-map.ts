// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TileMap } from '@registry/angular/tile-map'
import { useLog } from '../../components/angular/log'
import { cafes } from '../items'

@Component({
  selector: 'demo-tile-map',
  imports: [TileMap],
  template: `
    <div class="demo-scene scene-map scene-tiles">
      <us-tile-map [markers]="cafes" [selected]="'ritual'" [zoom]="12.4" (select)="onSelect($event)"></us-tile-map>
    </div>
  `,
})
export class Example {
  protected readonly cafes = cafes
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
