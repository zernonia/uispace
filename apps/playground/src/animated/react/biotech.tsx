/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { StatsCounters } from '@registry/react/stats-counters'
import { FeaturesList } from '@registry/react/features-list'
import { TeamMembers } from '@registry/react/team-members'
import { CareersList } from '@registry/react/careers-list'
import { BlogFeatured } from '@registry/react/blog-featured'
import { FooterColumns } from '@registry/react/footer-columns'
import { DnaHelix } from '@registry-pro/react/dna-helix'
import { Voronoi } from '@registry-pro/react/voronoi'
import { footer, nav, news, numbers, people, programmes, roles, theme } from '../template-content/biotech'

// Biotech company: Helixa, one-time gene therapies: a clean light page with a turning double helix behind the hero, numbers, the pipeline, the people, open roles and news, over a cell pattern at the foot.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="biotech" data-us="" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Helixa'} links={nav} value={'science'} cta={'For patients'} /></div>
        <div data-slot="template-section" data-backdrop="dna-helix">
          <DnaHelix speed={0.5} />
          <HeroCentered title={'One treatment, for life'} badge={'HLX-101 Phase 3 fully enrolled'} subtitle={'Helixa designs gene therapies for inherited diseases, so a single dose can replace a lifetime of treatment.'} primary={'Our pipeline'} secondary={'Clinical trials'} />
        </div>
        <div data-slot="template-section"><StatsCounters items={numbers} heading={'Where we are'} subtitle={'As of December 2026.'} /></div>
        <div data-slot="template-section"><FeaturesList heading={'The pipeline'} items={programmes} subheading={'Three programmes in the clinic, one platform behind them.'} eyebrow={'Programmes'} button={'Read the science'} /></div>
        <div data-slot="template-section"><TeamMembers heading={'Leadership'} people={people} subheading={'Tap a card.'} /></div>
        <div data-slot="template-section"><CareersList heading={'Join Helixa'} jobs={roles} subheading={'Ninety-six people, one lab, a lot of hope.'} /></div>
        <div data-slot="template-section"><BlogFeatured heading={'News'} posts={news} subheading={'From the lab and the clinic.'} /></div>
        <div data-slot="template-section" data-backdrop="voronoi">
          <Voronoi speed={0.4} />
          <FooterColumns brand={'Helixa'} columns={footer} tagline={'Gene therapies for inherited disease.'} legal={'© 2026 Helixa Therapeutics Ltd.'} />
        </div>
      </main>
    </div>
  )
}
