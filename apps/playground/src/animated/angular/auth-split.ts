// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AuthSplit } from '@registry/angular/auth-split'
import { useLog } from '../../components/angular/log'
import { ledgerApp, authFace } from '../items'

@Component({
  selector: 'demo-auth-split',
  imports: [AuthSplit],
  template: `
    <us-auth-split [brand]="'Tally'" [signinTitle]="'Welcome back'" [signupTitle]="'Start your free month'" [signupText]="'No card needed.'" [providers]="['Google', 'Apple']" [app]="ledgerApp" [quote]="'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'" [author]="'Nadia Okafor'" [byline]="'Founder, Juno Ceramics'" [avatar]="authFace" (authenticate)="onAuthenticate($event)" (provider)="onProvider($event)"></us-auth-split>
  `,
})
export class Example {
  protected readonly ledgerApp = ledgerApp
  protected readonly authFace = authFace
  protected readonly log = useLog()
  protected onAuthenticate(e: any) {
    this.log(`${e.mode}: ${e.email}`)
  }
  protected onProvider(e: any) {
    this.log(`Continue with ${e.provider}`)
  }
}
