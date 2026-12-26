// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroProjects } from '@registry/angular/hero-projects'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { CaseStudy } from '@registry/angular/case-study'
import { FeaturesList } from '@registry/angular/features-list'
import { TeamMembers } from '@registry/angular/team-members'
import { CareersList } from '@registry/angular/careers-list'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterColumns } from '@registry/angular/footer-columns'
import { footer, nav, people, principles, projects, results, roles, visits, ways, themeStyle } from '../template-content/architecture'

// Architecture practice: Form & Field, architects in timber: the projects themselves in the hero, each with a full-height photo, then a project’s first and fifth year, what it saved, four habits, the people, open roles and an invitation to walk the site.
@Component({
  selector: 'demo-architecture',
  imports: [Navbar, HeroProjects, FeaturesAlternating, CaseStudy, FeaturesList, TeamMembers, CareersList, ContactSplit, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="architecture" data-us="" data-us-scheme="light" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Form & Field'" [links]="nav" [value]="'projects'" [cta]="'Start a project'"></us-navbar></div>
        <div data-slot="template-section"><us-hero-projects [heading]="'Buildings that start with the ground'" [projects]="projects" [subheading]="'Homes, schools and shelters in timber, after a year of walking the site.'" [primary]="'Start a project'" [note]="'The first site walk is on us.'"></us-hero-projects></div>
        <div data-slot="template-section"><us-features-alternating [items]="visits"></us-features-alternating></div>
        <div data-slot="template-section"><us-case-study [company]="'Larkhall Yard'" [quote]="'A hundred and forty timber homes around a shared garden, built on a former bus depot without a single gas connection.'" [author]="'Elsa Lind'" [metrics]="results" [byline]="'Founding partner'" [hue]="95"></us-case-study></div>
        <div data-slot="template-section"><us-features-list [heading]="'How we work'" [items]="principles" [subheading]="'Four habits we will not give up.'" [eyebrow]="'Practice'" [button]="'See a project’s first year'"></us-features-list></div>
        <div data-slot="template-section"><us-team-members [heading]="'Partners and associates'" [people]="people" [subheading]="'Tap a card.'"></us-team-members></div>
        <div data-slot="template-section"><us-careers-list [heading]="'Join the practice'" [jobs]="roles" [subheading]="'Four-day weeks and a studio with a garden.'"></us-careers-list></div>
        <div data-slot="template-section"><us-contact-split [heading]="'Start with a walk'" [ways]="ways" [subheading]="'Tell us about the site. The first visit is on us.'" [topics]="['Housing', 'Schools', 'Workplace', 'Press']" [city]="'London'"></us-contact-split></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Form & Field'" [columns]="footer" [tagline]="'Architecture in timber.'" [legal]="'© 2026 Form & Field Architects LLP'" [social]="['Instagram', 'LinkedIn']"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly people = people
  protected readonly principles = principles
  protected readonly projects = projects
  protected readonly results = results
  protected readonly roles = roles
  protected readonly visits = visits
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
