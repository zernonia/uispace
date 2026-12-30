// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file goes up with its own progress bar and ends in a tick.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'

@Component({
  selector: 'us-file-upload',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="file-upload" data-us [attr.class]="hostClass()">
      <div data-slot="file-upload-zone" [attr.data-over]="state().over ? '' : undefined">
        <span data-slot="file-upload-icon" aria-hidden="true"></span>
        <p data-slot="file-upload-prompt">
          <b>Drop files here</b>
          <span>or</span>
          <button type="button" data-slot="file-upload-browse" (click)="controller.browse()">browse</button>
        </p>
        <small>{{ state().hint }}</small>
        <input type="file" multiple hidden data-slot="file-upload-input" tabindex="-1" [attr.accept]="state().accept" />
      </div>
      @if (state().any) {
        <ul data-slot="file-upload-list" aria-live="polite">
          @for (f of state().files; track f.id) {
            <li data-slot="file-upload-file" [attr.data-status]="f.status" [style.--pct]="f.pct" [style.--i]="f.i">
              <span data-slot="file-upload-glyph" aria-hidden="true"></span>
              <span data-slot="file-upload-name">
                <b>{{ f.name }}</b>
                <small>{{ f.size }} · {{ f.note }}</small>
              </span>
              <span data-slot="file-upload-bar" aria-hidden="true"></span>
              <button type="button" data-slot="file-upload-remove" aria-label="Remove" (click)="controller.remove(f.id)">×</button>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class FileUpload {
  readonly accept = input<string>()
  readonly maxMb = input<number>()
  readonly hint = input<string>()
  readonly send = input<SendFile>()
  readonly add = output<{ file: File }>()
  readonly upload = output<{ name: string; file: File; result: unknown }>()
  /** The class on <us-file-upload>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFileUpload({
    accept: undefined,
    maxMb: undefined,
    hint: undefined,
    send: undefined,
    onAdd: (event) => this.add.emit(event),
    onUpload: (event) => this.upload.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setAccept(this.accept()))
    effect(() => this.controller.setMaxMb(this.maxMb()))
    effect(() => this.controller.setHint(this.hint()))
    effect(() => this.controller.setSend(this.send()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="file-upload"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'file-upload', controller: this.controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
