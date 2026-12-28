<script lang="ts">
  // Analytics dashboard: Northstar, product analytics: a dark app shell with a sidebar, a row of KPIs that count up, a revenue panel whose range morphs both charts and a traffic panel with ranked lists.
  import Sidebar from './components/uispace/sidebar.svelte'
  import DashboardKpis from './components/uispace/dashboard-kpis.svelte'
  import DashboardRevenue from './components/uispace/dashboard-revenue.svelte'
  import DashboardTraffic from './components/uispace/dashboard-traffic.svelte'
  import { days, devices, kpis, lists, menu, ranges, signedIn, streams, themeStyle } from './content'
</script>

<main data-template="analytics-dashboard" data-us="" data-us-scheme="dark" data-template-layout="app" style={themeStyle}>
  <aside data-slot="template-aside"><Sidebar groups={menu} value={'overview'} collapseBelow={720} brand={'Northstar'} user={signedIn} /></aside>
  <div data-slot="template-main">
    <div data-slot="template-section"><DashboardKpis items={kpis} heading={'Good morning, Ada. Here’s the last 30 days.'} /></div>
    <div data-slot="template-section"><DashboardRevenue heading={'Revenue'} series={streams} ranges={ranges} range={'30d'} /></div>
    <div data-slot="template-section"><DashboardTraffic heading={'Visitors'} series={devices} days={days} lists={lists} subtitle={'last 7 days'} /></div>
  </div>
</main>
