// Generated from registry/dev-explorer/dev-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code explorer: a file tree beside the open file, with its path as a breadcrumb.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDevExplorer, type FileNode } from '@uiverse/core/blocks/dev-explorer'
import { FileTree } from './file-tree'
import { Breadcrumb } from './breadcrumb'
import { CodeBlock } from './code-block'

@Component({
  selector: 'uv-dev-explorer',
  imports: [NgTemplateOutlet, FileTree, Breadcrumb, CodeBlock],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dev-explorer" data-block [attr.data-visible]="state().visible ? '' : undefined">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dev-explorer-grid">
        <article data-slot="block-panel" data-panel="files">
          <header data-slot="block-panel-head"><h3>Files</h3></header>
          <uv-file-tree [items]="state().files" (select)="controller.select($event.id, $event.path)"></uv-file-tree>
        </article>
        <article data-slot="block-panel" data-panel="code">
          <header data-slot="block-panel-head"><h3>{{ state().filename }}</h3></header>
          <uv-breadcrumb [items]="state().crumbs"></uv-breadcrumb>
          <uv-code-block [code]="state().code" [filename]="state().filename"></uv-code-block>
        </article>
      </div>
    </section>
  `,
})
export class DevExplorer {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly files = input.required<FileNode[]>()
  readonly contents = input.required<Record<string, string>>()
  readonly open = input<string>()
  readonly select = output<{ id: string; path: string }>()

  protected readonly controller = createDevExplorer({
    heading: undefined,
    subheading: undefined,
    files: [] as FileNode[],
    contents: undefined as unknown as Record<string, string>,
    open: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setFiles(this.files()))
    effect(() => this.controller.setContents(this.contents()))
    effect(() => this.controller.setOpen(this.open()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="dev-explorer"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
