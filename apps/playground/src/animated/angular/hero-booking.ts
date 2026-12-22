// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroBooking } from '@registry/angular/hero-booking'
import { useLog } from '../../components/angular/log'
import { surfPhoto, surfChoices, surfDays } from '../items'

@Component({
  selector: 'demo-hero-booking',
  imports: [HeroBooking],
  template: `
    <us-hero-booking [heading]="'Stand up on your first morning'" [subheading]="'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'" [image]="surfPhoto" [alt]="'Three surfers riding the same small green wave'" [ink]="'dark'" [note]="'4.9 from 1,280 first-timers'" [choices]="surfChoices" [choicesLabel]="'Who’s surfing?'" [days]="surfDays" [daysLabel]="'Which morning?'" [currency]="'EUR'" [done]="'{what}, {when}. We’re holding your board.'" (book)="onBook($event)"></us-hero-booking>
  `,
})
export class Example {
  protected readonly surfPhoto = surfPhoto
  protected readonly surfChoices = surfChoices
  protected readonly surfDays = surfDays
  protected readonly log = useLog()
  protected onBook(e: any) {
    this.log(`Booked ${e.choice} on ${e.day}`)
  }
}
