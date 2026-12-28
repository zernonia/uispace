// Generated from registry/photo-sphere/photo-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// Photographs all round a globe. Flick it and it spins on; press one and it comes to the front with its name.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPhotoSphere, type SpherePhoto } from '@uispace/core/photo-sphere'

@Component({
  selector: 'us-photo-sphere',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="photo-sphere" role="group" data-us [attr.aria-label]="state().label" [attr.data-picked]="state().picked ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="photo-sphere-ball">
        @for (t of state().tiles; track t.key) {
          <button type="button" data-slot="photo-sphere-tile" [attr.data-at]="t.at" [attr.tabindex]="t.real ? 0 : -1" [attr.aria-hidden]="t.real ? undefined : 'true'" [attr.aria-label]="t.label" [attr.data-on]="t.on ? '' : undefined" (click)="controller.pick(t.id, t.at)" [style.--lon]="t.lon" [style.--lat]="t.lat">
            <img alt draggable="false" decoding="async" [attr.src]="t.image" />
          </button>
        }
      </div>
      <p data-slot="photo-sphere-label" role="status">{{ state().picked }}</p>
    </div>
  `,
})
export class PhotoSphere {
  readonly items = input.required<SpherePhoto[]>()
  readonly spin = input<number>()
  readonly label = input<string>()
  readonly select = output<{ item: SpherePhoto }>()
  /** The class on <us-photo-sphere>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPhotoSphere({
    items: [] as SpherePhoto[],
    spin: undefined,
    label: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setSpin(this.spin()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="photo-sphere"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'photo-sphere', controller: this.controller, agent: {'actions':{'pick':'Bring a photo to the front: pass its id.','clear':'Put it back.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
