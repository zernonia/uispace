// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DevExplorer } from '@registry/angular/dev-explorer'
import { useLog } from '../../components/angular/log'
import { fileNodes, fileContents } from '../items'

@Component({
  selector: 'demo-dev-explorer',
  imports: [DevExplorer],
  template: `
    <uv-dev-explorer [heading]="'Browse the source'" [subheading]="'Pick a file to read it.'" [files]="fileNodes" [contents]="fileContents" (select)="onSelect($event)"></uv-dev-explorer>
  `,
})
export class Example {
  protected readonly fileNodes = fileNodes
  protected readonly fileContents = fileContents
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Opened ${e.path}`)
  }
}
