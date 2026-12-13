import { Component } from '@angular/core'
import { createToastStore } from '@uispace/core/toaster'
import { Toaster } from '@registry/angular/toaster'
import { nextToast } from '../items'

@Component({
  imports: [Toaster],
  template: `
    <div class="toast-demo">
      <div data-slot="controls"><button type="button" (click)="store.toast(nextToast())">Show a toast</button></div>
      <us-toaster [store]="store" />
    </div>
  `,
})
export class Example {
  protected readonly store = createToastStore()
  protected readonly nextToast = nextToast
}
