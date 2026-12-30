// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ApiKey } from '@registry/angular/api-key'
import { useLog } from '../../components/angular/log'
import { keyFromServer } from '../items'

@Component({
  selector: 'demo-api-key',
  imports: [ApiKey],
  template: `
    <us-api-key [value]="key()" [name]="'Production key()'" [created]="'Created 12 Mar 2026 · used 2 minutes ago'" (rotate)="onRotate($event)" (copy)="onCopy($event)"></us-api-key>
  `,
})
export class Example {
  protected readonly keyFromServer = keyFromServer
  protected readonly key = signal('sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ')
  protected readonly log = useLog()
  protected onRotate(e: any) {
    this.key.set(keyFromServer(e.previous))
    this.log('Rolled a new key')
  }
  protected onCopy(e: any) {
    this.log('Copied the key')
  }
}
