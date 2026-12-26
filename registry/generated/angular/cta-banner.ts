// Generated from registry/cta-banner/cta-banner.spec.mjs: edit the spec, then run `pnpm generate`.
// A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCtaBanner } from '@uispace/core/blocks/cta-banner'

@Component({
  selector: 'us-cta-banner',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="cta-banner" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="cta-banner-panel">
        <h2>{{ state().title }}</h2>
        <p>{{ state().subtitle }}</p>
        <div data-slot="cta-banner-actions">
          <button type="button" data-slot="cta-banner-primary" (click)="controller.act('primary')">{{ state().primary }}</button>
          @if (state().secondary) {
            <button type="button" data-slot="cta-banner-secondary" (click)="controller.act('secondary')">{{ state().secondary }}</button>
          }
        </div>
      </div>
    </section>
  `,
})
export class CtaBanner {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  /** The class on <us-cta-banner>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCtaBanner({
    title: undefined as unknown as string,
    subtitle: undefined,
    primary: undefined,
    secondary: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="cta-banner"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'cta-banner', controller: this.controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
