// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFaqSearch, type FaqSearchElement } from '@registry/web/faq-search'
import { faqs } from '../items'

export function mount(root: HTMLElement) {
  defineFaqSearch()

  const el = document.createElement('us-faq-search') as FaqSearchElement
  const apply = () => {
    el.title = 'How can we help?'
    el.subtitle = 'Search the questions people ask most.'
    el.items = faqs
  }
  apply()


  root.append(el)
}
