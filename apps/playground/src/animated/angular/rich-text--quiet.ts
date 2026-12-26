// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RichText } from '@registry/angular/rich-text'
import { useLog } from '../../components/angular/log'
import { boatNote } from '../items'

@Component({
  selector: 'demo-rich-text--quiet',
  imports: [RichText],
  template: `
    <div data-slot="stack">
      <us-rich-text [value]="note()" [label]="'Note to passengers'" [toolbar]="false" (valueChange)="onValueChange($event)"></us-rich-text>
      <div data-slot="controls"><button type="button" (click)="note.set('')">Empty page</button><button type="button" (click)="note.set(boatNote)">The note</button></div>
    </div>
  `,
})
export class Example {
  protected readonly boatNote = boatNote
  protected readonly note = signal(boatNote)
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.note.set(e.value)
    this.log(`${e.words} words`)
  }
}
