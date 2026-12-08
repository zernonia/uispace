// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Example as B0 } from './login-card'
import { Example as B1 } from './signup-steps'
import { Example as B2 } from './not-found'
import { Example as B3 } from './cookie-consent'

@Component({
  selector: 'demo-auth-pages',
  imports: [B0, B1, B2, B3],
  template: `
    <div data-slot="template-page">
      <demo-login-card></demo-login-card>
      <demo-signup-steps></demo-signup-steps>
      <demo-not-found></demo-not-found>
      <demo-cookie-consent></demo-cookie-consent>
    </div>
  `,
})
export class Example {}
