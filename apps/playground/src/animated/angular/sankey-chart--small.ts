// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { SankeyChart } from '@registry/angular/sankey-chart'
import { useLog } from '../../components/angular/log'
import { ticketStops, ticketFlows, ticketWinter, euro, shopStops, shopFlows } from '../items'

@Component({
  selector: 'demo-sankey-chart--small',
  imports: [SankeyChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-wide">
      <div class="scene-chart-head"><span><small>Where a ferry ticket goes</small><b>€24.00</b></span><span class="scene-range">Point at a stop</span></div>
      <div data-slot="stack">
        <us-sankey-chart [stops]="shopStops" [flows]="shopFlows" [label]="'March'" [format]="euro" (pick)="onPick($event)"></us-sankey-chart>
        <div data-slot="controls"><button type="button" (click)="flows.set(ticketFlows)">Summer</button><button type="button" (click)="flows.set(ticketWinter)">Winter</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly ticketStops = ticketStops
  protected readonly ticketFlows = ticketFlows
  protected readonly ticketWinter = ticketWinter
  protected readonly euro = euro
  protected readonly shopStops = shopStops
  protected readonly shopFlows = shopFlows
  protected readonly flows = signal(ticketFlows)
  protected readonly season = signal('summer')
  protected readonly log = useLog()
  protected onPick(e: any) {
    this.log(`${e.stop.label}`)
  }
}
