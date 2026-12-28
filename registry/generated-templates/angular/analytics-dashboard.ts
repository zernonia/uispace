import { Component } from '@angular/core'
import { Sidebar } from './components/uispace/sidebar'
import { DashboardKpis } from './components/uispace/dashboard-kpis'
import { DashboardRevenue } from './components/uispace/dashboard-revenue'
import { DashboardTraffic } from './components/uispace/dashboard-traffic'
import { days, devices, kpis, lists, menu, ranges, signedIn, streams, themeStyle } from './content'

// Analytics dashboard: Northstar, product analytics: a dark app shell with a sidebar, a row of KPIs that count up, a revenue panel whose range morphs both charts and a traffic panel with ranked lists.
@Component({
  selector: 'app-analytics-dashboard',
  imports: [Sidebar, DashboardKpis, DashboardRevenue, DashboardTraffic],
  template: `
    <main data-template="analytics-dashboard" data-us="" data-us-scheme="dark" data-template-layout="app" [attr.style]="themeStyle">
      <aside data-slot="template-aside"><us-sidebar [groups]="menu" [value]="'overview'" [collapseBelow]="720" [brand]="'Northstar'" [user]="signedIn"></us-sidebar></aside>
      <div data-slot="template-main">
        <div data-slot="template-section"><us-dashboard-kpis [items]="kpis" [heading]="'Good morning, Ada. Here’s the last 30 days.'"></us-dashboard-kpis></div>
        <div data-slot="template-section"><us-dashboard-revenue [heading]="'Revenue'" [series]="streams" [ranges]="ranges" [range]="'30d'"></us-dashboard-revenue></div>
        <div data-slot="template-section"><us-dashboard-traffic [heading]="'Visitors'" [series]="devices" [days]="days" [lists]="lists" [subtitle]="'last 7 days'"></us-dashboard-traffic></div>
      </div>
    </main>
  `,
})
export class AnalyticsDashboardPage {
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
