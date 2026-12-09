import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { EventsList } from './components/uiverse/events-list'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { ContactSplit } from './components/uiverse/contact-split'
import { FooterColumns } from './components/uiverse/footer-columns'
import { LavaLamp } from './components/uiverse-pro/lava-lamp'
import { NeonSign } from './components/uiverse-pro/neon-sign'
import { footer, menu, nav, nights, reviews, ways, themeStyle } from './content'

// Cocktail bar: Lava Lounge, a 1970s cocktail bar: lava lamps glowing behind the hero, drinks and the room, nights to book, reviews and a contact half under a buzzing neon sign.
@Component({
  selector: 'app-cocktail-bar',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterColumns, LavaLamp, NeonSign],
  template: `
    <main data-template="cocktail-bar" data-uv-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'Lava Lounge'" [links]="nav" [value]="'drinks'" [cta]="'Book a booth'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="lava-lamp">
        <uv-lava-lamp [speed]="0.6"></uv-lava-lamp>
        <uv-hero-centered [badge]="'Open Wednesday to Sunday from 5'" [title]="'Pour one out for 1976'" [subtitle]="'Seventies cocktails, fondue and sixty lava lamps in a basement on Mill Hill. Records only; nobody takes requests.'" [primary]="'Book a booth'" [secondary]="'See the drinks'"></uv-hero-centered>
      </div>
      <div data-slot="template-section"><uv-features-alternating [heading]="'Drinks and the room'" [items]="menu"></uv-features-alternating></div>
      <div data-slot="template-section"><uv-events-list [heading]="'Nights'" [subheading]="'Booths go fast on Thursdays.'" [events]="nights"></uv-events-list></div>
      <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'Overheard at the bar'"></uv-reviews-summary></div>
      <div data-slot="template-section" data-backdrop="neon-sign">
        <uv-neon-sign [text]="'OPEN'" [speed]="0.6"></uv-neon-sign>
        <uv-contact-split [heading]="'Book a booth'" [subheading]="'Parties up to twelve; for more, ask about the back bar.'" [ways]="ways" [city]="'Leeds'" [topics]="['A booth', 'A party', 'A class', 'Something else']"></uv-contact-split>
      </div>
      <div data-slot="template-section"><uv-footer-columns [brand]="'Lava Lounge'" [tagline]="'Cocktails like it is 1976.'" [columns]="footer" [legal]="'© 2026 Lava Lounge Ltd. Please drink responsibly.'"></uv-footer-columns></div>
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
