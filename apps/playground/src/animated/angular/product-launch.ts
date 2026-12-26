// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCalendar } from '@registry/angular/hero-calendar'
import { FeaturesShowcase } from '@registry/angular/features-showcase'
import { BentoProduct } from '@registry/angular/bento-product'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { FaqSplit } from '@registry/angular/faq-split'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { FooterColumns } from '@registry/angular/footer-columns'
import { bento, faqs, footer, invites, nav, screens, testimonials, week, themeStyle } from '../template-content/product-launch'

// Product launch: Halo 2.0, a calendar app’s launch: warm and rounded, opening on a week you can send meetings to and watch them move around your focus time, with the new screens, the details in a bento, early users, answers and one thing to do: leave your email.
@Component({
  selector: 'demo-product-launch',
  imports: [Navbar, HeroCalendar, FeaturesShowcase, BentoProduct, TestimonialsGrid, FaqSplit, CtaCountdown, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="product-launch" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Halo'" [links]="nav" [value]="'whats-new'" [cta]="'Get notified'"></us-navbar></div>
        <div data-slot="template-section"><us-hero-calendar [heading]="'A calendar that protects your time'" [days]="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']" [events]="week" [subheading]="'Mark the hours you need to think. Halo 2.0 moves meetings around them, and tells everyone why.'" [button]="'Get notified'" [note]="'One email, the minute it’s live. Free for everyone on Halo 1.'" [invites]="invites" [invite]="'Send it a meeting'" [hint]="'Drag a meeting onto a focus block.'" [moved]="'{title} moved to {when}. {who} knows why.'"></us-hero-calendar></div>
        <div data-slot="template-section"><us-features-showcase [title]="'Three things your calendar never did'" [items]="screens" [subtitle]="'Pick one, or let it play.'" [interval]="5000"></us-features-showcase></div>
        <div data-slot="template-section"><us-bento-product [title]="'Then it gets out of the way'" [cards]="bento"></us-bento-product></div>
        <div data-slot="template-section"><us-testimonials-grid [title]="'12,000 people had it early'" [items]="testimonials" [subtitle]="'What they told us after a month with the beta.'"></us-testimonials-grid></div>
        <div data-slot="template-section"><us-faq-split [title]="'Before launch day'" [items]="faqs" [subtitle]="'Anything else? hello@halo.app, and a person answers.'"></us-faq-split></div>
        <div data-slot="template-section"><us-cta-countdown [title]="'Halo 2.0 is out in'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [subtitle]="'Leave your email and be first through the door.'" [button]="'Get notified'"></us-cta-countdown></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Halo'" [columns]="footer" [tagline]="'The calendar that protects your time.'" [legal]="'© 2026 Halo Calendar Co.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly bento = bento
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly invites = invites
  protected readonly nav = nav
  protected readonly screens = screens
  protected readonly testimonials = testimonials
  protected readonly week = week
  protected readonly themeStyle = themeStyle
}
