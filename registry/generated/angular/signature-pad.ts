// Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.

import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, output, signal } from '@angular/core'
import { createSignaturePad } from '@uispace/core/signature-pad'

@Component({
  selector: 'us-signature-pad',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="signature-pad" data-us [attr.data-empty-pad]="state().empty ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="signature-pad-surface" role="img" [attr.aria-label]="state().empty ? 'Signature, empty' : 'Signature'">
        <canvas data-slot="signature-pad-canvas" aria-hidden="true"></canvas>
      </div>
      @if (state().empty) {
        <span data-slot="signature-pad-hint" aria-hidden="true">Sign here</span>
      }
      <span data-slot="signature-pad-line" aria-hidden="true"></span>
      <div data-slot="signature-pad-actions">
        <button type="button" data-slot="signature-pad-undo" [disabled]="state().empty" (click)="controller.undo()">Undo</button>
        <button type="button" data-slot="signature-pad-clear" [disabled]="state().empty" (click)="controller.clear()">Clear</button>
      </div>
    </div>
  `,
})
export class SignaturePad {

  readonly change = output<{ empty: boolean; dataUrl: string }>()
  /** The class on <us-signature-pad>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSignaturePad({

    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="signature-pad"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'signature-pad', controller: this.controller, agent: {'actions':{'undo':'Take back the last stroke.','clear':'Clear the signature.','toDataURL':'Read the signature as a PNG data URL.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
