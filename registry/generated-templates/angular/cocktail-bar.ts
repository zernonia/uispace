import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { EventsList } from './components/uispace/events-list'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterColumns } from './components/uispace/footer-columns'
import { LavaLamp } from './components/uispace-pro/lava-lamp'
import { NeonSign } from './components/uispace-pro/neon-sign'
import { footer, menu, nav, nights, reviews, ways, themeStyle } from './content'

// Cocktail bar: Lava Lounge, a 1970s cocktail bar: lava lamps glowing behind the hero, drinks and the room, nights to book, reviews and a contact half under a buzzing neon sign.
@Component({
  selector: 'app-cocktail-bar',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterColumns, LavaLamp, NeonSign],
  template: `
    <main data-template="cocktail-bar" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Lava Lounge'" [links]="nav" [value]="'drinks'" [cta]="'Book a booth'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="lava-lamp">
        <us-lava-lamp [speed]="0.6"></us-lava-lamp>
        <us-hero-centered [title]="'Pour one out for 1976'" [badge]="'Open Wednesday to Sunday from 5'" [subtitle]="'Seventies cocktails, fondue and sixty lava lamps in a basement on Mill Hill. Records only; nobody takes requests.'" [primary]="'Book a booth'" [secondary]="'See the drinks'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-features-alternating [items]="menu" [heading]="'Drinks and the room'"></us-features-alternating></div>
      <div data-slot="template-section"><us-events-list [heading]="'Nights'" [events]="nights" [subheading]="'Booths go fast on Thursdays.'"></us-events-list></div>
      <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'Overheard at the bar'"></us-reviews-summary></div>
      <div data-slot="template-section" data-backdrop="neon-sign">
        <us-neon-sign [text]="'OPEN'" [speed]="0.6"></us-neon-sign>
        <us-contact-split [heading]="'Book a booth'" [ways]="ways" [subheading]="'Parties up to twelve; for more, ask about the back bar.'" [topics]="['A booth', 'A party', 'A class', 'Something else']" [city]="'Leeds'"></us-contact-split>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'Lava Lounge'" [columns]="footer" [tagline]="'Cocktails like it is 1976.'" [legal]="'© 2026 Lava Lounge Ltd. Please drink responsibly.'"></us-footer-columns></div>
    </main>
  `,
})
export class CocktailBarPage {
  protected readonly footer = footer
  protected readonly menu = menu
  protected readonly nav = nav
  protected readonly nights = nights
  protected readonly reviews = reviews
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
