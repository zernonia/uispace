// Generated from registry/footer-newsletter/footer-newsletter.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer led by a newsletter sign-up that shakes on a bad address and thanks you on a good one, then link columns and a back-to-top button.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFooterNewsletter, type FooterColumn } from '@uispace/core/blocks/footer-newsletter'

@Component({
  selector: 'us-footer-newsletter',
  host: { style: 'display: contents' },
  template: `
    <footer data-slot="footer-newsletter" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="footer-newsletter-signup">
        <div>
          <h2>{{ state().heading }}</h2>
          @if (state().text) {
            <p>{{ state().text }}</p>
          }
        </div>
        @if (!state().done) {
          <form data-slot="footer-newsletter-form" novalidate>
            <input type="email" name="email" autocomplete="email" aria-label="Email address" [attr.placeholder]="state().placeholder" [attr.aria-invalid]="state().error ? 'true' : undefined" />
            <button type="submit" data-slot="button" data-variant="solid">Subscribe</button>
            <small aria-live="polite">{{ state().error }}</small>
          </form>
        } @else {
          <p data-slot="footer-newsletter-thanks" role="status">
            <i aria-hidden="true"></i>
            Thanks! Check your inbox to confirm.
          </p>
        }
      </div>
      <div data-slot="footer-newsletter-links">
        <div data-slot="footer-newsletter-brand">
          <p>
            <i aria-hidden="true">{{ state().mark }}</i>
            <b>{{ state().brand }}</b>
          </p>
          <p>{{ state().tagline }}</p>
        </div>
        @for (c of state().columns; track c.id) {
          <nav [attr.aria-label]="c.title" [style.--i]="c.i">
            <h3>{{ c.title }}</h3>
            <ul>
              @for (l of c.links; track l.id) {
                <li>
                  <button type="button" (click)="controller.navigate(l.t)">{{ l.t }}</button>
                </li>
              }
            </ul>
          </nav>
        }
      </div>
      <div data-slot="footer-newsletter-bottom">
        <small>
          © 
          {{ state().year }}

          {{ state().brand }}
          @if (state().note) {
            <span> · {{ state().note }}</span>
          }
        </small>
        <button type="button" data-slot="footer-newsletter-top" (click)="controller.top()">Back to top<i aria-hidden="true"></i></button>
      </div>
    </footer>
  `,
})
export class FooterNewsletter {
  readonly brand = input.required<string>()
  readonly tagline = input<string>()
  readonly columns = input.required<FooterColumn[]>()
  readonly note = input<string>()
  readonly heading = input<string>()
  readonly text = input<string>()
  readonly placeholder = input<string>()
  readonly subscribe = output<{ email: string }>()
  readonly navigate = output<{ label: string }>()
  /** The class on <us-footer-newsletter>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFooterNewsletter({
    brand: undefined as unknown as string,
    tagline: undefined,
    columns: [] as FooterColumn[],
    note: undefined,
    heading: undefined,
    text: undefined,
    placeholder: undefined,
    onSubscribe: (event) => this.subscribe.emit(event),
    onNavigate: (event) => this.navigate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setTagline(this.tagline()))
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="footer-newsletter"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'footer-newsletter', controller: this.controller, agent: {'actions':{'navigate':'Follow a footer link: pass its label.','top':'Scroll back to the top of the page.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
