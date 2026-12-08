import { Component } from '@angular/core'
import { BannerAnnouncement } from './components/uiverse/banner-announcement'
import { Navbar } from './components/uiverse/navbar'
import { HeroRotating } from './components/uiverse/hero-rotating'
import { LogosMarquee } from './components/uiverse/logos-marquee'
import { FeaturesTabs } from './components/uiverse/features-tabs'
import { StatsCards } from './components/uiverse/stats-cards'
import { TestimonialsCarousel } from './components/uiverse/testimonials-carousel'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { FaqSplit } from './components/uiverse/faq-split'
import { CtaBanner } from './components/uiverse/cta-banner'
import { FooterColumns } from './components/uiverse/footer-columns'
import { faqs, featureTabs, footerColumns, heroWords, logoNames, navLinks, plans, statCards, testimonials } from './content'

// SaaS landing page: A complete product landing page: announcement, hero with a rotating word, logos, features as tabs, stats, testimonials, pricing, FAQ and a closing CTA.
@Component({
  selector: 'app-saas-landing',
  imports: [BannerAnnouncement, Navbar, HeroRotating, LogosMarquee, FeaturesTabs, StatsCards, TestimonialsCarousel, PricingToggle, FaqSplit, CtaBanner, FooterColumns],
  template: `
    <main>
      <uv-banner-announcement [tag]="'New'" [text]="'Twenty new blocks just landed, from pricing sliders to cookie notices.'" [link]="'See what’s new'"></uv-banner-announcement>
      <uv-navbar [brand]="'Acme'" [links]="navLinks" [value]="'product'" [cta]="'Get started'"></uv-navbar>
      <uv-hero-rotating [title]="'Build interfaces that'" [words]="heroWords" [subtitle]="'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'" [secondary]="'Read the docs'"></uv-hero-rotating>
      <uv-logos-marquee [heading]="'Trusted by teams shipping every day'" [logos]="logoNames"></uv-logos-marquee>
      <uv-features-tabs [title]="'One library, every surface'" [subtitle]="'Pick a tab or let it play.'" [items]="featureTabs"></uv-features-tabs>
      <uv-stats-cards [items]="statCards"></uv-stats-cards>
      <uv-testimonials-carousel [heading]="'Loved by people who ship'" [items]="testimonials"></uv-testimonials-carousel>
      <uv-pricing-toggle [title]="'Simple pricing'" [subtitle]="'Start free. Upgrade when your team grows.'" [plans]="plans"></uv-pricing-toggle>
      <uv-faq-split [title]="'Questions, answered'" [subtitle]="'Can’t find what you need? Write to us and a person will reply.'" [items]="faqs"></uv-faq-split>
      <uv-cta-banner [title]="'Ship motion you’re proud of'" [subtitle]="'Start with the open components today. Upgrade to Pro when you want the WebGL scenes.'" [primary]="'Start building'" [secondary]="'Talk to us'"></uv-cta-banner>
      <uv-footer-columns [brand]="'Acme'" [tagline]="'Interfaces that move the way people expect.'" [columns]="footerColumns" [legal]="'© 2026 Acme Inc. All rights reserved.'"></uv-footer-columns>
    </main>
  `,
})
export class SaasLandingPage {
  protected readonly faqs = faqs
  protected readonly featureTabs = featureTabs
  protected readonly footerColumns = footerColumns
  protected readonly heroWords = heroWords
  protected readonly logoNames = logoNames
  protected readonly navLinks = navLinks
  protected readonly plans = plans
  protected readonly statCards = statCards
  protected readonly testimonials = testimonials
}
