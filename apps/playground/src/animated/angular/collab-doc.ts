// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CollabDoc } from '@registry/angular/collab-doc'
import { useLog } from '../../components/angular/log'
import { boardPeople, reactions, thread, docBody } from '../items'

@Component({
  selector: 'demo-collab-doc',
  imports: [CollabDoc],
  template: `
    <us-collab-doc [heading]="'Write together'" [subheading]="'Click the title to rename it.'" [title]="'Launch plan: uispace 1.0'" [editors]="boardPeople" [reactions]="reactions" [comments]="thread" [body]="docBody" (rename)="onRename($event)"></us-collab-doc>
  `,
})
export class Example {
  protected readonly boardPeople = boardPeople
  protected readonly reactions = reactions
  protected readonly thread = thread
  protected readonly docBody = docBody
  protected readonly log = useLog()
  protected onRename(e: any) {
    this.log(`Renamed to ${e.title}`)
  }
}
