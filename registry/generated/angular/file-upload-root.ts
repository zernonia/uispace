// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The file upload as parts: holds the files and their uploads, hands over each one (`add`) and reports each one sent (`upload`). Without a Dropzone, files can be dropped anywhere inside it.
// Content: children of <us-file-upload-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'

@Component({
  selector: 'us-file-upload-root',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="file-upload" data-us [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
      <input type="file" multiple hidden data-slot="file-upload-input" tabindex="-1" [attr.accept]="state().accept" />
    </div>
  `,
})
export class FileUploadRoot {
  readonly accept = input<string>()
  readonly maxMb = input<number>()
  readonly hint = input<string>()
  readonly send = input<SendFile>()
  readonly add = output<{ file: File }>()
  readonly upload = output<{ name: string; file: File; result: unknown }>()
  /** The class on <us-file-upload-root>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  /** Shared with the parts inside. */
  readonly controller = createFileUpload({
    accept: undefined,
    maxMb: undefined,
    hint: undefined,
    send: undefined,
    onAdd: (event) => this.add.emit(event),
    onUpload: (event) => this.upload.emit(event),
  })
  readonly state = signal(this.controller.getState())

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
