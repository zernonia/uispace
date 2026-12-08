// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FaqSplit } from '@registry/angular/faq-split'
import { faqs } from '../items'

@Component({
  selector: 'demo-faq-split',
  imports: [FaqSplit],
  template: `
    <uv-faq-split [title]="'Questions, answered'" [subtitle]="'Can’t find what you need? Write to us and a person will reply.'" [items]="faqs"></uv-faq-split>
  `,
})
export class Example {
  protected readonly faqs = faqs
}
