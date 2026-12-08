// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Clipboard } from '@registry/angular/clipboard'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-clipboard',
  imports: [Clipboard],
  template: `
    <uv-clipboard [value]="'pnpm add @uiverse/react'" (copied)="onCopied($event)"></uv-clipboard>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onCopied(e: any) {
    this.log(`Copied “${e.value}”`)
  }
}
