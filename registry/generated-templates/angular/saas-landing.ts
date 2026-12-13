import { Component } from '@angular/core'
import { BannerAnnouncement } from './components/uispace/banner-announcement'
import { Navbar } from './components/uispace/navbar'
import { HeroProduct } from './components/uispace/hero-product'
import { LogosMarquee } from './components/uispace/logos-marquee'
import { FeaturesShowcase } from './components/uispace/features-showcase'
import { BentoProduct } from './components/uispace/bento-product'
import { TestimonialsGrid } from './components/uispace/testimonials-grid'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { FaqSplit } from './components/uispace/faq-split'
import { CtaBanner } from './components/uispace/cta-banner'
import { FooterColumns } from './components/uispace/footer-columns'
import { app, bento, faqs, footer, nav, plans, reviews, showcase, studios, themeStyle } from './content'

// SaaS landing page: Tally, invoicing for small studios: a hero with the real app in it, features whose screens slide in, a bento of live product moments, reviews, pricing and FAQ, framed by hairline layout guides.
@Component({
  selector: 'app-saas-landing',
  imports: [BannerAnnouncement, Navbar, HeroProduct, LogosMarquee, FeaturesShowcase, BentoProduct, TestimonialsGrid, PricingToggle, FaqSplit, CtaBanner, FooterColumns],
  template: `
    <main data-template="saas-landing" data-us-scheme="light" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-banner-announcement [tag]="'New'" [text]="'Bank matching now handles split payments.'" [link]="'Read how'"></us-banner-announcement></div>
      <div data-slot="template-section"><us-navbar [brand]="'Tally'" [links]="nav" [value]="'product'" [cta]="'Start free'"></us-navbar></div>
      <div data-slot="template-section"><us-hero-product [badge]="'Invoices now chase themselves'" [title]="'Get paid before the coffee gets cold'" [highlight]="'coffee gets cold'" [subtitle]="'Tally sends the invoice, nudges the client on day three and matches the payment when it lands, so the studio can get back to the work.'" [primary]="'Start a free month'" [secondary]="'See it in 90 seconds'" [note]="'No card needed. Leave by deleting your account.'" [app]="app"></us-hero-product></div>
      <div data-slot="template-section"><us-logos-marquee [heading]="'2,400 studios send their invoices with Tally'" [logos]="studios"></us-logos-marquee></div>
      <div data-slot="template-section"><us-features-showcase [eyebrow]="'Inside Tally'" [title]="'Everything between “sent” and “paid”'" [subtitle]="'Four screens you will actually use. The rest of the app stays out of your way.'" [items]="showcase"></us-features-showcase></div>
      <div data-slot="template-section"><us-bento-product [eyebrow]="'Why studios switch'" [title]="'Less admin. Same clients, fewer awkward emails.'" [cards]="bento"></us-bento-product></div>
      <div data-slot="template-section"><us-testimonials-grid [title]="'Studios that stopped chasing'" [subtitle]="'From one-person illustration studios to twelve-seat agencies.'" [items]="reviews"></us-testimonials-grid></div>
      <div data-slot="template-section"><us-pricing-toggle [title]="'Priced like a tool, not a tax'" [subtitle]="'Free for your first five invoices a month. No fees on bank transfers, ever.'" [plans]="plans"></us-pricing-toggle></div>
      <div data-slot="template-section"><us-faq-split [title]="'Before you switch'" [subtitle]="'Still unsure? Email hello@tally.studio and a person who builds Tally will answer.'" [items]="faqs"></us-faq-split></div>
      <div data-slot="template-section"><us-cta-banner [title]="'Send your next invoice from Tally'" [subtitle]="'Import your clients in two minutes. Your first month on Studio is on us.'" [primary]="'Start a free month'" [secondary]="'Book a walkthrough'"></us-cta-banner></div>
      <div data-slot="template-section"><us-footer-columns [brand]="'Tally'" [tagline]="'Invoicing for studios who would rather be making things.'" [columns]="footer" [legal]="'© 2026 Tally Labs Ltd. Made in Bristol.'"></us-footer-columns></div>
    </main>
  `,
})
export class SaasLandingPage {
  protected readonly app = app
  protected readonly bento = bento
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly plans = plans
  protected readonly reviews = reviews
  protected readonly showcase = showcase
  protected readonly studios = studios
  protected readonly themeStyle = themeStyle
}
