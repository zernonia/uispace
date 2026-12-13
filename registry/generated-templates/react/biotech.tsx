import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { StatsCounters } from './components/uispace/stats-counters'
import { FeaturesList } from './components/uispace/features-list'
import { TeamMembers } from './components/uispace/team-members'
import { CareersList } from './components/uispace/careers-list'
import { BlogFeatured } from './components/uispace/blog-featured'
import { FooterColumns } from './components/uispace/footer-columns'
import { DnaHelix } from './components/uispace-pro/dna-helix'
import { Voronoi } from './components/uispace-pro/voronoi'
import { footer, nav, news, numbers, people, programmes, roles, theme } from './content'

// Biotech company: Helixa, one-time gene therapies: a clean light page with a turning double helix behind the hero, numbers, the pipeline, the people, open roles and news, over a cell pattern at the foot.
export function BiotechPage() {
  return (
    <main data-template="biotech" data-us-scheme="light" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Helixa'} links={nav} value={'science'} cta={'For patients'} /></div>
      <div data-slot="template-section" data-backdrop="dna-helix">
        <DnaHelix speed={0.5} />
        <HeroCentered badge={'HLX-101 Phase 3 fully enrolled'} title={'One treatment, for life'} subtitle={'Helixa designs gene therapies for inherited diseases, so a single dose can replace a lifetime of treatment.'} primary={'Our pipeline'} secondary={'Clinical trials'} />
      </div>
      <div data-slot="template-section"><StatsCounters heading={'Where we are'} subtitle={'As of December 2026.'} items={numbers} /></div>
      <div data-slot="template-section"><FeaturesList heading={'The pipeline'} subheading={'Three programmes in the clinic, one platform behind them.'} eyebrow={'Programmes'} items={programmes} button={'Read the science'} /></div>
      <div data-slot="template-section"><TeamMembers heading={'Leadership'} subheading={'Tap a card.'} people={people} /></div>
      <div data-slot="template-section"><CareersList heading={'Join Helixa'} subheading={'Ninety-six people, one lab, a lot of hope.'} jobs={roles} /></div>
      <div data-slot="template-section"><BlogFeatured heading={'News'} subheading={'From the lab and the clinic.'} posts={news} /></div>
      <div data-slot="template-section" data-backdrop="voronoi">
        <Voronoi speed={0.4} />
        <FooterColumns brand={'Helixa'} tagline={'Gene therapies for inherited disease.'} columns={footer} legal={'© 2026 Helixa Therapeutics Ltd.'} />
      </div>
    </main>
  )
}
