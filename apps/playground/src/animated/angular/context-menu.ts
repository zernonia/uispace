// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ContextMenu } from '@registry/angular/context-menu'
import { useLog } from '../../components/angular/log'
import { menuItems } from '../items'

@Component({
  selector: 'demo-context-menu',
  imports: [ContextMenu],
  template: `
    <uv-context-menu [items]="menuItems" (select)="onSelect($event)"><div class="context-demo">Right-click here</div></uv-context-menu>
  `,
})
export class Example {
  protected readonly menuItems = menuItems
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Chose ${e.item.label}`)
  }
}
