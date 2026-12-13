// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AppLauncher } from '@registry/angular/app-launcher'
import { useLog } from '../../components/angular/log'
import { apps, actions } from '../items'

@Component({
  selector: 'demo-app-launcher',
  imports: [AppLauncher],
  template: `
    <us-app-launcher [heading]="'Your desktop'" [subheading]="'Open an app from the dock.'" [apps]="apps" [actions]="actions" (open)="onOpen($event)"></us-app-launcher>
  `,
})
export class Example {
  protected readonly apps = apps
  protected readonly actions = actions
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
