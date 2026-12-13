// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TodoCheck } from '@registry/angular/todo-check'
import { useLog } from '../../components/angular/log'
import { todos } from '../items'

@Component({
  selector: 'demo-todo-check',
  imports: [TodoCheck],
  template: `
    <us-todo-check [items]="todos" (toggle)="onToggle($event)"></us-todo-check>
  `,
})
export class Example {
  protected readonly todos = todos
  protected readonly log = useLog()
  protected onToggle(e: any) {
    this.log(`${e.item.label}: ${e.done ? 'done' : 'to do'}`)
  }
}
