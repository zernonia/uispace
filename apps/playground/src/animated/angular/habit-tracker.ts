// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HabitTracker } from '@registry/angular/habit-tracker'
import { useLog } from '../../components/angular/log'
import { habits } from '../items'

@Component({
  selector: 'demo-habit-tracker',
  imports: [HabitTracker],
  template: `
    <uv-habit-tracker [heading]="'This week'" [subheading]="'Small things, every day.'" [habits]="habits" (toggle)="onToggle($event)"></uv-habit-tracker>
  `,
})
export class Example {
  protected readonly habits = habits
  protected readonly log = useLog()
  protected onToggle(e: any) {
    this.log(`${e.id} day ${e.day}: ${e.done}`)
  }
}
