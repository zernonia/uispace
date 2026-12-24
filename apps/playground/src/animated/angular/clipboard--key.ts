// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Clipboard } from '@registry/angular/clipboard'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-clipboard--key',
  imports: [Clipboard],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">API key</small><b>Your secret key</b>
      <us-clipboard [value]="'sk_live_7Q2K91XPv3'" (copied)="onCopied($event)"></us-clipboard>
      <p class="scene-hint">Keep it on the server.</p>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onCopied(e: any) {
    this.log('Key copied')
  }
}
