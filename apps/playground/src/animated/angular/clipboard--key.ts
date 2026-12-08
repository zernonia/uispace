// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Clipboard } from '@registry/angular/clipboard'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-clipboard--key',
  imports: [Clipboard],
  template: `
    <uv-clipboard [value]="'sk_live_7Q2K91XPv3'" (copied)="onCopied($event)"></uv-clipboard>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onCopied(e: any) {
    this.log('Key copied')
  }
}
