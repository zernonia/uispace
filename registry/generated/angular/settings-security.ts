// Generated from registry/settings-security/settings-security.spec.mjs: edit the spec, then run `pnpm generate`.
// Security settings: a new password (Save waits for a strong one), an authenticator QR code and sign-in preferences.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsSecurity, type SettingsGroup } from '@uispace/core/blocks/settings-security'
import { PasswordStrength } from './password-strength'
import { QrCode } from './qr-code'
import { SettingsList } from './settings-list'

@Component({
  selector: 'us-settings-security',
  imports: [PasswordStrength, QrCode, SettingsList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-security" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="settings-security-grid">
        <div data-slot="settings-security-password">
          <us-password-strength label="New password" (score)="controller.score($event.score, $event.strong, $event.value)"></us-password-strength>
          <div data-slot="block-actions">
            <small>{{ state().hint }}</small>
            <button type="button" data-slot="button" data-variant="solid" [disabled]="!state().strong" [attr.data-saved]="state().saved ? '' : undefined" (click)="controller.save()">{{ state().saveLabel }}</button>
          </div>
        </div>
        @if (state().otp) {
          <article data-slot="block-panel" data-panel="twofactor" data-agent-secret>
            <header data-slot="block-panel-head"><h3>Authenticator app</h3></header>
            <us-qr-code label="Scan to add the account" [value]="state().otp"></us-qr-code>
            <p data-slot="block-note">{{ state().account }}</p>
          </article>
        }
        <us-settings-list [groups]="state().groups"></us-settings-list>
      </div>
    </section>
  `,
})
export class SettingsSecurity {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly groups = input.required<SettingsGroup[]>()
  readonly issuer = input<string>()
  readonly account = input<string>()
  readonly secret = input<string>()
  readonly save = output<{ password: string; score: number }>()
  /** The class on <us-settings-security>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsSecurity({
    heading: undefined,
    subheading: undefined,
    groups: [] as SettingsGroup[],
    issuer: undefined,
    account: undefined,
    secret: undefined,
    onSave: (event) => this.save.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGroups(this.groups()))
    effect(() => this.controller.setIssuer(this.issuer()))
    effect(() => this.controller.setAccount(this.account()))
    effect(() => this.controller.setSecret(this.secret()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-security"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-security', controller: this.controller, agent: {'actions':{'save':'Save the new password. It must be strong first.'},'secret':['otp']} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
