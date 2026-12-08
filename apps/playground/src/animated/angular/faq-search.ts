// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FaqSearch } from '@registry/angular/faq-search'
import { faqs } from '../items'

@Component({
  selector: 'demo-faq-search',
  imports: [FaqSearch],
  template: `
    <uv-faq-search [title]="'How can we help?'" [subtitle]="'Search the questions people ask most.'" [items]="faqs"></uv-faq-search>
  `,
})
export class Example {
  protected readonly faqs = faqs
}
