// Security settings: a new password (Save waits for a strong one), an authenticator QR code, and
// sign-in preferences.
import { define } from '../define'
import type { SettingsGroup } from '../components/settings-list'
export type { SettingsGroup }

type Options = { heading?: string; subheading?: string; groups: SettingsGroup[]; issuer?: string; account?: string; onSave?: (e: { score: number }) => void }

export function createSettingsSecurity(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'groups', 'issuer', 'account'],
    defaults: { issuer: 'uispace', account: 'ada@northwind.io' },
    local: { score: 0, strong: false, saved: false },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      groups: p.groups ?? [],
      strong: l.strong,
      saveLabel: l.saved ? 'Saved' : 'Save password',
      saved: l.saved,
      hint: l.strong ? 'Strong enough to save.' : 'Save opens up once the password is strong.',
      otp: `otpauth://totp/${encodeURIComponent(p.issuer ?? '')}:${encodeURIComponent(p.account ?? '')}?secret=JBSWY3DPEHPK3PXP&issuer=${encodeURIComponent(p.issuer ?? '')}`,
      account: p.account ?? '',
    }),
    actions: (ctx) => ({
      score(score: number, strong: boolean) { ctx.update({ score, strong, saved: false }) },
      save() {
        if (!ctx.local().strong) return
        ctx.update({ saved: true })
        ctx.emit('save', { score: ctx.local().score })
      },
    }),
  })
}
