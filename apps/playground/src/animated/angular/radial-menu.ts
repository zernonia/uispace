// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RadialMenu } from '@registry/angular/radial-menu'
import { useLog } from '../../components/angular/log'
import { actions } from '../items'

@Component({
  selector: 'demo-radial-menu',
  imports: [RadialMenu],
  template: `
    <uv-radial-menu [items]="actions" (select)="onSelect($event)"></uv-radial-menu>
  `,
})
export class Example {
  protected readonly actions = actions
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`${e.item.label}`)
  }
}
