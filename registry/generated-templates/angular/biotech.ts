import { Component } from '@angular/core'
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
import { footer, nav, news, numbers, people, programmes, roles, themeStyle } from './content'

// Biotech company: Helixa, one-time gene therapies: a clean light page with a turning double helix behind the hero, numbers, the pipeline, the people, open roles and news, over a cell pattern at the foot.
@Component({
  selector: 'app-biotech',
  imports: [Navbar, HeroCentered, StatsCounters, FeaturesList, TeamMembers, CareersList, BlogFeatured, FooterColumns, DnaHelix, Voronoi],
  template: `
    <main data-template="biotech" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Helixa'" [links]="nav" [value]="'science'" [cta]="'For patients'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="dna-helix">
        <us-dna-helix [speed]="0.5"></us-dna-helix>
        <us-hero-centered [title]="'One treatment, for life'" [badge]="'HLX-101 Phase 3 fully enrolled'" [subtitle]="'Helixa designs gene therapies for inherited diseases, so a single dose can replace a lifetime of treatment.'" [primary]="'Our pipeline'" [secondary]="'Clinical trials'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-stats-counters [items]="numbers" [heading]="'Where we are'" [subtitle]="'As of December 2026.'"></us-stats-counters></div>
      <div data-slot="template-section"><us-features-list [heading]="'The pipeline'" [items]="programmes" [subheading]="'Three programmes in the clinic, one platform behind them.'" [eyebrow]="'Programmes'" [button]="'Read the science'"></us-features-list></div>
      <div data-slot="template-section"><us-team-members [heading]="'Leadership'" [people]="people" [subheading]="'Tap a card.'"></us-team-members></div>
      <div data-slot="template-section"><us-careers-list [heading]="'Join Helixa'" [jobs]="roles" [subheading]="'Ninety-six people, one lab, a lot of hope.'"></us-careers-list></div>
      <div data-slot="template-section"><us-blog-featured [heading]="'News'" [posts]="news" [subheading]="'From the lab and the clinic.'"></us-blog-featured></div>
      <div data-slot="template-section" data-backdrop="voronoi">
        <us-voronoi [speed]="0.4"></us-voronoi>
        <us-footer-columns [brand]="'Helixa'" [columns]="footer" [tagline]="'Gene therapies for inherited disease.'" [legal]="'© 2026 Helixa Therapeutics Ltd.'"></us-footer-columns>
      </div>
    </main>
  `,
})
export class BiotechPage {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly news = news
  protected readonly numbers = numbers
  protected readonly people = people
  protected readonly programmes = programmes
  protected readonly roles = roles
  protected readonly themeStyle = themeStyle
}
