// Generated from registry/breadcrumb/breadcrumb.spec.mjs: edit the spec, then run `pnpm generate`.
// A trail of links to the current page; long trails fold their middle into an ellipsis.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBreadcrumb, type Crumb } from '@uiverse/core/breadcrumb'

@Component({
  selector: 'uv-breadcrumb',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <nav aria-label="Breadcrumb" data-slot="breadcrumb-nav">
      <ol data-slot="breadcrumb">
        @for (crumb of state().entries; track crumb.id) {
          <li data-slot="breadcrumb-item">
            @if (crumb.ellipsis) {
              <button type="button" data-slot="breadcrumb-ellipsis" aria-label="Show the full path" (click)="controller.expand()">…</button>
            } @else {
              @if (crumb.current) {
                <span aria-current="page" data-slot="breadcrumb-page">{{ crumb.label }}</span>
              } @else {
                <a data-slot="breadcrumb-link" [attr.href]="crumb.href ?? '#'">{{ crumb.label }}</a>
              }
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class Breadcrumb {
  readonly items = input.required<Crumb[]>()
  readonly max = input<number>()

  protected readonly controller = createBreadcrumb({
    items: [] as Crumb[],
    max: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setMax(this.max()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="breadcrumb-nav"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
