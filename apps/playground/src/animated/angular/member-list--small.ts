// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { MemberList } from '@registry/angular/member-list'
import { useLog } from '../../components/angular/log'
import { members } from '../items'

@Component({
  selector: 'demo-member-list--small',
  imports: [MemberList],
  template: `
    <uv-member-list [members]="members.slice(0, 2)" (roleChange)="onRoleChange($event)" (remove)="onRemove($event)"></uv-member-list>
  `,
})
export class Example {
  protected readonly members = members
  protected readonly log = useLog()
  protected onRoleChange(e: any) {
    this.log(`${e.id} is now ${e.role}`)
  }
  protected onRemove(e: any) {
    this.log(`Removed ${e.id}`)
  }
}
