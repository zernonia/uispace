// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PhotoEditor } from '@registry/angular/photo-editor'
import { useLog } from '../../components/angular/log'
import { editorPhoto, savedPhoto } from '../items'

@Component({
  selector: 'demo-photo-editor',
  imports: [PhotoEditor],
  template: `
    <us-photo-editor [image]="editorPhoto" [alt]="'Sea stacks off a black beach'" [maxSize]="2400" [doneLabel]="'Done'" (save)="onSave($event)"></us-photo-editor>
  `,
})
export class Example {
  protected readonly editorPhoto = editorPhoto
  protected readonly savedPhoto = savedPhoto
  protected readonly log = useLog()
  protected onSave(e: any) {
    this.log(savedPhoto(e))
  }
}
