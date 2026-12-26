import { Component } from '@angular/core'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroSplit } from './components/uispace/hero-split'
import { FeaturesBento } from './components/uispace/features-bento'
import { ProductDetail } from './components/uispace/product-detail'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { FaqSplit } from './components/uispace/faq-split'
import { CtaEmail } from './components/uispace/cta-email'
import { FooterColumns } from './components/uispace/footer-columns'
import { Ferrofluid } from './components/uispace-pro/ferrofluid'
import { Metaballs } from './components/uispace-pro/metaballs'
import { details, faqs, footer, menus, points, reviews, shades, tiles, themeStyle } from './content'

// Hardware product: Ferro, a speaker with a magnetic-fluid driver: a dark page whose hero sits beside living ferrofluid, a bento of measured numbers, the product page, reviews, answers and a sign-up over drifting metaballs.
@Component({
  selector: 'app-audio-hardware',
  imports: [NavbarMega, HeroSplit, FeaturesBento, ProductDetail, ReviewsSummary, FaqSplit, CtaEmail, FooterColumns, Ferrofluid, Metaballs],
  template: `
    <main data-template="audio-hardware" data-us="" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar-mega [brand]="'Ferro'" [menus]="menus" [links]="['Reviews', 'Support']" [cta]="'Buy Ferro One'"></us-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="ferrofluid">
        <us-ferrofluid [speed]="0.6"></us-ferrofluid>
        <us-hero-split [title]="'Bass you can see moving'" [subtitle]="'Ferro One uses a drop of magnetic fluid instead of rubber, so the driver moves further and stops cleaner. It is the deepest sound we have heard from a bookshelf.'" [points]="points" [cta]="'Buy Ferro One'"></us-hero-split>
      </div>
      <div data-slot="template-section"><us-features-bento [title]="'Measured, then published'" [items]="tiles" [subtitle]="'The numbers our lab and an independent one agree on.'"></us-features-bento></div>
      <div data-slot="template-section"><us-product-detail [name]="'Ferro One'" [price]="890" [description]="'A powered bookshelf speaker with a ferrofluid-damped driver, room tuning and every input you need.'" [colors]="shades" [sizes]="['Single', 'Pair']" [details]="details" [rating]="4.9" [reviews]="642"></us-product-detail></div>
      <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'From people who listen closely'"></us-reviews-summary></div>
      <div data-slot="template-section"><us-faq-split [title]="'How it works'" [items]="faqs" [subtitle]="'Or book an hour in a listening room.'"></us-faq-split></div>
      <div data-slot="template-section" data-backdrop="metaballs">
        <us-metaballs></us-metaballs>
        <us-cta-email [title]="'Engineering notes, when we have them'" [subtitle]="'How the driver works, what we measured and what we got wrong.'" [placeholder]="'you@email.com'" [button]="'Subscribe'"></us-cta-email>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'Ferro'" [columns]="footer" [tagline]="'Speakers with a magnetic heart.'" [legal]="'© 2026 Ferro Audio GmbH'"></us-footer-columns></div>
    </main>
  `,
})
export class AudioHardwarePage {
  protected readonly details = details
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly points = points
  protected readonly reviews = reviews
  protected readonly shades = shades
  protected readonly tiles = tiles
  protected readonly themeStyle = themeStyle
}
