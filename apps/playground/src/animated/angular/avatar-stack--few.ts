// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AvatarStack } from '@registry/angular/avatar-stack'
import { people } from '../items'

@Component({
  selector: 'demo-avatar-stack--few',
  imports: [AvatarStack],
  template: `
    <uv-avatar-stack [items]="people" [max]="3"></uv-avatar-stack>
  `,
})
export class Example {
  protected readonly people = people
}
