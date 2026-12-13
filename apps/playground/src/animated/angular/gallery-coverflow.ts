// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GalleryCoverflow } from '@registry/angular/gallery-coverflow'
import { useLog } from '../../components/angular/log'
import { galleryItems } from '../items'

@Component({
  selector: 'demo-gallery-coverflow',
  imports: [GalleryCoverflow],
  template: `
    <us-gallery-coverflow [heading]="'Field notes'" [subheading]="'A year of photographs, one place at a time.'" [items]="galleryItems" (change)="onChange($event)"></us-gallery-coverflow>
  `,
})
export class Example {
  protected readonly galleryItems = galleryItems
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`Showing ${e.id}`)
  }
}
