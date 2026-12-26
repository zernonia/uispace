// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BannerAnnouncement } from '@registry/angular/banner-announcement'
import { Navbar } from '@registry/angular/navbar'
import { HeroProduct } from '@registry/angular/hero-product'
import { LogosMarquee } from '@registry/angular/logos-marquee'
import { FeaturesShowcase } from '@registry/angular/features-showcase'
import { BentoProduct } from '@registry/angular/bento-product'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { FaqSplit } from '@registry/angular/faq-split'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterColumns } from '@registry/angular/footer-columns'
import { app, bento, faqs, footer, nav, plans, reviews, showcase, studios, themeStyle } from '../template-content/saas-landing'

// SaaS landing page: Tally, invoicing for small studios: a hero with the real app in it, features whose screens slide in, a bento of live product moments, reviews, pricing and FAQ, framed by hairline layout guides.
@Component({
  selector: 'demo-saas-landing',
  imports: [BannerAnnouncement, Navbar, HeroProduct, LogosMarquee, FeaturesShowcase, BentoProduct, TestimonialsGrid, PricingToggle, FaqSplit, CtaBanner, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="saas-landing" data-us="" data-us-scheme="light" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-banner-announcement [text]="'Bank matching now handles split payments.'" [tag]="'New'" [link]="'Read how'"></us-banner-announcement></div>
        <div data-slot="template-section"><us-navbar [brand]="'Tally'" [links]="nav" [value]="'product'" [cta]="'Start free'"></us-navbar></div>
        <div data-slot="template-section"><us-hero-product [title]="'Get paid before the coffee gets cold'" [app]="app" [badge]="'Invoices now chase themselves'" [highlight]="'coffee gets cold'" [subtitle]="'Tally sends the invoice, nudges the client on day three and matches the payment when it lands, so the studio can get back to the work.'" [primary]="'Start a free month'" [secondary]="'See it in 90 seconds'" [note]="'No card needed. Leave by deleting your account.'"></us-hero-product></div>
        <div data-slot="template-section"><us-logos-marquee [logos]="studios" [heading]="'2,400 studios send their invoices with Tally'"></us-logos-marquee></div>
        <div data-slot="template-section"><us-features-showcase [title]="'Everything between “sent” and “paid”'" [items]="showcase" [eyebrow]="'Inside Tally'" [subtitle]="'Four screens you will actually use. The rest of the app stays out of your way.'"></us-features-showcase></div>
        <div data-slot="template-section"><us-bento-product [title]="'Less admin. Same clients, fewer awkward emails.'" [cards]="bento" [eyebrow]="'Why studios switch'"></us-bento-product></div>
        <div data-slot="template-section"><us-testimonials-grid [title]="'Studios that stopped chasing'" [items]="reviews" [subtitle]="'From one-person illustration studios to twelve-seat agencies.'"></us-testimonials-grid></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Priced like a tool, not a tax'" [plans]="plans" [subtitle]="'Free for your first five invoices a month. No fees on bank transfers, ever.'"></us-pricing-toggle></div>
        <div data-slot="template-section"><us-faq-split [title]="'Before you switch'" [items]="faqs" [subtitle]="'Still unsure? Email hello@tally.studio and a person who builds Tally will answer.'"></us-faq-split></div>
        <div data-slot="template-section"><us-cta-banner [title]="'Send your next invoice from Tally'" [subtitle]="'Import your clients in two minutes. Your first month on Studio is on us.'" [primary]="'Start a free month'" [secondary]="'Book a walkthrough'"></us-cta-banner></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Tally'" [columns]="footer" [tagline]="'Invoicing for studios who would rather be making things.'" [legal]="'© 2026 Tally Labs Ltd. Made in Bristol.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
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
