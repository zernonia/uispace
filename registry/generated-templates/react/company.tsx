import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroNotes } from './components/uispace/hero-notes'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { StatsCounters } from './components/uispace/stats-counters'
import { TeamGrid } from './components/uispace/team-grid'
import { LogosCycle } from './components/uispace/logos-cycle'
import { ContactForm } from './components/uispace/contact-form'
import { FooterColumns } from './components/uispace/footer-columns'
import { clients, contact, findings, footer, nav, notes, numbers, team, work, theme } from './content'

// Company and team: Fieldnote, a research studio: a table of scattered notes that sorts itself into findings, three pieces of work told with photos, the numbers, the four people and one way to start a project.
export function CompanyPage() {
  return (
    <main data-template="company" data-us="" data-us-scheme="light" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Fieldnote'} links={nav} value={'about'} cta={'Start a project'} /></div>
      <div data-slot="template-section"><HeroNotes heading={'We go and ask'} notes={notes} findings={findings} subheading={'Fieldnote sits with your users in their kitchens, clinics and depots, then turns four hundred notes into the three things you should build.'} primary={'Start a project'} /></div>
      <div data-slot="template-section"><FeaturesAlternating items={work} heading={'What we found when we asked'} /></div>
      <div data-slot="template-section"><StatsCounters items={numbers} heading={'Twelve years of fieldwork'} subtitle={'Small numbers on purpose: we take six projects a year.'} /></div>
      <div data-slot="template-section"><TeamGrid title={'The whole studio'} members={team} subtitle={'No juniors on your project and nobody you won’t meet.'} /></div>
      <div data-slot="template-section"><LogosCycle logos={clients} heading={'Recent fieldwork for'} /></div>
      <div data-slot="template-section"><ContactForm title={'Tell us what you’re trying to learn'} subtitle={'A paragraph is plenty. Imogen reads every message herself.'} details={contact} /></div>
      <div data-slot="template-section"><FooterColumns brand={'Fieldnote'} columns={footer} tagline={'Research studio, London and anywhere with a train station.'} legal={'© 2026 Fieldnote Research Ltd.'} social={['LinkedIn', 'Instagram']} /></div>
    </main>
  )
}
