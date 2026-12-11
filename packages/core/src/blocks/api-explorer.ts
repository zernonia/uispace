// An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.
import { define } from '../define'
import type { SelectOption } from '../components/native-select'
export type { SelectOption }

export interface Endpoint { id: string; method: string; path: string; label: string; response: unknown }
type Options = { heading?: string; subheading?: string; endpoints: Endpoint[]; base?: string; onSend?: (e: { id: string }) => void }

export function createApiExplorer(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  let memo = { key: null as unknown, options: [] as SelectOption[] }
  return define(options, {
    props: ['heading', 'subheading', 'endpoints', 'base'],
    defaults: { base: 'https://api.example.com/v1' },
    local: { id: '', loading: false, sent: '' },
    reveal: 0.15,
    view: (p, l) => {
      const eps = p.endpoints ?? []
      const e = eps.find((x) => x.id === l.id) ?? eps[0]
      if (memo.key !== eps) memo = { key: eps, options: eps.map((x) => ({ value: x.id, label: `${x.method} ${x.path}` })) }
      const sent = l.sent && l.sent === e?.id
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        options: memo.options,
        id: e?.id ?? '',
        label: e?.label ?? '',
        code: e ? `curl -X ${e.method} ${p.base}${e.path} \\\n  -H "Authorization: Bearer $TOKEN"` : '',
        response: sent ? e?.response : null,
        sent: !!sent,
        loading: l.loading,
        status: l.loading ? 'Sending…' : sent ? '200 OK · 84 ms' : 'Not sent yet',
      }
    },
    actions: (ctx) => ({
      pick(id: string) { if (id !== ctx.local().id) ctx.update({ id, sent: '' }) },
      send() {
        const id = ctx.local().id || ctx.props().endpoints?.[0]?.id || ''
        ctx.update({ loading: true, sent: '' })
        ctx.emit('send', { id })
        clearTimeout(timer)
        timer = setTimeout(() => ctx.update({ loading: false, sent: id }), matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 600)
      },
    }),
    mount: () => () => clearTimeout(timer),
  })
}
