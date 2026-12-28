// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sidebar } from '@registry/angular/sidebar'
import { DashboardKpis } from '@registry/angular/dashboard-kpis'
import { DashboardRevenue } from '@registry/angular/dashboard-revenue'
import { DashboardTraffic } from '@registry/angular/dashboard-traffic'
import { days, devices, kpis, lists, menu, ranges, signedIn, streams, themeStyle } from '../template-content/analytics-dashboard'

// Analytics dashboard: Northstar, product analytics: a dark app shell with a sidebar, a row of KPIs that count up, a revenue panel whose range morphs both charts and a traffic panel with ranked lists.
@Component({
  selector: 'demo-analytics-dashboard',
  imports: [Sidebar, DashboardKpis, DashboardRevenue, DashboardTraffic],
  template: `
    <div data-slot="template-page">
      <main data-template="analytics-dashboard" data-us="" data-us-scheme="dark" data-template-layout="app" [attr.style]="themeStyle">
        <aside data-slot="template-aside"><us-sidebar [groups]="menu" [value]="'overview'" [collapseBelow]="720" [brand]="'Northstar'" [user]="signedIn"></us-sidebar></aside>
        <div data-slot="template-main">
          <div data-slot="template-section"><us-dashboard-kpis [items]="kpis" [heading]="'Good morning, Ada. Here’s the last 30 days.'"></us-dashboard-kpis></div>
          <div data-slot="template-section"><us-dashboard-revenue [heading]="'Revenue'" [series]="streams" [ranges]="ranges" [range]="'30d'"></us-dashboard-revenue></div>
          <div data-slot="template-section"><us-dashboard-traffic [heading]="'Visitors'" [series]="devices" [days]="days" [lists]="lists" [subtitle]="'last 7 days'"></us-dashboard-traffic></div>
        </div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly days = days
  protected readonly devices = devices
  protected readonly kpis = kpis
  protected readonly lists = lists
  protected readonly menu = menu
  protected readonly ranges = ranges
  protected readonly signedIn = signedIn
  protected readonly streams = streams
  protected readonly themeStyle = themeStyle
}
