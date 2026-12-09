import { Component } from '@angular/core'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { CtaCountdown } from './components/uiverse/cta-countdown'
import { EventsList } from './components/uiverse/events-list'
import { TeamMembers } from './components/uiverse/team-members'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { FaqSearch } from './components/uiverse/faq-search'
import { CtaBanner } from './components/uiverse/cta-banner'
import { FooterColumns } from './components/uiverse/footer-columns'
import { NeonRings } from './components/uiverse-pro/neon-rings'
import { LightRibbons } from './components/uiverse-pro/light-ribbons'
import { faqs, footer, menus, schedule, speakers, tickets, themeStyle } from './content'

// Conference: ShaderConf, two days about graphics on the web: a tunnel of neon rings, a countdown, the schedule, flip-card speakers, tickets, searchable FAQs and a sign-off over ribbons of light.
@Component({
  selector: 'app-conference',
  imports: [NavbarMega, HeroCentered, CtaCountdown, EventsList, TeamMembers, PricingToggle, FaqSearch, CtaBanner, FooterColumns, NeonRings, LightRibbons],
  template: `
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
  `,
})
export class ConferencePage {
  protected readonly Date = Date
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly schedule = schedule
  protected readonly speakers = speakers
  protected readonly tickets = tickets
  protected readonly themeStyle = themeStyle
}
