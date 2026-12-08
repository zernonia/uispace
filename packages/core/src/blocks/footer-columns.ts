// Footer: the brand and a line about it, columns of links, and a bottom row with the legal
// line and social links.
import { createView } from '../components/view'

export interface FooterColumn { id: string; title: string; links: string[] }

export function createFooterColumns(options: { brand: string; tagline?: string; columns: FooterColumn[]; legal?: string }) {
  return createView<{ brand: string; tagline?: string; columns: FooterColumn[]; legal?: string }>({ brand: options.brand, tagline: options.tagline ?? '', columns: options.columns ?? [], legal: options.legal ?? '' })
}
