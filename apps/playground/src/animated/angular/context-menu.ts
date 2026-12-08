// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ContextMenu } from '@registry/angular/context-menu'
import { useLog } from '../../components/angular/log'
import { menuItems } from '../items'

@Component({
  selector: 'demo-context-menu',
  imports: [ContextMenu],
  template: `
    <uv-context-menu [items]="menuItems" (select)="onSelect($event)"><div class="context-demo"><span class="context-demo-file">PDF</span><b>Q3 roadmap.pdf</b><small>2.4 MB · right-click for actions</small></div></uv-context-menu>
  `,
})
export class Example {
  protected readonly menuItems = menuItems
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Chose ${e.item.label}`)
  }
}
