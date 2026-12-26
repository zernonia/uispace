// Generated from registry/footer-columns/footer-columns.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer with the brand and a line about it, columns of links, and a bottom row with the legal line and social links.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFooterColumns, type FooterColumn } from '@uispace/core/blocks/footer-columns'

@Component({
  selector: 'us-footer-columns',
  host: { style: 'display: contents' },
  template: `
    <footer data-slot="footer-columns" data-block data-us [attr.class]="hostClass()">
      <div data-slot="footer-columns-top">
        <div data-slot="footer-columns-brand">
          <b><i aria-hidden="true"></i>{{ state().brand }}</b>
          <p>{{ state().tagline }}</p>
        </div>
        @for (c of state().columns; track c.id) {
          <nav data-slot="footer-columns-column" [attr.aria-label]="c.title">
            <h3>{{ c.title }}</h3>
            <ul>
              @for (l of c.links; track l) {
                <li>
                  <a [attr.href]="'#' + l.toLowerCase().replace(/\s+/g, '-')">{{ l }}</a>
                </li>
              }
            </ul>
          </nav>
        }
      </div>
      <div data-slot="footer-columns-bottom">
        <small>{{ state().legal }}</small>
        <span data-slot="footer-columns-social">
          @for (n of state().social; track n) {
            <a [attr.href]="'#' + n.toLowerCase()" [attr.aria-label]="n" [attr.data-icon]="n.toLowerCase()"></a>
          }
        </span>
      </div>
    </footer>
  `,
})
export class FooterColumns {
  readonly brand = input.required<string>()
  readonly tagline = input<string>()
  readonly columns = input.required<FooterColumn[]>()
  readonly legal = input<string>()
  readonly social = input<string[]>()

  /** The class on <us-footer-columns>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFooterColumns({
    brand: undefined as unknown as string,
    tagline: undefined,
    columns: [] as FooterColumn[],
    legal: undefined,
    social: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setTagline(this.tagline()))
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setLegal(this.legal()))
    effect(() => this.controller.setSocial(this.social()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="footer-columns"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'footer-columns', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
