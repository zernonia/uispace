// Generated from registry/sign-contract/sign-contract.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign a contract: read the terms, sign the pad (Sign waits for a signature) and it is marked signed.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSignContract } from '@uispace/core/blocks/sign-contract'
import { Status } from './status'
import { Steps } from './steps'
import { SignaturePad } from './signature-pad'

@Component({
  selector: 'us-sign-contract',
  imports: [Status, Steps, SignaturePad],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="sign-contract" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <article data-slot="sign-contract-card">
        <header>
          <h3>{{ state().title }}</h3>
          <us-status [status]="state().status" [label]="state().statusLabel"></us-status>
        </header>
        <us-steps [items]="state().steps" [current]="state().current"></us-steps>
        <ol data-slot="sign-contract-terms">
          @for (t of state().terms; track t.id) {
            <li>{{ t.t }}</li>
          }
        </ol>
        <div data-slot="sign-contract-pad" [attr.data-signed]="state().signed ? '' : undefined">
          <us-signature-pad (change)="controller.drawn($event.empty, $event.dataUrl)"></us-signature-pad>
          <small>Sign as {{ state().signer }}</small>
        </div>
        <div data-slot="block-actions">
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Sign the contract with the signature on the pad." [disabled]="!state().canSign" (click)="controller.sign()">{{ state().signed ? 'Signed' : 'Sign' }}</button>
        </div>
      </article>
    </section>
  `,
})
export class SignContract {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly title = input.required<string>()
  readonly terms = input<string[]>()
  readonly signer = input<string>()
  readonly sign = output<{ name: string; signature: string }>()
  /** The class on <us-sign-contract>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSignContract({
    heading: undefined,
    subheading: undefined,
    title: undefined as unknown as string,
    terms: undefined,
    signer: undefined,
    onSign: (event) => this.sign.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setTerms(this.terms()))
    effect(() => this.controller.setSigner(this.signer()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sign-contract"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sign-contract', controller: this.controller, agent: {'actions':{'sign':'Sign the contract with the signature on the pad.'},'confirm':{'sign':'Sign the contract with the signature on the pad.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
