// Docs: the sidebar picks a page; the breadcrumb, title, text and last-updated follow.
import { define } from '../define'
import type { SidebarGroup } from '../components/sidebar'
export type { SidebarGroup }

export interface DocPage { id: string; title: string; section: string; text: string[]; updated: string }
type Options = { heading?: string; subheading?: string; groups: SidebarGroup[]; pages: DocPage[]; page?: string; onNavigate?: (e: { id: string }) => void }

export function createDocsNavigator(options: Options) {
  let memo = { key: '', crumbs: [] as { id: string; label: string }[], text: [] as { id: string; t: string }[] }
  return define(options, {
    props: ['heading', 'subheading', 'groups', 'pages', 'page'],
    local: { page: '' },
    reveal: 0.15,
    view: (p, l) => {
      const pages = p.pages ?? []
      const cur = pages.find((x) => x.id === (l.page || p.page)) ?? pages[0]
      const key = cur?.id ?? ''
      if (memo.key !== key) memo = { key, crumbs: [{ id: 'docs', label: 'Docs' }, { id: 's', label: cur?.section ?? '' }, { id: 'p', label: cur?.title ?? '' }], text: (cur?.text ?? []).map((t, i) => ({ id: `${key}-${i}`, t })) }
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', groups: p.groups ?? [], value: cur?.id ?? '', crumbs: memo.crumbs, title: cur?.title ?? '', text: memo.text, updated: cur?.updated ?? '' }
    },
    actions: (ctx) => ({
      go(id: string) {
        if (!ctx.props().pages?.some((x) => x.id === id) || id === ctx.local().page) return
        ctx.update({ page: id })
        ctx.emit('navigate', { id })
      },
    }),
  })
}
