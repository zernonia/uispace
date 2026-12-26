// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SeatPicker } from '@registry/angular/seat-picker'
import { useLog } from '../../components/angular/log'
import { cinemaRows, cinemaKinds, cinemaTaken } from '../items'

@Component({
  selector: 'demo-seat-picker',
  imports: [SeatPicker],
  template: `
    <us-seat-picker [heading]="'Saturday, 20:30'" [subheading]="'The Lighthouse Keeper, screen two. Subtitled.'" [rows]="cinemaRows" [kinds]="cinemaKinds" [taken]="cinemaTaken" [currency]="'EUR'" [stage]="'Screen'" [cta]="'Book these seats'" (change)="onChange($event)" (book)="onBook($event)"></us-seat-picker>
  `,
})
export class Example {
  protected readonly cinemaRows = cinemaRows
  protected readonly cinemaKinds = cinemaKinds
  protected readonly cinemaTaken = cinemaTaken
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.seats.join(", ") || "None"}: €${e.total}`)
  }
  protected onBook(e: any) {
    this.log(`Booked ${e.seats.join(", ")}`)
  }
}
