// Security settings: a new password (Save waits for a strong one, and hands it over), an authenticator
// QR code for the secret your server made for this account, and sign-in preferences.
import { define } from '../define'
import type { SettingsGroup } from '../components/settings-list'
export type { SettingsGroup }

type Options = { heading?: string; subheading?: string; groups: SettingsGroup[]; issuer?: string; account?: string; secret?: string; onSave?: (e: { password: string; score: number }) => void }

/** What the QR code says: the address an authenticator app reads. */
const otpAddress = (secret: string, issuer: string, account: string) =>
  `otpauth://totp/${[issuer, account].filter(Boolean).map(encodeURIComponent).join(':')}?secret=${encodeURIComponent(secret.replace(/\s/g, ''))}${issuer ? `&issuer=${encodeURIComponent(issuer)}` : ''}`

export function createSettingsSecurity(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'groups', 'issuer', 'account', 'secret'],
    local: { password: '', score: 0, strong: false, saved: false },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      groups: p.groups ?? [],
      strong: l.strong,
      saveLabel: l.saved ? 'Saved' : 'Save password',
      saved: l.saved,
      hint: l.strong ? 'Strong enough to save.' : 'Save opens up once the password is strong.',
      otp: p.secret ? otpAddress(p.secret, p.issuer ?? '', p.account ?? '') : '',
      account: p.account ?? '',
    }),
    actions: (ctx) => ({
      score(score: number, strong: boolean, password: string) { ctx.update({ score, strong, password, saved: false }) },
      save() {
        if (!ctx.local().strong) return
        ctx.update({ saved: true })
        ctx.emit('save', { password: ctx.local().password, score: ctx.local().score })
      },
    }),
  })
}
