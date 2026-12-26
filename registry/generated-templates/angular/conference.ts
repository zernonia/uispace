import { Component } from '@angular/core'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroCentered } from './components/uispace/hero-centered'
import { CtaCountdown } from './components/uispace/cta-countdown'
import { EventsList } from './components/uispace/events-list'
import { TeamMembers } from './components/uispace/team-members'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { FaqSearch } from './components/uispace/faq-search'
import { CtaBanner } from './components/uispace/cta-banner'
import { FooterColumns } from './components/uispace/footer-columns'
import { NeonRings } from './components/uispace-pro/neon-rings'
import { LightRibbons } from './components/uispace-pro/light-ribbons'
import { faqs, footer, menus, schedule, speakers, tickets, themeStyle } from './content'

// Conference: ShaderConf, two days about graphics on the web: a tunnel of neon rings, a countdown, the schedule, flip-card speakers, tickets, searchable FAQs and a sign-off over ribbons of light.
@Component({
  selector: 'app-conference',
  imports: [NavbarMega, HeroCentered, CtaCountdown, EventsList, TeamMembers, PricingToggle, FaqSearch, CtaBanner, FooterColumns, NeonRings, LightRibbons],
  template: `
    <main data-template="conference" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar-mega [brand]="'ShaderConf'" [menus]="menus" [links]="['Sponsors', '2026']" [cta]="'Get a ticket'"></us-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="neon-rings">
        <us-neon-rings></us-neon-rings>
        <us-hero-centered [title]="'Two days about pixels that move'" [badge]="'Lisbon · April 22–23, 2027'" [subtitle]="'Talks, workshops and an overnight shader jam in a former power station by the river. Every talk streamed free.'" [primary]="'Get a ticket'" [secondary]="'See the programme'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-cta-countdown [title]="'Early-bird tickets end in'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [subtitle]="'€90 off until Friday at midnight, Lisbon time.'" [button]="'Get early bird'"></us-cta-countdown></div>
      <div data-slot="template-section"><us-events-list [heading]="'Highlights from the programme'" [events]="schedule" [subheading]="'Full schedule with 24 talks and six workshops on the programme page.'"></us-events-list></div>
      <div data-slot="template-section"><us-team-members [heading]="'Speakers'" [people]="speakers" [subheading]="'Tap a card to see what they are talking about.'"></us-team-members></div>
      <div data-slot="template-section"><us-pricing-toggle [title]="'Tickets'" [plans]="tickets" [subtitle]="'Prices include VAT. Sixty free tickets for underrepresented people in graphics.'" [yearly]="false"></us-pricing-toggle></div>
      <div data-slot="template-section"><us-faq-search [title]="'Questions'" [items]="faqs" [subtitle]="'Or ask us on Discord.'"></us-faq-search></div>
      <div data-slot="template-section" data-backdrop="light-ribbons">
        <us-light-ribbons></us-light-ribbons>
        <us-cta-banner [title]="'See you by the river'" [subtitle]="'Bring a laptop. Leave with a shader.'" [primary]="'Get a ticket'" [secondary]="'Sponsor'"></us-cta-banner>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'ShaderConf'" [columns]="footer" [tagline]="'Graphics on the web, in Lisbon, every spring.'" [legal]="'© 2026 ShaderConf Associação.'"></us-footer-columns></div>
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
