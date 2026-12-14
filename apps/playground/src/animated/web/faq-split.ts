// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFaqSplit, type FaqSplitElement } from '@registry/web/faq-split'
import { faqs } from '../items'

export function mount(root: HTMLElement) {
  defineFaqSplit()

  const el = document.createElement('us-faq-split') as FaqSplitElement
  const apply = () => {
    el.title = 'Questions, answered'
    el.subtitle = 'Can’t find what you need? Write to us and a person will reply.'
    el.items = faqs
  }
  apply()


  root.append(el)
}
