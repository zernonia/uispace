// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TeamGrid } from '@registry/angular/team-grid'
import { teamMembers } from '../items'

@Component({
  selector: 'demo-team-grid',
  imports: [TeamGrid],
  template: `
    <uv-team-grid [title]="'Meet the team'" [subtitle]="'A small team that sweats the details.'" [members]="teamMembers"></uv-team-grid>
  `,
})
export class Example {
  protected readonly teamMembers = teamMembers
}
