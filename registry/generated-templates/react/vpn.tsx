import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesCompare } from './components/uispace/features-compare'
import { StatsCards } from './components/uispace/stats-cards'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { FaqSplit } from './components/uispace/faq-split'
import { CtaDownload } from './components/uispace/cta-download'
import { FooterColumns } from './components/uispace/footer-columns'
import { WarpTunnel } from './components/uispace-pro/warp-tunnel'
import { NeonGrid } from './components/uispace/neon-grid'
import { cards, faqs, footer, menus, plans, platforms, versus, theme } from './content'

// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
export function VpnPage() {
  return (
    <main data-template="vpn" data-us="" data-us-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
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
  )
}
