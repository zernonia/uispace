/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroSearch } from '@registry/react/hero-search'
import { FeaturesCompare } from '@registry/react/features-compare'
import { FeaturesGrid } from '@registry/react/features-grid'
import { TestimonialsGrid } from '@registry/react/testimonials-grid'
import { ContactSplit } from '@registry/react/contact-split'
import { FooterColumns } from '@registry/react/footer-columns'
import { IsometricCity } from '@registry-pro/react/isometric-city'
import { examples, footer, nav, perks, popular, reviews, versus, ways, theme } from '../template-content/city-rentals'

// City rentals: Skyline, homes to rent in fast cities: a search hero over a city whose windows light up, a comparison with agencies, what you get, renters’ words and a contact half, in night-blue and amber.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="city-rentals" data-uv-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Skyline'} links={nav} value={'rent'} cta={'List a home'} /></div>
        <div data-slot="template-section" data-backdrop="isometric-city">
          <IsometricCity speed={0.6} />
          <HeroSearch heading={'Find a home in a city you just moved to'} subheading={'Every home visited by us, a live video tour, no agency fee and keys in a week, in twelve cities.'} examples={examples} popular={popular} button={'Search homes'} />
        </div>
        <div data-slot="template-section"><FeaturesCompare heading={'Renting, without the agency'} subheading={'What changes when the landlord pays the fee.'} us={'Skyline'} them={'Agencies'} rows={versus} /></div>
        <div data-slot="template-section"><FeaturesGrid title={'What you get'} subtitle={'From the first search to the broken boiler.'} items={perks} /></div>
        <div data-slot="template-section"><TestimonialsGrid title={'People who moved with us'} subtitle={'From 38 countries to 12 cities.'} items={reviews} /></div>
        <div data-slot="template-section"><ContactSplit heading={'Talk to a local'} subheading={'Our teams live in the cities they rent in.'} ways={ways} city={'Lisbon'} topics={['Renting', 'Landlords', 'Press', 'Other']} /></div>
        <div data-slot="template-section"><FooterColumns brand={'Skyline'} tagline={'Homes to rent in cities that move fast.'} columns={footer} legal={'© 2026 Skyline Homes BV'} /></div>
      </main>
    </div>
  )
}
