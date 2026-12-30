// Generated from registry/file-manager/file-manager.spec.mjs: edit the spec, then run `pnpm generate`.
// A file manager: the tree, details of the file picked, and an upload area whose files join an Uploads folder.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFileManager, type FileNode, type SendFile } from '@uispace/core/blocks/file-manager'
import { FileTree } from './file-tree'
import { DataList } from './data-list'
import { FileUpload } from './file-upload'

@Component({
  selector: 'us-file-manager',
  imports: [FileTree, DataList, FileUpload],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="file-manager" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="file-manager-grid">
        <article data-slot="block-panel" data-panel="files">
          <header data-slot="block-panel-head">
            <h3>Files</h3>
            <span data-slot="block-note">{{ state().count }}</span>
          </header>
          <us-file-tree [items]="state().files" (select)="controller.select($event.id, $event.path)"></us-file-tree>
        </article>
        <div data-slot="file-manager-side">
          <article data-slot="block-panel" data-panel="details">
            <header data-slot="block-panel-head"><h3>Details</h3></header>
            @if (state().picked) {
              <us-data-list [items]="state().details"></us-data-list>
            } @else {
              <p data-slot="block-note">Pick a file to see its details.</p>
            }
          </article>
          <article data-slot="block-panel" data-panel="upload">
            <header data-slot="block-panel-head"><h3>Upload</h3></header>
            <us-file-upload hint="Anything up to 10 MB" [send]="state().send" (add)="controller.added($event.file)" (upload)="controller.upload($event)"></us-file-upload>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class FileManager {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly files = input.required<FileNode[]>()
  readonly send = input<SendFile>()
  readonly add = output<{ file: File }>()
  readonly upload = output<{ name: string; file: File; result: unknown }>()
  readonly open = output<{ id: string; path: string }>()
  /** The class on <us-file-manager>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFileManager({
    heading: undefined,
    subheading: undefined,
    files: [] as FileNode[],
    send: undefined,
    onAdd: (event) => this.add.emit(event),
    onUpload: (event) => this.upload.emit(event),
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setFiles(this.files()))
    effect(() => this.controller.setSend(this.send()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="file-manager"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'file-manager', controller: this.controller, agent: {'actions':{'select':'Show a file’s details: pass its id and its path.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
