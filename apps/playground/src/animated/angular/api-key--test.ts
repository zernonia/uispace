// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ApiKey } from '@registry/angular/api-key'
import { useLog } from '../../components/angular/log'
import { keyFromServer } from '../items'

@Component({
  selector: 'demo-api-key--test',
  imports: [ApiKey],
  template: `
    <us-api-key [value]="key()" [name]="'Test key()'" [created]="'Created today · never used'" [keyPrefix]="'sk_test_'" (rotate)="onRotate($event)" (copy)="onCopy($event)"></us-api-key>
  `,
})
export class Example {
  protected readonly keyFromServer = keyFromServer
  protected readonly key = signal('sk_test_4eC39HqLyjWDarjtT1zdp7dc')
  protected readonly log = useLog()
  protected onRotate(e: any) {
    this.key.set(keyFromServer(e.previous))
    this.log('Rolled a new key')
  }
  protected onCopy(e: any) {
    this.log('Copied the key')
  }
}
