// Generated from registry/file-tree/file-tree.spec.mjs: edit the spec, then run `pnpm generate`.
// Folders and files; folders open with a smooth reveal, arrow keys move and open, Enter picks a file.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFileTree, type FileNode } from '@uiverse/core/file-tree'

@Component({
  selector: 'uv-file-tree',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div role="tree" aria-label="Files" data-slot="file-tree">
      @for (row of state().rows; track row.id) {
        <button type="button" role="treeitem" data-slot="file-tree-row" [attr.data-id]="row.id" [attr.data-kind]="row.folder ? 'folder' : 'file'" [attr.data-ext]="row.ext" [attr.aria-expanded]="row.folder ? (row.open ? 'true' : 'false') : undefined" [attr.aria-selected]="row.selected ? 'true' : 'false'" [attr.tabindex]="row.tabindex" (click)="controller.choose(row.id)" [style.--depth]="row.depth">
          <span data-slot="file-tree-icon" aria-hidden="true"></span>
          <span data-slot="file-tree-name">{{ row.name }}</span>
        </button>
      }
    </div>
  `,
})
export class FileTree {
  readonly items = input.required<FileNode[]>()
  readonly select = output<{ id: string; path: string }>()

  protected readonly controller = createFileTree({
    items: [] as FileNode[],
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="file-tree"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
