// Generated from registry/settings-security/settings-security.spec.mjs: edit the spec, then run `pnpm generate`.
// Security settings: a new password (Save waits for a strong one), an authenticator QR code and sign-in preferences.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createSettingsSecurity, type SettingsGroup } from '@uispace/core/blocks/settings-security'
import { PasswordStrength } from './password-strength'
import { QrCode } from './qr-code'
import { SettingsList } from './settings-list'

export interface SettingsSecurityProps {
  heading?: string
  subheading?: string
  groups: SettingsGroup[]
  issuer?: string
  account?: string
  secret?: string
  onSave?: (event: { password: string; score: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SettingsSecurity(props: SettingsSecurityProps) {
  const controller = createSettingsSecurity({
    heading: props.heading,
    subheading: props.subheading,
    groups: props.groups,
    issuer: props.issuer,
    account: props.account,
    secret: props.secret,
    onSave: (event) => props.onSave?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.groups, (value) => controller.setGroups(value))
  createEffect(() => props.issuer, (value) => controller.setIssuer(value))
  createEffect(() => props.account, (value) => controller.setAccount(value))
  createEffect(() => props.secret, (value) => controller.setSecret(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-security', controller: controller, agent: {'actions':{'save':'Save the new password. It must be strong first.'},'secret':['otp']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="settings-security" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="settings-security-grid">
        <div data-slot="settings-security-password">
          <PasswordStrength label="New password" onScore={($event) => controller.score($event.score, $event.strong, $event.value)} />
          <div data-slot="block-actions">
            <small>{state().hint}</small>
            <button type="button" data-slot="button" data-variant="solid" disabled={!state().strong} data-saved={state().saved ? '' : undefined} onClick={() => controller.save()}>{state().saveLabel}</button>
          </div>
        </div>
        <Show when={state().otp}>
          <article data-slot="block-panel" data-panel="twofactor" data-agent-secret="">
            <header data-slot="block-panel-head"><h3>Authenticator app</h3></header>
            <QrCode label="Scan to add the account" value={state().otp} />
            <p data-slot="block-note">{state().account}</p>
          </article>
        </Show>
        <SettingsList groups={state().groups} />
      </div>
    </section>
  )
}
