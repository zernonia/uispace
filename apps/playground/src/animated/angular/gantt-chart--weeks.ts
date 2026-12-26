// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { GanttChart } from '@registry/angular/gantt-chart'
import { useLog } from '../../components/angular/log'
import { kioskPlan } from '../items'

@Component({
  selector: 'demo-gantt-chart--weeks',
  imports: [GanttChart],
  template: `
    <div data-slot="stack">
      <us-gantt-chart [tasks]="tasks()" [label]="'Ferry kiosk'" [today]="'2027-03-10'" [scale]="'week'" (tasksChange)="onTasksChange($event)" (pick)="onPick($event)"></us-gantt-chart>
      <div data-slot="controls"><button type="button" (click)="tasks.set(kioskPlan)">Start over</button></div>
    </div>
  `,
})
export class Example {
  protected readonly kioskPlan = kioskPlan
  protected readonly tasks = signal(kioskPlan)
  protected readonly log = useLog()
  protected onTasksChange(e: any) {
    this.tasks.set(e.tasks)
    this.log(`${e.task.label}: ${e.change}${e.moved.length ? `, ${e.moved.length} moved along` : ''}`)
  }
  protected onPick(e: any) {
    this.log(`${e.task.label}`)
  }
}
