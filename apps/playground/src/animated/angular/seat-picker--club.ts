// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SeatPicker } from '@registry/angular/seat-picker'
import { useLog } from '../../components/angular/log'
import { cinemaRows, cinemaKinds, cinemaTaken, jazzRows, jazzKinds, jazzTaken } from '../items'

@Component({
  selector: 'demo-seat-picker--club',
  imports: [SeatPicker],
  template: `
    <us-seat-picker [heading]="'Late set, 22:00'" [subheading]="'Trio in the cellar. Doors at nine.'" [rows]="jazzRows" [kinds]="jazzKinds" [taken]="jazzTaken" [currency]="'EUR'" [stage]="'Screen'" [cta]="'Book these seats'" [max]="4" [curve]="0" (change)="onChange($event)" (book)="onBook($event)"></us-seat-picker>
  `,
})
export class Example {
  protected readonly cinemaRows = cinemaRows
  protected readonly cinemaKinds = cinemaKinds
  protected readonly cinemaTaken = cinemaTaken
  protected readonly jazzRows = jazzRows
  protected readonly jazzKinds = jazzKinds
  protected readonly jazzTaken = jazzTaken
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.seats.join(", ") || "None"}: €${e.total}`)
  }
  protected onBook(e: any) {
    this.log(`Booked ${e.seats.join(", ")}`)
  }
}
