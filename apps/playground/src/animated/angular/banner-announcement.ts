// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BannerAnnouncement } from '@registry/angular/banner-announcement'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-banner-announcement',
  imports: [BannerAnnouncement],
  template: `
    <uv-banner-announcement [tag]="'New'" [text]="'Twenty new blocks just landed, from pricing sliders to cookie notices.'" [link]="'See what’s new'" (action)="onAction($event)" (dismiss)="onDismiss($event)"></uv-banner-announcement>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log('Opened the announcement')
  }
  protected onDismiss(e: any) {
    this.log('Dismissed')
  }
}
