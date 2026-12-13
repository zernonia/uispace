// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LoginCard } from '@registry/angular/login-card'
import { useLog } from '../../components/angular/log'
import { loginProviders } from '../items'

@Component({
  selector: 'demo-login-card',
  imports: [LoginCard],
  template: `
    <us-login-card [providers]="loginProviders" (login)="onLogin($event)" (provider)="onProvider($event)"></us-login-card>
  `,
})
export class Example {
  protected readonly loginProviders = loginProviders
  protected readonly log = useLog()
  protected onLogin(e: any) {
    this.log(`Signing in ${e.email}`)
  }
  protected onProvider(e: any) {
    this.log(`Continue with ${e.provider}`)
  }
}
