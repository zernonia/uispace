// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ContactForm } from '@registry/angular/contact-form'
import { useLog } from '../../components/angular/log'
import { contactDetails } from '../items'

@Component({
  selector: 'demo-contact-form',
  imports: [ContactForm],
  template: `
    <uv-contact-form [title]="'Talk to us'" [subtitle]="'Questions about Pro, licences or a custom component? We’re happy to help.'" [details]="contactDetails" (send)="onSend($event)"></uv-contact-form>
  `,
})
export class Example {
  protected readonly contactDetails = contactDetails
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Sent by ${e.name}`)
  }
}
