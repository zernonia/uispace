// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InlineCitation } from '@registry/angular/inline-citation'
import { useLog } from '../../components/angular/log'
import { citedText, citedSources } from '../items'

@Component({
  selector: 'demo-inline-citation',
  imports: [InlineCitation],
  template: `
    <div class="demo-scene scene-chatlog">
      <p class="scene-ask">Why do cats purr?</p>
      <us-inline-citation [text]="citedText" [sources]="citedSources" (open)="onOpen($event)"></us-inline-citation>
    </div>
  `,
})
export class Example {
  protected readonly citedText = citedText
  protected readonly citedSources = citedSources
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opening source ${e.index + 1}`)
  }
}
