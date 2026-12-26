<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import FeaturesCompare from '@registry/svelte/features-compare.svelte'
  import StatsCards from '@registry/svelte/stats-cards.svelte'
  import PricingToggle from '@registry/svelte/pricing-toggle.svelte'
  import FaqSplit from '@registry/svelte/faq-split.svelte'
  import CtaDownload from '@registry/svelte/cta-download.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import WarpTunnel from '@registry-pro/svelte/warp-tunnel.svelte'
  import NeonGrid from '@registry/svelte/neon-grid.svelte'
  import { cards, faqs, footer, menus, plans, platforms, versus, themeStyle } from '../template-content/vpn'
</script>

<div data-slot="template-page">
  <main data-template="vpn" data-us="" data-us-scheme="dark" data-template-look="guides" style={themeStyle}>
    <div data-slot="template-section"><NavbarMega brand={'Warpline'} menus={menus} links={['Pricing', 'Servers']} cta={'Get Warpline'} /></div>
    <div data-slot="template-section" data-backdrop="warp-tunnel">
      <WarpTunnel speed={0.6} />
      <HeroCentered title={'Private, at the speed of your line'} badge={'Audited no-logs, December 2026'} subtitle={'WireGuard on our own network in 94 countries. You keep 97% of your speed and we keep nothing at all.'} primary={'Get Warpline'} secondary={'Read the audit'} />
    </div>
    <div data-slot="template-section"><FeaturesCompare heading={'Faster, and checked'} rows={versus} subheading={'Warpline against the average big-name VPN.'} us={'Warpline'} them={'Typical VPN'} /></div>
    <div data-slot="template-section"><StatsCards items={cards} heading={'Right now on the network'} /></div>
    <div data-slot="template-section"><PricingToggle title={'Free, or everything'} plans={plans} subtitle={'Thirty-day refund, no questions.'} /></div>
    <div data-slot="template-section"><FaqSplit title={'Privacy questions'} items={faqs} subtitle={'Our transparency report has the rest.'} /></div>
    <div data-slot="template-section" data-backdrop="neon-grid">
      <NeonGrid />
      <CtaDownload heading={'Every device, one account'} platforms={platforms} subheading={'Ten devices on Plus. Open-source apps on every platform.'} app={'Warpline'} version={'6.2'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'Warpline'} columns={footer} tagline={'Private, at full speed.'} legal={'© 2026 Warpline AG, Zürich'} /></div>
  </main>
</div>
