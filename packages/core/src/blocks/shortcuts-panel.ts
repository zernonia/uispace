// Keyboard shortcuts, searchable, with a Mac / Windows switch that rewrites the keys.
import { define } from '../define'
import type { ShortcutGroup } from '../components/shortcut-list'
import type { ToggleOption } from '../components/toggle-group'
export type { ShortcutGroup, ToggleOption }

type Options = { heading?: string; subheading?: string; groups: ShortcutGroup[]; platform?: 'mac' | 'windows'; onPlatformChange?: (e: { platform: string }) => void }

const PC: Record<string, string> = { '⌘': 'Ctrl', '⌥': 'Alt', '⇧': 'Shift', '⌃': 'Ctrl' }

const PLATFORMS: ToggleOption[] = [{ value: 'mac', label: 'macOS' }, { value: 'windows', label: 'Windows' }]
const MAC = ['mac']
const WIN = ['windows']

export function createShortcutsPanel(options: Options) {
  let memo = { key: '', groups: [] as ShortcutGroup[] }
  return define(options, {
    props: ['heading', 'subheading', 'groups', 'platform'],
    defaults: { platform: 'mac' },
    local: { platform: '' },
    reveal: 0.15,
    view: (p, l) => {
      const platform = l.platform || p.platform || 'mac'
      const key = `${platform}|${(p.groups ?? []).length}`
      if (memo.key !== key) memo = { key, groups: platform === 'mac' ? (p.groups ?? []) : (p.groups ?? []).map((g) => ({ ...g, items: g.items.map((i) => ({ ...i, keys: i.keys.map((k) => PC[k] ?? k) })) })) }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        groups: memo.groups,
        platforms: PLATFORMS,
        value: platform === 'mac' ? MAC : WIN,
        hint: platform === 'mac' ? ['⌘', '/'] : ['Ctrl', '/'],
        count: `${(p.groups ?? []).reduce((a, g) => a + g.items.length, 0)} shortcuts`,
      }
    },
    actions: (ctx) => ({
      platform(v: string[]) {
        const platform = v[0]
        if (!platform || platform === (ctx.local().platform || ctx.props().platform)) return
        ctx.update({ platform })
        ctx.emit('platformChange', { platform })
      },
    }),
  })
}
