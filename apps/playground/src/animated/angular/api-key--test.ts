// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ApiKey } from '@registry/angular/api-key'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-api-key--test',
  imports: [ApiKey],
  template: `
    <us-api-key [value]="'sk_test_4eC39HqLyjWDarjtT1zdp7dc'" [name]="'Test key'" [created]="'Created today · never used'" [keyPrefix]="'sk_test_'" (rotate)="onRotate($event)" (copy)="onCopy($event)"></us-api-key>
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
