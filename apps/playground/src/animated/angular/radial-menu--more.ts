// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RadialMenu } from '@registry/angular/radial-menu'
import { useLog } from '../../components/angular/log'
import { actions, actionsMore } from '../items'

@Component({
  selector: 'demo-radial-menu--more',
  imports: [RadialMenu],
  template: `
    <div class="demo-scene scene-canvas">
      <p class="scene-hint">Press + for quick actions</p>
      <uv-radial-menu [items]="actionsMore" (select)="onSelect($event)"></uv-radial-menu>
    </div>
  `,
})
export class Example {
  protected readonly actions = actions
  protected readonly actionsMore = actionsMore
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`${e.item.label}`)
  }
}
