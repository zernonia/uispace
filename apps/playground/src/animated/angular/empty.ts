// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Empty } from '@registry/angular/empty'

@Component({
  selector: 'demo-empty',
  imports: [Empty],
  template: `
    <us-empty><span>Start one and it will show up here.</span><svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7l9-4 9 4-9 4-9-4z"></path><path d="M3 12l9 4 9-4M3 17l9 4 9-4"></path></svg><span slot="title">No projects yet</span><button slot="actions" data-slot="button" type="button">Create project</button></us-empty>
  `,
})
export class Example {

}
