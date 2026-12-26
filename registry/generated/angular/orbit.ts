// Generated from registry/orbit/orbit.spec.mjs: edit the spec, then run `pnpm generate`.
// People, logos or tools circling a centre on their rings. They slow to a stop under the pointer, so any of them can be read and pressed.
// Content: children of <us-orbit>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createOrbit, type OrbitItem } from '@uispace/core/orbit'

@Component({
  selector: 'us-orbit',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="orbit" role="group" data-us [attr.aria-label]="state().label" [attr.data-reading]="state().on ? '' : undefined" [attr.class]="hostClass()">
      @for (g of state().rings; track g.id) {
        <span data-slot="orbit-ring" aria-hidden="true" [style.--r]="g.r"></span>
      }
      <div data-slot="orbit-centre">
        <ng-content>

        </ng-content>
      </div>
      @for (x of state().items; track x.id) {
        <button type="button" data-slot="orbit-item" [attr.data-id]="x.id" [attr.data-on]="x.on ? '' : undefined" [attr.aria-label]="x.label" (click)="controller.pick(x.id)" [style.--at]="x.at" [style.--r]="x.r" [style.--dir]="x.dir" [style.--i]="x.i" [style.--tint]="x.color">
          <span data-slot="orbit-face">
            @if (x.image) {
              <img alt draggable="false" decoding="async" [attr.src]="x.image" />
            } @else {
              <i aria-hidden="true">{{ x.icon }}</i>
            }
          </span>
          <span data-slot="orbit-card" aria-hidden="true">
            <b>{{ x.label }}</b>
            @if (x.text) {
              <small>{{ x.text }}</small>
            }
          </span>
        </button>
      }
    </div>
  `,
})
export class Orbit {
  readonly items = input.required<OrbitItem[]>()
  readonly seconds = input<number>()
  readonly rings = input<number>()
  readonly label = input<string>()
  readonly select = output<{ item: OrbitItem }>()
  /** The class on <us-orbit>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOrbit({
    items: [] as OrbitItem[],
    seconds: undefined,
    rings: undefined,
    label: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setSeconds(this.seconds()))
    effect(() => this.controller.setRings(this.rings()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="orbit"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'orbit', controller: this.controller, agent: {'actions':{'pick':'Choose one: pass its id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
