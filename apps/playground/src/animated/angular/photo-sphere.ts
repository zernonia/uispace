// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PhotoSphere } from '@registry/angular/photo-sphere'
import { useLog } from '../../components/angular/log'
import { worldPhotos } from '../items'

@Component({
  selector: 'demo-photo-sphere',
  imports: [PhotoSphere],
  template: `
    <us-photo-sphere [items]="worldPhotos" [label]="'Places we went'" (select)="onSelect($event)"></us-photo-sphere>
  `,
})
export class Example {
  protected readonly worldPhotos = worldPhotos
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(e.item.label)
  }
}
