/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { EventsList } from '@registry/react/events-list'
import { FeaturesAlternating } from '@registry/react/features-alternating'
import { TeamGrid } from '@registry/react/team-grid'
import { PricingCompare } from '@registry/react/pricing-compare'
import { CtaCountdown } from '@registry/react/cta-countdown'
import { FooterColumns } from '@registry/react/footer-columns'
import { Orrery } from '@registry-pro/react/orrery'
import { RingedPlanet } from '@registry-pro/react/ringed-planet'
import { compare, exhibits, footer, nav, shows, team, tiers, theme } from '../template-content/planetarium'

// Planetarium: Orrery, a city planetarium: a brass orrery turning behind the hero, tonight’s shows, the exhibits, the people under the dome, memberships compared and a countdown beside a ringed planet.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="planetarium" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Orrery'} links={nav} value={'shows'} cta={'Book tickets'} /></div>
        <div data-slot="template-section" data-backdrop="orrery">
          <Orrery speed={0.5} />
          <HeroCentered title={'The whole sky, under one roof'} badge={'Open late every Friday'} subtitle={'Live shows in a twenty-one-metre dome, a brass solar system three storeys tall and telescopes on the roof.'} primary={'See tonight’s shows'} secondary={'Plan a visit'} />
        </div>
        <div data-slot="template-section"><EventsList heading={'Shows this week'} events={shows} subheading={'Relaxed sessions every Sunday morning.'} /></div>
        <div data-slot="template-section"><FeaturesAlternating items={exhibits} heading={'Inside the building'} /></div>
        <div data-slot="template-section"><TeamGrid title={'Under the dome'} members={team} subtitle={'The people who run the sky.'} /></div>
        <div data-slot="template-section"><PricingCompare title={'Become a member'} plans={tiers} rows={compare} /></div>
        <div data-slot="template-section" data-backdrop="ringed-planet">
          <RingedPlanet speed={0.5} />
          <CtaCountdown title={'Saturn is at its best in'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} subtitle={'Roof telescopes open for members first.'} button={'Get a reminder'} />
        </div>
        <div data-slot="template-section"><FooterColumns brand={'Orrery'} columns={footer} tagline={'The city’s planetarium since 1891.'} legal={'© 2026 Orrery Trust. Registered charity 1180412.'} /></div>
      </main>
    </div>
  )
}
