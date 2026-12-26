'use client'
// Generated from registry/settings-security/settings-security.spec.mjs: edit the spec, then run `pnpm generate`.
// Security settings: a new password (Save waits for a strong one), an authenticator QR code and sign-in preferences.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  onSave?: (event: { score: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SettingsSecurity(props: SettingsSecurityProps) {
  const [controller] = useState(() => createSettingsSecurity({ heading: props.heading, subheading: props.subheading, groups: props.groups, issuer: props.issuer, account: props.account }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSave: props.onSave })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => controller.setIssuer(props.issuer), [controller, props.issuer])
  useEffect(() => controller.setAccount(props.account), [controller, props.account])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'settings-security', controller: controller, agent: {'actions':{'save':'Save the new password. It must be strong first.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="settings-security" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="settings-security-grid">
        <div data-slot="settings-security-password">
          <PasswordStrength label="New password" onScore={($event) => controller.score($event.score, $event.strong)} />
          <div data-slot="block-actions">
            <small>{state.hint}</small>
            <button type="button" data-slot="button" data-variant="solid" disabled={!state.strong} data-saved={state.saved ? '' : undefined} onClick={() => controller.save()}>{state.saveLabel}</button>
          </div>
        </div>
        <article data-slot="block-panel" data-panel="twofactor">
          <header data-slot="block-panel-head"><h3>Authenticator app</h3></header>
          <QrCode label="Scan to add the account" value={state.otp} />
          <p data-slot="block-note">{state.account}</p>
        </article>
        <SettingsList groups={state.groups} />
      </div>
    </section>
  )
}
