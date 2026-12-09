// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { StatsCounters } from '@registry/angular/stats-counters'
import { FeaturesList } from '@registry/angular/features-list'
import { TeamMembers } from '@registry/angular/team-members'
import { CareersList } from '@registry/angular/careers-list'
import { BlogFeatured } from '@registry/angular/blog-featured'
import { FooterColumns } from '@registry/angular/footer-columns'
import { DnaHelix } from '@registry-pro/angular/dna-helix'
import { Voronoi } from '@registry-pro/angular/voronoi'
import { footer, nav, news, numbers, people, programmes, roles, themeStyle } from '../template-content/biotech'

// Biotech company: Helixa, one-time gene therapies: a clean light page with a turning double helix behind the hero, numbers, the pipeline, the people, open roles and news, over a cell pattern at the foot.
@Component({
  selector: 'demo-biotech',
  imports: [Navbar, HeroCentered, StatsCounters, FeaturesList, TeamMembers, CareersList, BlogFeatured, FooterColumns, DnaHelix, Voronoi],
  template: `
    <div data-slot="template-page">
      <main data-template="biotech" data-uv-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Helixa'" [links]="nav" [value]="'science'" [cta]="'For patients'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="dna-helix">
          <uv-dna-helix [speed]="0.5"></uv-dna-helix>
          <uv-hero-centered [badge]="'HLX-101 Phase 3 fully enrolled'" [title]="'One treatment, for life'" [subtitle]="'Helixa designs gene therapies for inherited diseases, so a single dose can replace a lifetime of treatment.'" [primary]="'Our pipeline'" [secondary]="'Clinical trials'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-stats-counters [heading]="'Where we are'" [subtitle]="'As of December 2026.'" [items]="numbers"></uv-stats-counters></div>
        <div data-slot="template-section"><uv-features-list [heading]="'The pipeline'" [subheading]="'Three programmes in the clinic, one platform behind them.'" [eyebrow]="'Programmes'" [items]="programmes" [button]="'Read the science'"></uv-features-list></div>
        <div data-slot="template-section"><uv-team-members [heading]="'Leadership'" [subheading]="'Tap a card.'" [people]="people"></uv-team-members></div>
        <div data-slot="template-section"><uv-careers-list [heading]="'Join Helixa'" [subheading]="'Ninety-six people, one lab, a lot of hope.'" [jobs]="roles"></uv-careers-list></div>
        <div data-slot="template-section"><uv-blog-featured [heading]="'News'" [subheading]="'From the lab and the clinic.'" [posts]="news"></uv-blog-featured></div>
        <div data-slot="template-section" data-backdrop="voronoi">
          <uv-voronoi [speed]="0.4"></uv-voronoi>
          <uv-footer-columns [brand]="'Helixa'" [tagline]="'Gene therapies for inherited disease.'" [columns]="footer" [legal]="'© 2026 Helixa Therapeutics Ltd.'"></uv-footer-columns>
        </div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly news = news
  protected readonly numbers = numbers
  protected readonly people = people
  protected readonly programmes = programmes
  protected readonly roles = roles
  protected readonly themeStyle = themeStyle
}
