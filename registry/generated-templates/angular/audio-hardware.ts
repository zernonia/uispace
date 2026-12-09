import { Component } from '@angular/core'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroSplit } from './components/uiverse/hero-split'
import { FeaturesBento } from './components/uiverse/features-bento'
import { ProductDetail } from './components/uiverse/product-detail'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { FaqSplit } from './components/uiverse/faq-split'
import { CtaEmail } from './components/uiverse/cta-email'
import { FooterColumns } from './components/uiverse/footer-columns'
import { Ferrofluid } from './components/uiverse-pro/ferrofluid'
import { Metaballs } from './components/uiverse-pro/metaballs'
import { details, faqs, footer, menus, points, reviews, shades, tiles, themeStyle } from './content'

// Hardware product: Ferro, a speaker with a magnetic-fluid driver: a dark page whose hero sits beside living ferrofluid, a bento of measured numbers, the product page, reviews, answers and a sign-up over drifting metaballs.
@Component({
  selector: 'app-audio-hardware',
  imports: [NavbarMega, HeroSplit, FeaturesBento, ProductDetail, ReviewsSummary, FaqSplit, CtaEmail, FooterColumns, Ferrofluid, Metaballs],
  template: `
    <main data-template="audio-hardware" data-uv-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar-mega [brand]="'Ferro'" [menus]="menus" [links]="['Reviews', 'Support']" [cta]="'Buy Ferro One'"></uv-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="ferrofluid">
        <uv-ferrofluid [speed]="0.6"></uv-ferrofluid>
        <uv-hero-split [title]="'Bass you can see moving'" [subtitle]="'Ferro One uses a drop of magnetic fluid instead of rubber, so the driver moves further and stops cleaner. It is the deepest sound we have heard from a bookshelf.'" [points]="points" [cta]="'Buy Ferro One'"></uv-hero-split>
      </div>
      <div data-slot="template-section"><uv-features-bento [title]="'Measured, then published'" [subtitle]="'The numbers our lab and an independent one agree on.'" [items]="tiles"></uv-features-bento></div>
      <div data-slot="template-section"><uv-product-detail [name]="'Ferro One'" [price]="890" [description]="'A powered bookshelf speaker with a ferrofluid-damped driver, room tuning and every input you need.'" [colors]="shades" [sizes]="['Single', 'Pair']" [details]="details" [rating]="4.9" [reviews]="642"></uv-product-detail></div>
      <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'From people who listen closely'"></uv-reviews-summary></div>
      <div data-slot="template-section"><uv-faq-split [title]="'How it works'" [subtitle]="'Or book an hour in a listening room.'" [items]="faqs"></uv-faq-split></div>
      <div data-slot="template-section" data-backdrop="metaballs">
        <uv-metaballs></uv-metaballs>
        <uv-cta-email [title]="'Engineering notes, when we have them'" [subtitle]="'How the driver works, what we measured and what we got wrong.'" [placeholder]="'you@email.com'" [button]="'Subscribe'"></uv-cta-email>
      </div>
      <div data-slot="template-section"><uv-footer-columns [brand]="'Ferro'" [tagline]="'Speakers with a magnetic heart.'" [columns]="footer" [legal]="'© 2026 Ferro Audio GmbH'"></uv-footer-columns></div>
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
