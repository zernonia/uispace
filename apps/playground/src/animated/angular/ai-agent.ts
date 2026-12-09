// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroWaitlist } from '@registry/angular/hero-waitlist'
import { LogosMarquee } from '@registry/angular/logos-marquee'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { FeaturesBento } from '@registry/angular/features-bento'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { FaqSearch } from '@registry/angular/faq-search'
import { CtaDownload } from '@registry/angular/cta-download'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Galaxy } from '@registry-pro/angular/galaxy'
import { Nebula } from '@registry-pro/angular/nebula'
import { bento, faqs, footer, labs, menus, plans, platforms, steps, versus, voices, themeStyle } from '../template-content/ai-agent'

// AI research agent: Lumen, an AI that reads 400 sources and cites every sentence: a deep violet page on a drifting galaxy, a mega menu, a waitlist hero, the method told as you scroll, a bento, a comparison and a download on a nebula.
@Component({
  selector: 'demo-ai-agent',
  imports: [NavbarMega, HeroWaitlist, LogosMarquee, FeaturesScroll, FeaturesBento, FeaturesCompare, TestimonialsMarquee, PricingToggle, FaqSearch, CtaDownload, FooterNewsletter, Galaxy, Nebula],
  template: `
    <div data-slot="template-page">
      <main data-template="ai-agent" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'Lumen'" [menus]="menus" [links]="['Pricing', 'Research']" [cta]="'Try Lumen'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="galaxy">
          <uv-galaxy [speed]="0.5"></uv-galaxy>
          <uv-hero-waitlist [heading]="'Research that cites its sources'" [subheading]="'Ask a real question. Lumen reads four hundred papers, filings and pages, argues with itself, and hands you two pages where every sentence links to its source.'" [badge]="'Lumen 2 is in private beta'" [count]="18412" [avatars]="['HI', 'AO', 'JH', 'LF', 'MC']" [button]="'Join the beta'"></uv-hero-waitlist>
        </div>
        <div data-slot="template-section"><uv-logos-marquee [heading]="'Used by research teams at'" [logos]="labs"></uv-logos-marquee></div>
        <div data-slot="template-section"><uv-features-scroll [heading]="'From question to cited brief'" [subheading]="'Scroll through what happens in the nine minutes after you hit enter.'" [items]="steps"></uv-features-scroll></div>
        <div data-slot="template-section"><uv-features-bento [title]="'Built for people who check'" [subtitle]="'The numbers our users quote back to us.'" [items]="bento"></uv-features-bento></div>
        <div data-slot="template-section"><uv-features-compare [heading]="'Not another chatbot'" [subheading]="'What changes when an AI has to show its work.'" [us]="'Lumen'" [them]="'Chat assistants'" [rows]="versus"></uv-features-compare></div>
        <div data-slot="template-section"><uv-testimonials-marquee [title]="'People who click the citations'" [items]="voices"></uv-testimonials-marquee></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Start free, research forever'" [subtitle]="'Five reports a month on us. Upgrade when Lumen becomes part of the job.'" [plans]="plans"></uv-pricing-toggle></div>
        <div data-slot="template-section"><uv-faq-search [title]="'Before you ask Lumen'" [subtitle]="'Ask us these first.'" [items]="faqs"></uv-faq-search></div>
        <div data-slot="template-section" data-backdrop="nebula">
          <uv-nebula></uv-nebula>
          <uv-cta-download [heading]="'Lumen on your desktop'" [subheading]="'Run it on files that never leave your laptop: contracts, lab notebooks, board packs.'" [app]="'Lumen'" [version]="'2.0 beta'" [platforms]="platforms"></uv-cta-download>
        </div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Lumen'" [tagline]="'Research that cites its sources.'" [columns]="footer" [note]="'Made in Edinburgh'"></uv-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly bento = bento
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly labs = labs
  protected readonly menus = menus
  protected readonly plans = plans
  protected readonly platforms = platforms
  protected readonly steps = steps
  protected readonly versus = versus
  protected readonly voices = voices
  protected readonly themeStyle = themeStyle
}
