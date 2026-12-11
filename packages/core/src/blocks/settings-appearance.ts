// Appearance settings: light or dark, an accent picked from the blossom, and a preview card that
// takes both as you choose.
import { define } from '../define'

type Options = { heading?: string; subheading?: string; dark?: boolean; selected?: number; onChange?: (e: { dark: boolean; accent: string }) => void }

export function createSettingsAppearance(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'dark', 'selected'],
    local: { dark: null as boolean | null, accent: '' },
    reveal: 0.15,
    view: (p, l) => {
      const dark = l.dark ?? !!p.dark
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', dark, selected: p.selected ?? 0, accent: l.accent || '#df6aa6', mode: dark ? 'Dark' : 'Light', modeText: dark ? 'Easier on the eyes at night.' : 'Crisp in daylight.' }
    },
    actions: (ctx) => {
      const emit = () => {
        const l = ctx.local()
        ctx.emit('change', { dark: l.dark ?? !!ctx.props().dark, accent: l.accent || '#df6aa6' })
      }
      return {
        mode(dark: boolean) { ctx.update({ dark }); emit() },
        accent(hex: string) { if (hex === ctx.local().accent) return; ctx.update({ accent: hex }); emit() },
      }
    },
  })
}
