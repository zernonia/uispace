// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ApiKey } from '@registry/angular/api-key'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-api-key',
  imports: [ApiKey],
  template: `
    <uv-api-key [value]="'sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ'" [name]="'Production key'" [created]="'Created 12 Mar 2026 · used 2 minutes ago'" (rotate)="onRotate($event)" (copy)="onCopy($event)"></uv-api-key>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onRotate(e: any) {
    this.log('Rolled a new key')
  }
  protected onCopy(e: any) {
    this.log('Copied the key')
  }
}
