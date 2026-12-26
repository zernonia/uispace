// Generated from registry/limelight-nav/limelight-nav.spec.mjs: edit the spec, then run `pnpm generate`.
// A bar of icon tabs with a lamp over the active one; the lamp and its cone of light glide to whichever you pick.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createLimelightNav, type LimelightItem } from '@uispace/core/limelight-nav'

@Component({
  selector: 'us-limelight-nav',
  host: { style: 'display: contents' },
  template: `
    <nav data-slot="limelight-nav" data-us [attr.class]="hostClass()">
      <span data-slot="limelight-nav-light" aria-hidden="true"></span>
      @for (tab of state().tabs; track tab.id) {
        <button type="button" data-slot="limelight-nav-tab" [attr.data-id]="tab.id" [attr.aria-label]="tab.label" [attr.aria-current]="tab.active ? 'page' : undefined" (click)="controller.select(tab.id)">
          <span data-slot="limelight-nav-icon" aria-hidden="true">{{ tab.icon }}</span>
        </button>
      }
    </nav>
  `,
})
export class LimelightNav {
  readonly items = input.required<LimelightItem[]>()
  readonly value = input<string>()
  readonly valueChange = output<{ value: string }>()
  /** The class on <us-limelight-nav>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLimelightNav({
    items: [] as LimelightItem[],
    value: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setValue(this.value()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="limelight-nav"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'limelight-nav', controller: this.controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
