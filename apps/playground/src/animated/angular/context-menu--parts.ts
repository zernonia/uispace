// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ContextMenuParts } from '@registry/angular/context-menu-parts'
import { useLog } from '../../components/angular/log'
import { menuItems } from '../items'

@Component({
  selector: 'demo-context-menu--parts',
  imports: [ContextMenuParts],
  template: `
    <us-context-menu-root (select)="onSelect($event)">
      <us-context-menu-target><div class="context-demo"><span class="context-demo-file">FIG</span><b>Homepage hero.fig</b><small>8.1 MB · right-click for actions</small></div></us-context-menu-target>
      <us-context-menu-content>
        <us-context-menu-item value="open">
          Open
          <us-context-menu-shortcut>⏎</us-context-menu-shortcut>
        </us-context-menu-item>
        <us-context-menu-item value="duplicate">
          Duplicate
          <us-context-menu-shortcut>⌘D</us-context-menu-shortcut>
        </us-context-menu-item>
        <us-context-menu-item value="share" [disabled]="true">Share (offline)</us-context-menu-item>
        <us-context-menu-separator></us-context-menu-separator>
        <us-context-menu-item value="delete" [danger]="true">
          Delete
          <us-context-menu-shortcut>⌫</us-context-menu-shortcut>
        </us-context-menu-item>
      </us-context-menu-content>
    </us-context-menu-root>
  `,
})
export class Example {
  protected readonly menuItems = menuItems
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Chose ${e.item.id}`)
  }
}
