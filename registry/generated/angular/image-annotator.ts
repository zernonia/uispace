// Generated from registry/image-annotator/image-annotator.spec.mjs: edit the spec, then run `pnpm generate`.
// Comments pinned to a picture: press anywhere to leave one, drag it to point better, answer, and settle it when it’s dealt with. For design reviews, repairs and proofs.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createImageAnnotator, type AnnotatorPin } from '@uispace/core/image-annotator'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/angular/popover'

@Component({
  selector: 'us-image-annotator',
  imports: [Popover, PopoverContent, PopoverTrigger],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="image-annotator" data-us [attr.aria-label]="state().alt || 'Picture with comments'" [attr.data-writable]="state().writable ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="image-annotator-photo">
        <img draggable="false" [attr.src]="state().src" [attr.alt]="state().alt" />
        @for (p of state().pins; track p.id) {
          <span data-slot="image-annotator-spot" [attr.data-open]="p.open ? '' : undefined" [attr.data-resolved]="p.resolved ? '' : undefined" [attr.data-new]="p.isNew ? '' : undefined" [attr.data-moving]="p.moving ? '' : undefined" [style.--x]="p.x" [style.--y]="p.y">
            <ng-container uiPopover [open]="p.open" (openChange)="controller.setOpen(p.id, $any($event))">
              <button uiPopoverTrigger data-part="image-annotator-pin" [attr.data-pin]="p.id" [attr.aria-label]="p.label">
                @if (p.face) {
                  <img alt draggable="false" decoding="async" [attr.src]="p.face" />
                }
                <b aria-hidden="true">{{ p.n }}</b>
              </button>
              <div *uiPopoverContent="{ side: 'right', align: 'start' }" data-part="image-annotator-panel" data-us [attr.data-pin]="p.id" [attr.aria-label]="p.title">
                <header>
                  <b>{{ p.title }}</b>
                  @if (!p.isNew && state().writable) {
                    <button type="button" (click)="controller.settle(p.id)">{{ p.settle }}</button>
                  }
                </header>
                @for (x of p.notes; track x.id) {
                  <div data-slot="image-annotator-note">
                    @if (x.image) {
                      <img alt draggable="false" decoding="async" [attr.src]="x.image" />
                    } @else {
                      <i aria-hidden="true">{{ x.initial }}</i>
                    }
                    <div>
                      <span><b>{{ x.author }}</b><small>{{ x.time }}</small></span>
                      <p>{{ x.text }}</p>
                    </div>
                  </div>
                }
                @if (state().writable) {
                  <div data-slot="image-annotator-write">
                    <textarea [attr.placeholder]="p.hint" [attr.aria-label]="p.hint"></textarea>
                    <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.send(p.id)">{{ p.send }}</button>
                  </div>
                }
              </div>
            </ng-container>
          </span>
        }
      </div>
      <footer data-slot="image-annotator-foot">
        <span role="status">{{ state().count }}</span>
        @if (state().done > 0) {
          <button type="button" data-slot="image-annotator-link" [attr.aria-pressed]="state().settled ? 'true' : 'false'" (click)="controller.toggleSettled()">{{ state().doneLabel }}</button>
        }
        @if (state().writable) {
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" (click)="controller.add()">Add a comment</button>
        }
      </footer>
    </section>
  `,
})
export class ImageAnnotator {
  readonly src = input.required<string>()
  readonly pins = input.required<AnnotatorPin[]>()
  readonly me = input.required<{ name: string; image?: string }>()
  readonly alt = input<string>()
  readonly readonly = input<boolean>()
  readonly change = output<{ pins: AnnotatorPin[]; pin: AnnotatorPin; action: 'add' | 'reply' | 'move' | 'resolve' | 'reopen' }>()
  /** The class on <us-image-annotator>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createImageAnnotator({
    src: undefined as unknown as string,
    pins: [] as AnnotatorPin[],
    me: undefined as unknown as { name: string; image?: string },
    alt: undefined,
    readonly: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setPins(this.pins()))
    effect(() => this.controller.setMe(this.me()))
    effect(() => this.controller.setAlt(this.alt()))
    effect(() => this.controller.setReadonly(this.readonly()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="image-annotator"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'image-annotator', controller: this.controller, agent: {'actions':{'setOpen':'Open or close a comment: pass its id, and true or false.','settle':'Mark a comment as dealt with, or open it again: pass its id.','toggleSettled':'Show or hide the settled ones.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
