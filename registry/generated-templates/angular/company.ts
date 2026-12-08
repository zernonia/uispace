import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroSplit } from './components/uiverse/hero-split'
import { StatsCounters } from './components/uiverse/stats-counters'
import { TeamGrid } from './components/uiverse/team-grid'
import { LogosCycle } from './components/uiverse/logos-cycle'
import { ContactForm } from './components/uiverse/contact-form'
import { FooterColumns } from './components/uiverse/footer-columns'
import { contactDetails, footerColumns, heroPoints, logoNames, navLinks, statList, teamMembers } from './content'

// Company and team: An about page: split hero, numbers that count up, the team, customer logos, a contact form and the footer.
@Component({
  selector: 'app-company',
  imports: [Navbar, HeroSplit, StatsCounters, TeamGrid, LogosCycle, ContactForm, FooterColumns],
  template: `
    <main>
      <uv-navbar [brand]="'Acme'" [links]="navLinks" [value]="'product'" [cta]="'Get started'"></uv-navbar>
      <uv-hero-split [title]="'Ship the interface your product deserves'" [subtitle]="'Copy a block, keep the motion. Every piece works in six frameworks.'" [points]="heroPoints" [cta]="'Start building'"></uv-hero-split>
      <uv-stats-counters [heading]="'Numbers that matter'" [subtitle]="'What teams see in their first quarter.'" [items]="statList"></uv-stats-counters>
      <uv-team-grid [title]="'Meet the team'" [subtitle]="'A small team that sweats the details.'" [members]="teamMembers"></uv-team-grid>
      <uv-logos-cycle [heading]="'Trusted by teams at'" [logos]="logoNames"></uv-logos-cycle>
      <uv-contact-form [title]="'Talk to us'" [subtitle]="'Questions about Pro, licences or a custom component? We’re happy to help.'" [details]="contactDetails"></uv-contact-form>
      <uv-footer-columns [brand]="'Acme'" [tagline]="'Interfaces that move the way people expect.'" [columns]="footerColumns" [legal]="'© 2026 Acme Inc. All rights reserved.'"></uv-footer-columns>
    </main>
  `,
})
export class CompanyPage {
  protected readonly contactDetails = contactDetails
  protected readonly footerColumns = footerColumns
  protected readonly heroPoints = heroPoints
  protected readonly logoNames = logoNames
  protected readonly navLinks = navLinks
  protected readonly statList = statList
  protected readonly teamMembers = teamMembers
}
