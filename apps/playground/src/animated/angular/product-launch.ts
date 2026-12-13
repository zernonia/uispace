// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BannerAnnouncement } from '@registry/angular/banner-announcement'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { FeaturesShowcase } from '@registry/angular/features-showcase'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { FaqSearch } from '@registry/angular/faq-search'
import { FooterColumns } from '@registry/angular/footer-columns'
import { details, faqs, footer, nav, screens, testimonials, themeStyle } from '../template-content/product-launch'

// Product launch: Halo 2.0, a calendar app’s launch: warm and rounded, with a countdown, screens of the new app sliding in, the details in alternating rows, voices from the beta and searchable FAQs.
@Component({
  selector: 'demo-product-launch',
  imports: [BannerAnnouncement, Navbar, HeroCentered, CtaCountdown, FeaturesShowcase, FeaturesAlternating, TestimonialsMarquee, FaqSearch, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="product-launch" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-banner-announcement [tag]="'Beta'" [text]="'12,000 people have tried Halo 2.0 early. Join the last beta cohort this week.'" [link]="'Join the beta'"></us-banner-announcement></div>
        <div data-slot="template-section"><us-navbar [brand]="'Halo'" [links]="nav" [value]="'whats-new'" [cta]="'Get notified'"></us-navbar></div>
        <div data-slot="template-section"><us-hero-centered [badge]="'Halo 2.0 · rebuilt from scratch'" [title]="'A calendar that protects your time'" [subtitle]="'Halo 2.0 moves meetings around your focus, finds times across time zones and hands you a three-line brief every morning.'" [primary]="'Get notified at launch'" [secondary]="'Watch the film'"></us-hero-centered></div>
        <div data-slot="template-section"><us-cta-countdown [title]="'Halo 2.0 is almost here'" [subtitle]="'Free for everyone on Halo 1. We’ll email you the minute it’s live, and never again unless you ask.'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4"></us-cta-countdown></div>
        <div data-slot="template-section"><us-features-showcase [eyebrow]="'What’s new'" [title]="'Three things your calendar never did'" [subtitle]="'Pick one, or let it play.'" [items]="screens" [interval]="5000"></us-features-showcase></div>
        <div data-slot="template-section"><us-features-alternating [heading]="'And it gets out of the way'" [items]="details"></us-features-alternating></div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'From the beta'" [items]="testimonials"></us-testimonials-marquee></div>
        <div data-slot="template-section"><us-faq-search [title]="'Questions about 2.0'" [subtitle]="'Search, or ask us on launch day.'" [items]="faqs"></us-faq-search></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Halo'" [tagline]="'The calendar that protects your time.'" [columns]="footer" [legal]="'© 2026 Halo Calendar Co.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly details = details
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly screens = screens
  protected readonly testimonials = testimonials
  protected readonly themeStyle = themeStyle
}
