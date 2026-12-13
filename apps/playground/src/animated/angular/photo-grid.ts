// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PhotoGrid } from '@registry/angular/photo-grid'
import { useLog } from '../../components/angular/log'
import { zoomImage, photos } from '../items'

@Component({
  selector: 'demo-photo-grid',
  imports: [PhotoGrid],
  template: `
    <us-photo-grid [heading]="'Seven days in Morocco'" [subheading]="'A photo story.'" [cover]="zoomImage" [coverAlt]="'A spice stall in the souk'" [photos]="photos" [story]="'Marrakesh, early morning: the souk before the crowds. Hover the photo to look closer.'" (open)="onOpen($event)"></us-photo-grid>
  `,
})
export class Example {
  protected readonly zoomImage = zoomImage
  protected readonly photos = photos
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
