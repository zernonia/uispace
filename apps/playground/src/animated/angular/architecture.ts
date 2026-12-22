// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { CaseStudy } from '@registry/angular/case-study'
import { FeaturesList } from '@registry/angular/features-list'
import { TeamMembers } from '@registry/angular/team-members'
import { CareersList } from '@registry/angular/careers-list'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterColumns } from '@registry/angular/footer-columns'
import { Topography } from '@registry/angular/topography'
import { footer, nav, people, principles, results, roles, ways, themeStyle } from '../template-content/architecture'

// Architecture practice: Form & Field, architects in timber: a quiet grey serif page over moving contour lines, a project whose numbers count up, principles that open on hover, the people, open roles and a contact half.
@Component({
  selector: 'demo-architecture',
  imports: [Navbar, HeroCentered, CaseStudy, FeaturesList, TeamMembers, CareersList, ContactSplit, FooterColumns, Topography],
  template: `
    <div data-slot="template-page">
      <main data-template="architecture" data-us-scheme="light" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Form & Field'" [links]="nav" [value]="'projects'" [cta]="'Start a project'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="topography">
          <us-topography [speed]="0.4"></us-topography>
          <us-hero-centered [badge]="'RIBA Stirling Prize shortlist 2026'" [title]="'Buildings that start with the ground'" [subtitle]="'We design homes, schools and workplaces in timber, after a year of walking the site. Then we come back to see how they are lived in.'" [primary]="'See projects'" [secondary]="'Our approach'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-case-study [company]="'Larkhall Yard'" [quote]="'A hundred and forty timber homes around a shared garden, built on a former bus depot without a single gas connection.'" [author]="'Elsa Lind'" [byline]="'Founding partner'" [metrics]="results" [hue]="95"></us-case-study></div>
        <div data-slot="template-section"><us-features-list [heading]="'How we work'" [subheading]="'Four habits we will not give up.'" [eyebrow]="'Practice'" [items]="principles" [button]="'See a project’s first year'"></us-features-list></div>
        <div data-slot="template-section"><us-team-members [heading]="'Partners and associates'" [subheading]="'Tap a card.'" [people]="people"></us-team-members></div>
        <div data-slot="template-section"><us-careers-list [heading]="'Join the practice'" [subheading]="'Four-day weeks and a studio with a garden.'" [jobs]="roles"></us-careers-list></div>
        <div data-slot="template-section"><us-contact-split [heading]="'Start with a walk'" [subheading]="'Tell us about the site. The first visit is on us.'" [ways]="ways" [city]="'London'" [topics]="['Housing', 'Schools', 'Workplace', 'Press']"></us-contact-split></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Form & Field'" [tagline]="'Architecture in timber.'" [columns]="footer" [legal]="'© 2026 Form & Field Architects LLP'" [social]="['Instagram', 'LinkedIn']"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly people = people
  protected readonly principles = principles
  protected readonly results = results
  protected readonly roles = roles
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
