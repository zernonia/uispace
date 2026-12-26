/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroCentered } from '@registry/react/hero-centered'
import { FeaturesCompare } from '@registry/react/features-compare'
import { StatsCards } from '@registry/react/stats-cards'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { FaqSplit } from '@registry/react/faq-split'
import { CtaDownload } from '@registry/react/cta-download'
import { FooterColumns } from '@registry/react/footer-columns'
import { WarpTunnel } from '@registry-pro/react/warp-tunnel'
import { NeonGrid } from '@registry/react/neon-grid'
import { cards, faqs, footer, menus, plans, platforms, versus, theme } from '../template-content/vpn'

// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
export function Example() {
  return (
    <div data-slot="template-page">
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
    </div>
  )
}
