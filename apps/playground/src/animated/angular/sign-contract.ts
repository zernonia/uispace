// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SignContract } from '@registry/angular/sign-contract'
import { useLog } from '../../components/angular/log'
import { contractTerms } from '../items'

@Component({
  selector: 'demo-sign-contract',
  imports: [SignContract],
  template: `
    <uv-sign-contract [heading]="'One signature away'" [subheading]="''" [title]="'Contractor agreement — Northwind'" [terms]="contractTerms" (sign)="onSign($event)"></uv-sign-contract>
  `,
})
export class Example {
  protected readonly contractTerms = contractTerms
  protected readonly log = useLog()
  protected onSign(e: any) {
    this.log(`Signed by ${e.name}`)
  }
}
