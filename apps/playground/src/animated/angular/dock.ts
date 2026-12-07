import { Component } from '@angular/core'
import { Dock } from '@registry/angular/dock'
import { useLog } from '../../components/angular/log'
import { apps } from '../items'

@Component({
  imports: [Dock],
  template: `<uv-dock [items]="apps" (select)="log('Opened ' + $event.item.label)" />`,
})
export class Example {
  protected readonly apps = apps
  protected readonly log = useLog()
}
