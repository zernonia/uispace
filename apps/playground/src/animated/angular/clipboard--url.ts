// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Clipboard } from '@registry/angular/clipboard'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-clipboard--url',
  imports: [Clipboard],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Install</small><b>Add uispace to a React app</b>
      <us-clipboard [value]="'https://uispace.dev'" (copied)="onCopied($event)"></us-clipboard>
      <p class="scene-hint">Then import the theme once in your entry file.</p>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onCopied(e: any) {
    this.log(`Copied “${e.value}”`)
  }
}
