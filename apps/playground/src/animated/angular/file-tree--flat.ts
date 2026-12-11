// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FileTree } from '@registry/angular/file-tree'
import { useLog } from '../../components/angular/log'
import { fileNodes } from '../items'

@Component({
  selector: 'demo-file-tree--flat',
  imports: [FileTree],
  template: `
    <uv-file-tree [items]="fileNodes.slice(2)" (select)="onSelect($event)"></uv-file-tree>
  `,
})
export class Example {
  protected readonly fileNodes = fileNodes
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Opened ${e.path}`)
  }
}
