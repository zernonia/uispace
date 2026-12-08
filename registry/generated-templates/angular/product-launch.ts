import { Component } from '@angular/core'
import { BannerAnnouncement } from './components/uiverse/banner-announcement'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { CtaCountdown } from './components/uiverse/cta-countdown'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { FaqSearch } from './components/uiverse/faq-search'
import { FooterColumns } from './components/uiverse/footer-columns'
import { faqs, featureRows, footerColumns, navLinks, testimonials } from './content'

// Product launch: A launch page that counts down: announcement bar, centred hero, countdown, features in alternating rows, a testimonial marquee and searchable FAQs.
@Component({
  selector: 'app-product-launch',
  imports: [BannerAnnouncement, Navbar, HeroCentered, CtaCountdown, FeaturesAlternating, TestimonialsMarquee, FaqSearch, FooterColumns],
  template: `
    <main>
      <uv-banner-announcement [tag]="'New'" [text]="'Twenty new blocks just landed, from pricing sliders to cookie notices.'" [link]="'See what’s new'"></uv-banner-announcement>
      <uv-navbar [brand]="'Acme'" [links]="navLinks" [value]="'product'" [cta]="'Get started'"></uv-navbar>
      <uv-hero-centered [badge]="'50 Pro shaders are here'" [title]="'Motion that feels native, in every framework'" [subtitle]="'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'" [primary]="'Browse components'" [secondary]="'Read the docs'"></uv-hero-centered>
      <uv-cta-countdown [title]="'uiverse Pro 2.0 launches soon'" [subtitle]="'Forty new WebGL scenes and a block builder. Get a reminder when it’s out.'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4"></uv-cta-countdown>
      <uv-features-alternating [heading]="'Built for the details'" [items]="featureRows"></uv-features-alternating>
      <uv-testimonials-marquee [title]="'Loved by people who ship'" [items]="testimonials"></uv-testimonials-marquee>
      <uv-faq-search [title]="'How can we help?'" [subtitle]="'Search the questions people ask most.'" [items]="faqs"></uv-faq-search>
      <uv-footer-columns [brand]="'Acme'" [tagline]="'Interfaces that move the way people expect.'" [columns]="footerColumns" [legal]="'© 2026 Acme Inc. All rights reserved.'"></uv-footer-columns>
    </main>
  `,
})
export class ProductLaunchPage {
  protected readonly Date = Date
  protected readonly faqs = faqs
  protected readonly featureRows = featureRows
  protected readonly footerColumns = footerColumns
  protected readonly navLinks = navLinks
  protected readonly testimonials = testimonials
}
