// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ImageAnnotator } from '@registry/angular/image-annotator'
import { useLog } from '../../components/angular/log'
import { deskPhoto, deskPins, annotatorMe } from '../items'

@Component({
  selector: 'demo-image-annotator--readonly',
  imports: [ImageAnnotator],
  template: `
    <us-image-annotator [src]="deskPhoto" [pins]="deskPins" [me]="annotatorMe" [alt]="'A desk by the window, before the shoot'" [readonly]="true" (change)="onChange($event)"></us-image-annotator>
  `,
})
export class Example {
  protected readonly deskPhoto = deskPhoto
  protected readonly deskPins = deskPins
  protected readonly annotatorMe = annotatorMe
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.action}: ${e.pin.notes.at(-1)?.text ?? ""}`)
  }
}
