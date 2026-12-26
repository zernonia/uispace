// Generated from registry/skeleton/skeleton.spec.mjs: edit the spec, then run `pnpm generate`.
// A shimmering placeholder shaped like what is loading; the real content fades in when it arrives.
// Content: children of <us-skeleton>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSkeleton } from '@uispace/core/skeleton'

@Component({
  selector: 'us-skeleton',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="skeleton-block" data-us [attr.aria-busy]="state().loading ? 'true' : 'false'" [attr.class]="hostClass()">
      @if (state().loading) {
        <div data-slot="skeleton-placeholder" aria-hidden="true">
          @if (state().avatar) {
            <span data-slot="skeleton" data-shape="circle"></span>
          }
          <div data-slot="skeleton-lines">
            @for (bar of state().bars; track bar.id) {
              <span data-slot="skeleton" [style.--skeleton-width]="bar.width"></span>
            }
          </div>
        </div>
      } @else {
        <div data-slot="skeleton-content">
          <ng-content>

          </ng-content>
        </div>
      }
    </div>
  `,
})
export class Skeleton {
  readonly loading = input<boolean>()
  readonly lines = input<number>()
  readonly avatar = input<boolean>()

  /** The class on <us-skeleton>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSkeleton({
    loading: undefined,
    lines: undefined,
    avatar: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLoading(this.loading()))
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setAvatar(this.avatar()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="skeleton-block"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'skeleton', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
