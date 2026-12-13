// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TeamMembers } from '@registry/angular/team-members'
import { teamPeople } from '../items'

@Component({
  selector: 'demo-team-members',
  imports: [TeamMembers],
  template: `
    <us-team-members [heading]="'The people behind the motion'" [subheading]="'Tap a card to meet them.'" [people]="teamPeople"></us-team-members>
  `,
})
export class Example {
  protected readonly teamPeople = teamPeople
}
