<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Security platform: Bastion, runtime security: green on black, code raining behind a terminal hero, a comparison, a live product bento, the public status page and plans, signed off over a glowing hex grid.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroTerminal from '@registry/svelte/hero-terminal.svelte'
  import LogosMarquee from '@registry/svelte/logos-marquee.svelte'
  import FeaturesCompare from '@registry/svelte/features-compare.svelte'
  import BentoProduct from '@registry/svelte/bento-product.svelte'
  import StatusPage from '@registry/svelte/status-page.svelte'
  import PricingToggle from '@registry/svelte/pricing-toggle.svelte'
  import CtaEmail from '@registry/svelte/cta-email.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import CodeRain from '@registry-pro/svelte/code-rain.svelte'
  import HexGrid from '@registry-pro/svelte/hex-grid.svelte'
  import { bento, footer, incidents, nav, plans, services, teams, versus, themeStyle } from '../template-content/security'
</script>

<div data-slot="template-page">
  <main data-template="security" data-us-scheme="dark" data-template-look="guides" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'bastion'} links={nav} value={'platform'} cta={'Protect an app'} /></div>
    <div data-slot="template-section" data-backdrop="code-rain">
      <CodeRain speed={0.6} />
      <HeroTerminal badge={'New: leaked-key rotation'} title={'Stops the attack, not just the alert'} subtitle={'Bastion runs beside your services and blocks injection, SSRF and leaked keys as they happen, with under a millisecond of overhead.'} command={'curl -fsSL bastion.sh | sh'} output={'Ready. Import the component and press save.'} primary={'Read the docs'} />
    </div>
    <div data-slot="template-section"><LogosMarquee heading={'Protecting production at'} logos={teams} /></div>
    <div data-slot="template-section"><FeaturesCompare heading={'Scanners tell you. Bastion stops it.'} subheading={'Runtime protection against the tools you already have.'} us={'Bastion'} them={'Scanners'} rows={versus} /></div>
    <div data-slot="template-section"><BentoProduct eyebrow={'Inside the console'} title={'Quiet until it matters'} cards={bento} subtitle={'Everything Bastion did today, on one screen.'} /></div>
    <div data-slot="template-section"><StatusPage brand={'Bastion'} components={services} incidents={incidents} /></div>
    <div data-slot="template-section"><PricingToggle title={'Priced by services, not requests'} subtitle={'Free for your first five. No overage fees.'} plans={plans} /></div>
    <div data-slot="template-section" data-backdrop="hex-grid">
      <HexGrid />
      <CtaEmail title={'Security notes, monthly'} subtitle={'What attackers tried this month, and what stopped them.'} placeholder={'you@company.dev'} button={'Subscribe'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'bastion'} tagline={'Runtime security for cloud apps.'} columns={footer} legal={'© 2026 Bastion Security, Inc. SOC 2 Type II.'} /></div>
  </main>
</div>
