// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroNotes } from '@registry/angular/hero-notes'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { StatsCounters } from '@registry/angular/stats-counters'
import { TeamGrid } from '@registry/angular/team-grid'
import { LogosCycle } from '@registry/angular/logos-cycle'
import { ContactForm } from '@registry/angular/contact-form'
import { FooterColumns } from '@registry/angular/footer-columns'
import { clients, contact, findings, footer, nav, notes, numbers, team, work, themeStyle } from '../template-content/company'

// Company and team: Fieldnote, a research studio: a table of scattered notes that sorts itself into findings, three pieces of work told with photos, the numbers, the four people and one way to start a project.
@Component({
  selector: 'demo-company',
  imports: [Navbar, HeroNotes, FeaturesAlternating, StatsCounters, TeamGrid, LogosCycle, ContactForm, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="company" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Fieldnote'" [links]="nav" [value]="'about'" [cta]="'Start a project'"></us-navbar></div>
        <div data-slot="template-section"><us-hero-notes [heading]="'We go and ask'" [notes]="notes" [findings]="findings" [subheading]="'Fieldnote sits with your users in their kitchens, clinics and depots, then turns four hundred notes into the three things you should build.'" [primary]="'Start a project'"></us-hero-notes></div>
        <div data-slot="template-section"><us-features-alternating [items]="work" [heading]="'What we found when we asked'"></us-features-alternating></div>
        <div data-slot="template-section"><us-stats-counters [items]="numbers" [heading]="'Twelve years of fieldwork'" [subtitle]="'Small numbers on purpose: we take six projects a year.'"></us-stats-counters></div>
        <div data-slot="template-section"><us-team-grid [title]="'The whole studio'" [members]="team" [subtitle]="'No juniors on your project and nobody you won’t meet.'"></us-team-grid></div>
        <div data-slot="template-section"><us-logos-cycle [logos]="clients" [heading]="'Recent fieldwork for'"></us-logos-cycle></div>
        <div data-slot="template-section"><us-contact-form [title]="'Tell us what you’re trying to learn'" [subtitle]="'A paragraph is plenty. Imogen reads every message herself.'" [details]="contact"></us-contact-form></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Fieldnote'" [columns]="footer" [tagline]="'Research studio, London and anywhere with a train station.'" [legal]="'© 2026 Fieldnote Research Ltd.'" [social]="['LinkedIn', 'Instagram']"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly clients = clients
  protected readonly contact = contact
  protected readonly findings = findings
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly notes = notes
  protected readonly numbers = numbers
  protected readonly team = team
  protected readonly work = work
  protected readonly themeStyle = themeStyle
}
