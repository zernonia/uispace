// Footer: the brand and a line about it, columns of links, and a bottom row with the legal
// line and social links.
import { createView } from '../components/view'

export interface FooterColumn { id: string; title: string; links: string[] }

const NETWORKS = ['GitHub', 'X', 'YouTube']

export function createFooterColumns(options: { brand: string; tagline?: string; columns: FooterColumn[]; legal?: string; social?: string[] }) {
  const view = createView<{ brand: string; tagline?: string; columns: FooterColumn[]; legal?: string; social: string[] }>({ brand: options.brand, tagline: options.tagline ?? '', columns: options.columns ?? [], legal: options.legal ?? '', social: options.social ?? NETWORKS })
  return { ...view, setSocial: (v: string[] | undefined) => view.setSocial(v ?? NETWORKS) }
}
