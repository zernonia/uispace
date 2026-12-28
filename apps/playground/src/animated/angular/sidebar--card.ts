// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Sidebar } from '@registry/angular/sidebar'
import { useLog } from '../../components/angular/log'
import { appGroups, appSpaces, appUser } from '../items'

@Component({
  selector: 'demo-sidebar--card',
  imports: [Sidebar],
  template: `
    <us-sidebar [groups]="appGroups" [value]="page()" [workspaces]="appSpaces" (valueChange)="onValueChange($event)" (workspaceChange)="onWorkspaceChange($event)" (action)="onAction($event)"></us-sidebar>
  `,
})
export class Example {
  protected readonly appGroups = appGroups
  protected readonly appSpaces = appSpaces
  protected readonly appUser = appUser
  protected readonly page = signal('Inbox')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.page.set(e.value)
    this.log(`Opened ${e.value}`)
  }
  protected onWorkspaceChange(e: any) {
    this.log(`Moved to ${e.value}`)
  }
  protected onAction(e: any) {
    this.log(`Chose ${e.value}`)
  }
}
