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
      <main data-template="saas-landing" data-uv-scheme="light" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-banner-announcement [tag]="'New'" [text]="'Bank matching now handles split payments.'" [link]="'Read how'"></uv-banner-announcement></div>
        <div data-slot="template-section"><uv-navbar [brand]="'Tally'" [links]="nav" [value]="'product'" [cta]="'Start free'"></uv-navbar></div>
        <div data-slot="template-section"><uv-hero-product [badge]="'Invoices now chase themselves'" [title]="'Get paid before the coffee gets cold'" [highlight]="'coffee gets cold'" [subtitle]="'Tally sends the invoice, nudges the client on day three and matches the payment when it lands, so the studio can get back to the work.'" [primary]="'Start a free month'" [secondary]="'See it in 90 seconds'" [note]="'No card needed. Leave by deleting your account.'" [app]="app"></uv-hero-product></div>
        <div data-slot="template-section"><uv-logos-marquee [heading]="'2,400 studios send their invoices with Tally'" [logos]="studios"></uv-logos-marquee></div>
        <div data-slot="template-section"><uv-features-showcase [eyebrow]="'Inside Tally'" [title]="'Everything between “sent” and “paid”'" [subtitle]="'Four screens you will actually use. The rest of the app stays out of your way.'" [items]="showcase"></uv-features-showcase></div>
        <div data-slot="template-section"><uv-bento-product [eyebrow]="'Why studios switch'" [title]="'Less admin. Same clients, fewer awkward emails.'" [cards]="bento"></uv-bento-product></div>
        <div data-slot="template-section"><uv-testimonials-grid [title]="'Studios that stopped chasing'" [subtitle]="'From one-person illustration studios to twelve-seat agencies.'" [items]="reviews"></uv-testimonials-grid></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Priced like a tool, not a tax'" [subtitle]="'Free for your first five invoices a month. No fees on bank transfers, ever.'" [plans]="plans"></uv-pricing-toggle></div>
        <div data-slot="template-section"><uv-faq-split [title]="'Before you switch'" [subtitle]="'Still unsure? Email hello@tally.studio and a person who builds Tally will answer.'" [items]="faqs"></uv-faq-split></div>
        <div data-slot="template-section"><uv-cta-banner [title]="'Send your next invoice from Tally'" [subtitle]="'Import your clients in two minutes. Your first month on Studio is on us.'" [primary]="'Start a free month'" [secondary]="'Book a walkthrough'"></uv-cta-banner></div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Tally'" [tagline]="'Invoicing for studios who would rather be making things.'" [columns]="footer" [legal]="'© 2026 Tally Labs Ltd. Made in Bristol.'"></uv-footer-columns></div>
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
