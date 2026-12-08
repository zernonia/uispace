// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LimelightNav } from '@registry/angular/limelight-nav'
import { useLog } from '../../components/angular/log'
import { limelightItems } from '../items'

@Component({
  selector: 'demo-limelight-nav--second',
  imports: [LimelightNav],
  template: `
    <uv-limelight-nav [items]="limelightItems" [value]="'likes'" (valueChange)="onValueChange($event)"></uv-limelight-nav>
  `,
})
export class Example {
  protected readonly limelightItems = limelightItems
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Went to ${e.value}`)
  }
}
