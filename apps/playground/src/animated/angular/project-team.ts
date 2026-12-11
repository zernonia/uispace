// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ProjectTeam } from '@registry/angular/project-team'
import { projects, tooltipPeople } from '../items'

@Component({
  selector: 'demo-project-team',
  imports: [ProjectTeam],
  template: `
    <uv-project-team [heading]="'Made by people'" [subheading]="'Hover the work, hover the faces.'" [projects]="projects" [people]="tooltipPeople" [note]="'A small studio. We design, build and ship the motion ourselves.'"></uv-project-team>
  `,
})
export class Example {
  protected readonly projects = projects
  protected readonly tooltipPeople = tooltipPeople
}
