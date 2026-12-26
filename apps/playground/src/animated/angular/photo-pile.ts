// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PhotoPile } from '@registry/angular/photo-pile'
import { useLog } from '../../components/angular/log'
import { pilePhotos } from '../items'

@Component({
  selector: 'demo-photo-pile',
  imports: [PhotoPile],
  template: `
    <us-photo-pile [photos]="pilePhotos" [label]="'Iceland, winter'" (pick)="onPick($event)"></us-photo-pile>
  `,
})
export class Example {
  protected readonly pilePhotos = pilePhotos
  protected readonly log = useLog()
  protected onPick(e: any) {
    this.log(`Picked up ${e.id}`)
  }
}
