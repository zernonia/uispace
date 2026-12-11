// Developer settings: the API key (rotating it updates the example request), usage against the
// plan, and a first request to copy.
import { define } from '../define'
import type { Usage } from '../components/usage-meter'
export type { Usage }

type Options = { heading?: string; subheading?: string; apiKey: string; usage: Usage[]; endpoint?: string; plan?: string; onRotate?: (e: { value: string }) => void }

export function createSettingsDeveloper(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'apiKey', 'usage', 'endpoint', 'plan'],
    defaults: { endpoint: 'https://api.example.com/v1/projects', plan: 'Pro plan' },
    local: { key: '' },
    reveal: 0.15,
    view: (p, l) => {
      const key = l.key || p.apiKey || ''
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        key,
        usage: p.usage ?? [],
        plan: p.plan ?? '',
        code: `curl ${p.endpoint} \\\n  -H "Authorization: Bearer ${key}" \\\n  -H "Accept: application/json"`,
      }
    },
    actions: (ctx) => ({
      rotate(value: string) {
        ctx.update({ key: value })
        ctx.emit('rotate', { value })
      },
    }),
  })
}
