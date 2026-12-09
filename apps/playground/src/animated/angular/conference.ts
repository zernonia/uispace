// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroCentered } from '@registry/angular/hero-centered'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { EventsList } from '@registry/angular/events-list'
import { TeamMembers } from '@registry/angular/team-members'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { FaqSearch } from '@registry/angular/faq-search'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterColumns } from '@registry/angular/footer-columns'
import { NeonRings } from '@registry-pro/angular/neon-rings'
import { LightRibbons } from '@registry-pro/angular/light-ribbons'
import { faqs, footer, menus, schedule, speakers, tickets, themeStyle } from '../template-content/conference'

// Conference: ShaderConf, two days about graphics on the web: a tunnel of neon rings, a countdown, the schedule, flip-card speakers, tickets, searchable FAQs and a sign-off over ribbons of light.
@Component({
  selector: 'demo-conference',
  imports: [NavbarMega, HeroCentered, CtaCountdown, EventsList, TeamMembers, PricingToggle, FaqSearch, CtaBanner, FooterColumns, NeonRings, LightRibbons],
  template: `
    <div data-slot="template-page">
      <main data-template="conference" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'ShaderConf'" [menus]="menus" [links]="['Sponsors', '2026']" [cta]="'Get a ticket'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="neon-rings">
          <uv-neon-rings></uv-neon-rings>
          <uv-hero-centered [badge]="'Lisbon · April 22–23, 2027'" [title]="'Two days about pixels that move'" [subtitle]="'Talks, workshops and an overnight shader jam in a former power station by the river. Every talk streamed free.'" [primary]="'Get a ticket'" [secondary]="'See the programme'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-cta-countdown [title]="'Early-bird tickets end in'" [subtitle]="'€90 off until Friday at midnight, Lisbon time.'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [button]="'Get early bird'"></uv-cta-countdown></div>
        <div data-slot="template-section"><uv-events-list [heading]="'Highlights from the programme'" [subheading]="'Full schedule with 24 talks and six workshops on the programme page.'" [events]="schedule"></uv-events-list></div>
        <div data-slot="template-section"><uv-team-members [heading]="'Speakers'" [subheading]="'Tap a card to see what they are talking about.'" [people]="speakers"></uv-team-members></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Tickets'" [subtitle]="'Prices include VAT. Sixty free tickets for underrepresented people in graphics.'" [plans]="tickets" [yearly]="false"></uv-pricing-toggle></div>
        <div data-slot="template-section"><uv-faq-search [title]="'Questions'" [subtitle]="'Or ask us on Discord.'" [items]="faqs"></uv-faq-search></div>
        <div data-slot="template-section" data-backdrop="light-ribbons">
          <uv-light-ribbons></uv-light-ribbons>
          <uv-cta-banner [title]="'See you by the river'" [subtitle]="'Bring a laptop. Leave with a shader.'" [primary]="'Get a ticket'" [secondary]="'Sponsor'"></uv-cta-banner>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'ShaderConf'" [tagline]="'Graphics on the web, in Lisbon, every spring.'" [columns]="footer" [legal]="'© 2026 ShaderConf Associação.'"></uv-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly schedule = schedule
  protected readonly speakers = speakers
  protected readonly tickets = tickets
  protected readonly themeStyle = themeStyle
}
