// Generated from registry/cookie-consent/cookie-consent.spec.mjs: edit the spec, then run `pnpm generate`.
// A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCookieConsent, type CookieKind } from '@uispace/core/blocks/cookie-consent'

@Component({
  selector: 'us-cookie-consent',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="cookie-consent" data-block data-us [attr.class]="hostClass()">
      @if (!state().decided) {
        <div data-slot="cookie-consent-card" role="region" [attr.aria-label]="state().title" [attr.data-leaving]="state().leaving ? '' : undefined" [attr.data-open]="state().open ? '' : undefined">
          <h2>{{ state().title }}</h2>
          <p>{{ state().text }}</p>
          <div data-slot="cookie-consent-choices">
            <div>
              @for (k of state().kinds; track k.id) {
                <div data-slot="cookie-consent-kind">
                  <span><strong>{{ k.label }}</strong><span>{{ k.text }}</span></span>
                  <button type="button" role="switch" data-slot="cookie-consent-switch" [attr.aria-checked]="k.on ? 'true' : 'false'" [attr.aria-disabled]="k.required ? 'true' : undefined" [attr.aria-label]="k.label" (click)="controller.flip(k.id)"><span aria-hidden="true"></span></button>
                </div>
              }
            </div>
          </div>
          <div data-slot="cookie-consent-actions">
            <button type="button" data-slot="button" data-variant="ghost" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.customize()">{{ state().open ? 'Hide choices' : 'Customize' }}</button>
            <button type="button" data-slot="button" data-variant="outline" (click)="controller.rejectAll()">Reject all</button>
            @if (state().open) {
              <button type="button" data-slot="button" data-variant="solid" (click)="controller.save()">Save choices</button>
            } @else {
              <button type="button" data-slot="button" data-variant="solid" (click)="controller.acceptAll()">Accept all</button>
            }
          </div>
        </div>
      } @else {
        <p data-slot="cookie-consent-saved" role="status">
          Your cookie choices are saved. 
          <button type="button" (click)="controller.reopen()">Change them</button>
        </p>
      }
    </section>
  `,
})
export class CookieConsent {
  readonly title = input.required<string>()
  readonly text = input.required<string>()
  readonly kinds = input.required<CookieKind[]>()
  readonly decide = output<{ accepted: string[] }>()
  /** The class on <us-cookie-consent>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCookieConsent({
    title: undefined as unknown as string,
    text: undefined as unknown as string,
    kinds: [] as CookieKind[],
    onDecide: (event) => this.decide.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setKinds(this.kinds()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="cookie-consent"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'cookie-consent', controller: this.controller, agent: {'actions':{'customize':'Open the choices per kind of cookie.','flip':'Switch one kind of cookie on or off: pass its id.','acceptAll':'Accept every cookie.','rejectAll':'Reject every optional cookie.','save':'Save the choices as they are.','reopen':'Show the notice again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
