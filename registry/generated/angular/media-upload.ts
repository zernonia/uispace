// Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// Drop, paste or choose photos, films and papers. Each one shows at once, is checked and made smaller, goes up a few at a time, and can be put in order, edited, stopped or tried again.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createMediaUpload, type MediaFile, type SendFile } from '@uispace/core/media-upload'
import { PhotoEditor } from './photo-editor'

@Component({
  selector: 'us-media-upload',
  imports: [PhotoEditor],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="media-upload" data-us [attr.aria-label]="state().prompt" [attr.data-layout]="state().layout" [attr.data-over]="state().over ? '' : undefined" [attr.data-near]="state().near ? '' : undefined" [attr.data-some]="state().some ? '' : undefined" [attr.data-one]="state().many ? undefined : ''" [attr.class]="hostClass()">
      <input type="file" data-slot="media-upload-input" tabindex="-1" aria-hidden="true" [attr.accept]="state().accept || undefined" [multiple]="state().many" />
      @if (state().field) {
        <input type="file" data-slot="media-upload-value" tabindex="-1" aria-hidden="true" [attr.name]="state().field" [multiple]="state().many" />
      }
      @if (!state().full) {
        <button type="button" data-slot="media-upload-browse" (click)="controller.browse()">
          <span data-slot="media-upload-pile" aria-hidden="true">
            <i></i>
            <i></i>
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                <path d="M12 15V4"></path>
                <path d="m7.5 8.5 4.5-4.5 4.5 4.5"></path>
                <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"></path>
              </svg>
            </i>
          </span>
          <span data-slot="media-upload-words">
            <b>{{ state().prompt }}</b>
            <small>{{ state().hint }}</small>
          </span>
          <span data-slot="media-upload-choose" aria-hidden="true">Choose</span>
        </button>
      }
      @if (state().some) {
        <ol data-slot="media-upload-files">
          @for (f of state().files; track f.id) {
            <li data-slot="media-upload-item" [attr.data-id]="f.id" [attr.data-held]="f.held ? '' : undefined">
              <div data-slot="media-upload-card" tabindex="0" role="group" [attr.aria-label]="f.said" [attr.data-status]="f.status" [attr.data-movable]="f.movable ? '' : undefined" [style.--p]="f.p">
                <div data-slot="media-upload-picture">
                  @if (f.photo) {
                    <img alt draggable="false" decoding="async" [attr.src]="f.url" />
                  }
                  @if (f.film) {
                    <video preload="metadata" aria-hidden="true" [attr.src]="f.url"></video>
                  }
                  @if (!f.photo && !f.film) {
                    <span data-slot="media-upload-paper">{{ f.kind }}</span>
                  }
                  @if (f.film) {
                    <i data-slot="media-upload-film" aria-hidden="true">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M7 4v16l13-8Z"></path></svg>
                    </i>
                  }
                  @if (f.busy) {
                    <svg data-slot="media-upload-ring" viewBox="0 0 36 36" aria-hidden="true">
                      <circle cx="18" cy="18" r="14"></circle>
                      <circle cx="18" cy="18" r="14" pathLength="1"></circle>
                    </svg>
                  }
                  @if (f.status === 'done') {
                    <i data-slot="media-upload-tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>
                    </i>
                  }
                </div>
                <div data-slot="media-upload-about"><b>{{ f.name }}</b><small>{{ f.note }}</small></div>
                <div data-slot="media-upload-actions">
                  @if (f.canRetry) {
                    <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.retryLabel" (click)="controller.retry(f.id)">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                        <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                        <path d="M21 3v5h-5"></path>
                        <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                        <path d="M3 21v-5h5"></path>
                      </svg>
                    </button>
                  }
                  @if (f.canEdit) {
                    <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.editLabel" (click)="controller.edit(f.id)">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                        <path d="M12 20h9"></path>
                        <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                      </svg>
                    </button>
                  }
                  <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.removeLabel" (click)="controller.remove(f.id)">
                    <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                  </button>
                </div>
              </div>
            </li>
          }
        </ol>
      }
      @if (state().start) {
        <button type="button" data-slot="button" data-variant="solid" (click)="controller.start()">{{ state().start }}</button>
      }
      <span data-slot="sr-only" role="status">{{ state().said }}</span>
      @if (state().editing) {
        <div data-slot="media-upload-editor" data-us role="dialog" aria-modal="true" [attr.aria-label]="state().editLabel">
          <us-photo-editor doneLabel="Use it" [image]="state().editUrl" [alt]="state().editName" [closable]="true" [maxSize]="state().editSize" (save)="controller.edited($event)" (dismiss)="controller.closeEditor()"></us-photo-editor>
        </div>
      }
    </section>
  `,
})
export class MediaUpload {
  readonly files = input<MediaFile[]>()
  readonly send = input<SendFile>()
  readonly accept = input<string>()
  readonly maxMb = input<number>()
  readonly maxFiles = input<number>()
  readonly minSide = input<number>()
  readonly shrinkTo = input<number>()
  readonly layout = input<'grid' | 'list'>()
  readonly editable = input<boolean>()
  readonly manual = input<boolean>()
  readonly name = input<string>()
  readonly prompt = input<string>()
  readonly hint = input<string>()
  readonly filesChange = output<{ files: MediaFile[] }>()
  readonly uploaded = output<{ file: MediaFile; result: unknown }>()
  /** The class on <us-media-upload>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMediaUpload({
    files: undefined,
    send: undefined,
    accept: undefined,
    maxMb: undefined,
    maxFiles: undefined,
    minSide: undefined,
    shrinkTo: undefined,
    layout: undefined,
    editable: undefined,
    manual: undefined,
    name: undefined,
    prompt: undefined,
    hint: undefined,
    onChange: (event) => this.filesChange.emit(event),
    onUploaded: (event) => this.uploaded.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setFiles(this.files()))
    effect(() => this.controller.setSend(this.send()))
    effect(() => this.controller.setAccept(this.accept()))
    effect(() => this.controller.setMaxMb(this.maxMb()))
    effect(() => this.controller.setMaxFiles(this.maxFiles()))
    effect(() => this.controller.setMinSide(this.minSide()))
    effect(() => this.controller.setShrinkTo(this.shrinkTo()))
    effect(() => this.controller.setLayout(this.layout()))
    effect(() => this.controller.setEditable(this.editable()))
    effect(() => this.controller.setManual(this.manual()))
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setPrompt(this.prompt()))
    effect(() => this.controller.setHint(this.hint()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="media-upload"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'media-upload', controller: this.controller, agent: {'actions':{'start':'Send the files that are waiting.','remove':'Take a file out: pass its id.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
