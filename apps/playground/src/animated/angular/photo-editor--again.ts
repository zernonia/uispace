// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PhotoEditor } from '@registry/angular/photo-editor'
import { useLog } from '../../components/angular/log'
import { editorPhoto, savedPhoto, lakePhoto, lakeEdits } from '../items'

@Component({
  selector: 'demo-photo-editor--again',
  imports: [PhotoEditor],
  template: `
    <us-photo-editor [image]="lakePhoto" [alt]="'A desk by the window'" [maxSize]="2400" [doneLabel]="'Done'" [edits]="lakeEdits" [tab]="'draw'" (save)="onSave($event)"></us-photo-editor>
  `,
})
export class Example {
  protected readonly editorPhoto = editorPhoto
  protected readonly savedPhoto = savedPhoto
  protected readonly lakePhoto = lakePhoto
  protected readonly lakeEdits = lakeEdits
  protected readonly log = useLog()
  protected onSave(e: any) {
    this.log(savedPhoto(e))
  }
}
