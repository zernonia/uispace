// Generated from registry/photo-pile/photo-pile.spec.mjs: edit the spec, then run `pnpm generate`.
// Prints scattered on a table. Pick one up, throw it and it slides to a stop; one press lays them all out in rows.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPhotoPile, type PilePhoto } from '@uispace/core/photo-pile'

@Component({
  selector: 'us-photo-pile',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="photo-pile" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <div data-slot="photo-pile-table">
        @for (p of state().photos; track p.id) {
          <figure data-slot="photo-pile-print" tabindex="0" role="group" [attr.data-id]="p.id" [attr.aria-label]="p.label" [style.--i]="p.i">
            <img draggable="false" decoding="async" [attr.src]="p.image" [attr.alt]="p.alt" />
            @if (p.caption) {
              <figcaption aria-hidden="true">{{ p.caption }}</figcaption>
            }
          </figure>
        }
      </div>
      <button type="button" data-slot="photo-pile-tidy" (click)="controller.toggle()">{{ state().tidy ? 'Scatter' : 'Tidy up' }}</button>
    </section>
  `,
})
export class PhotoPile {
  readonly photos = input.required<PilePhoto[]>()
  readonly label = input<string>()
  readonly pick = output<{ id: string }>()
  /** The class on <us-photo-pile>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPhotoPile({
    photos: [] as PilePhoto[],
    label: undefined,
    onPick: (event) => this.pick.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPhotos(this.photos()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="photo-pile"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'photo-pile', controller: this.controller, agent: {'actions':{'toggle':'Lay the photos out in rows, or scatter them.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
