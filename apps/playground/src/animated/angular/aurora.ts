import { Component } from '@angular/core'
import { Aurora } from '@registry/angular/aurora'

@Component({
  imports: [Aurora],
  template: `
    <us-aurora>
      <h3 class="aurora-title">Ship motion everywhere</h3>
      <p class="aurora-copy">One component, six frameworks.</p>
    </us-aurora>
  `,
})
export class Example {}
