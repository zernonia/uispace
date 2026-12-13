import { Component } from '@angular/core'
import { Lightbox } from '@registry/angular/lightbox'
import { useLog } from '../../components/angular/log'
import { photos } from '../items'

@Component({
  imports: [Lightbox],
  template: `<us-lightbox [items]="photos" (openChange)="log(($event.open ? 'Opened ' : 'Closed ') + $event.item.title)" />`,
})
export class Example {
  protected readonly photos = photos
  protected readonly log = useLog()
}
