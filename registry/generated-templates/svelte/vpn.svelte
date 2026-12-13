<script lang="ts">
  // VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
  import NavbarMega from './components/uispace/navbar-mega.svelte'
  import HeroCentered from './components/uispace/hero-centered.svelte'
  import FeaturesCompare from './components/uispace/features-compare.svelte'
  import StatsCards from './components/uispace/stats-cards.svelte'
  import PricingToggle from './components/uispace/pricing-toggle.svelte'
  import FaqSplit from './components/uispace/faq-split.svelte'
  import CtaDownload from './components/uispace/cta-download.svelte'
  import FooterColumns from './components/uispace/footer-columns.svelte'
  import WarpTunnel from './components/uispace-pro/warp-tunnel.svelte'
  import NeonGrid from './components/uispace/neon-grid.svelte'
  import { cards, faqs, footer, menus, plans, platforms, versus, themeStyle } from './content'
</script>

<main data-template="vpn" data-us-scheme="dark" data-template-look="guides" style={themeStyle}>
  <div data-slot="template-section"><NavbarMega brand={'Warpline'} menus={menus} links={['Pricing', 'Servers']} cta={'Get Warpline'} /></div>
  <div data-slot="template-section" data-backdrop="warp-tunnel">
    <WarpTunnel speed={0.6} />
    <HeroCentered badge={'Audited no-logs, December 2026'} title={'Private, at the speed of your line'} subtitle={'WireGuard on our own network in 94 countries. You keep 97% of your speed and we keep nothing at all.'} primary={'Get Warpline'} secondary={'Read the audit'} />
  </div>
  <div data-slot="template-section"><FeaturesCompare heading={'Faster, and checked'} subheading={'Warpline against the average big-name VPN.'} us={'Warpline'} them={'Typical VPN'} rows={versus} /></div>
  <div data-slot="template-section"><StatsCards items={cards} heading={'Right now on the network'} /></div>
  <div data-slot="template-section"><PricingToggle title={'Free, or everything'} subtitle={'Thirty-day refund, no questions.'} plans={plans} /></div>
  <div data-slot="template-section"><FaqSplit title={'Privacy questions'} subtitle={'Our transparency report has the rest.'} items={faqs} /></div>
  <div data-slot="template-section" data-backdrop="neon-grid">
    <NeonGrid />
    <CtaDownload heading={'Every device, one account'} subheading={'Ten devices on Plus. Open-source apps on every platform.'} app={'Warpline'} version={'6.2'} platforms={platforms} />
  </div>
  <div data-slot="template-section"><FooterColumns brand={'Warpline'} tagline={'Private, at full speed.'} columns={footer} legal={'© 2026 Warpline AG, Zürich'} /></div>
</main>
