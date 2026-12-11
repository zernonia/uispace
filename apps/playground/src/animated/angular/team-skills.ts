// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TeamSkills } from '@registry/angular/team-skills'
import { useLog } from '../../components/angular/log'
import { skillPeople, skillNames } from '../items'

@Component({
  selector: 'demo-team-skills',
  imports: [TeamSkills],
  template: `
    <uv-team-skills [heading]="'What the team is good at'" [subheading]="'Pick someone to compare them with the average.'" [people]="skillPeople" [skills]="skillNames" (pick)="onPick($event)"></uv-team-skills>
  `,
})
export class Example {
  protected readonly skillPeople = skillPeople
  protected readonly skillNames = skillNames
  protected readonly log = useLog()
  protected onPick(e: any) {
    this.log(`Picked ${e.id}`)
  }
}
