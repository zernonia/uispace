import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import PasswordStrength from '../password-strength/password-strength.spec.mjs'
import QrCode from '../qr-code/qr-code.spec.mjs'
import SettingsList from '../settings-list/settings-list.spec.mjs'

export default defineComponent({
  name: 'SettingsSecurity',
  slug: 'settings-security',
  block: 'Settings',
  description: 'Security settings: a new password (Save waits for a strong one), an authenticator QR code and sign-in preferences.',
  controller: { create: 'createSettingsSecurity', from: '@uispace/core/blocks/settings-security', types: ['SettingsGroup'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'groups', type: 'SettingsGroup[]', sync: 'setGroups' },
    { name: 'issuer', type: 'string', sync: 'setIssuer', optional: true },
    { name: 'account', type: 'string', sync: 'setAccount', optional: true },
    // The authenticator secret (base32) your server made for this account. No secret, no QR code.
    { name: 'secret', type: 'string', sync: 'setSecret', optional: true },
  ],
  events: [
    { name: 'save', type: '{ password: string; score: number }', option: 'onSave' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      save: 'Save the new password. It must be strong first.',
    },
    // Never read out to an agent.
    secret: ['otp'],
  },
  mount: 'root',
  template: section('settings-security', [
    head(),
    el('div', { 'data-slot': 'settings-security-grid' }, [
      el('div', { 'data-slot': 'settings-security-password' }, [
        use(PasswordStrength, { label: 'New password', '@score': 'controller.score($event.score, $event.strong, $event.value)' }),
        el('div', { 'data-slot': 'block-actions' }, [
          el('small', {}, [text('state.hint')]),
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.strong', ':data-saved': "state.saved ? '' : undefined", '@click': 'controller.save()' }, [text('state.saveLabel')]),
        ]),
      ]),
      when('state.otp', panel('twofactor', 'Authenticator app', [use(QrCode, { ':value': 'state.otp', label: 'Scan to add the account' }), el('p', { 'data-slot': 'block-note' }, [text('state.account')])], { props: { 'data-agent-secret': '' } })),
      use(SettingsList, { ':groups': 'state.groups' }),
    ]),
  ]),
  demo: { imports: ['securityGroups', 'demoSecret'], props: { heading: "'Security'", subheading: "'Keep the account yours.'", groups: 'securityGroups', issuer: "'uispace'", account: "'ada@northwind.io'", secret: 'demoSecret' }, events: { save: '`Saved (score ${e.score})`' } },
})
