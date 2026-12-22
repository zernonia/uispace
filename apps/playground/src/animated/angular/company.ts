// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { StatsCounters } from '@registry/angular/stats-counters'
import { TeamGrid } from '@registry/angular/team-grid'
import { LogosCycle } from '@registry/angular/logos-cycle'
import { ContactForm } from '@registry/angular/contact-form'
import { FooterColumns } from '@registry/angular/footer-columns'
import { clients, contact, footer, nav, numbers, team, themeStyle } from '../template-content/company'

// Company and team: Fieldnote, a small research studio: an editorial about page in serif type and forest green, with the numbers that count up, the four people, the clients and a way to write to them.
@Component({
  selector: 'demo-company',
  imports: [Navbar, HeroCentered, StatsCounters, TeamGrid, LogosCycle, ContactForm, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="company" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Fieldnote'" [links]="nav" [value]="'about'" [cta]="'Start a project'"></us-navbar></div>
        <div data-slot="template-section"><us-hero-centered [badge]="'Taking two projects for spring'" [title]="'We go and ask the people you are building for'" [subtitle]="'Fieldnote is a four-person research studio. We sit with your users, in their kitchens and clinics and depots, and come back with what to build next.'" [primary]="'Start a project'" [secondary]="'Read our method'"></us-hero-centered></div>
        <div data-slot="template-section"><us-stats-counters [heading]="'Twelve years of fieldwork'" [subtitle]="'Small numbers on purpose: we take six projects a year.'" [items]="numbers"></us-stats-counters></div>
        <div data-slot="template-section"><us-team-grid [title]="'The whole studio'" [subtitle]="'No juniors on your project and nobody you won’t meet.'" [members]="team"></us-team-grid></div>
        <div data-slot="template-section"><us-logos-cycle [heading]="'Recent fieldwork for'" [logos]="clients"></us-logos-cycle></div>
        <div data-slot="template-section"><us-contact-form [title]="'Tell us what you’re trying to learn'" [subtitle]="'A paragraph is plenty. Imogen reads every message herself.'" [details]="contact"></us-contact-form></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Fieldnote'" [tagline]="'Research studio, London and anywhere with a train station.'" [columns]="footer" [legal]="'© 2026 Fieldnote Research Ltd.'" [social]="['LinkedIn', 'Instagram']"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly clients = clients
  protected readonly contact = contact
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly numbers = numbers
  protected readonly team = team
  protected readonly themeStyle = themeStyle
}
