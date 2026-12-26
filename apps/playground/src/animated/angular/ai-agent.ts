// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroAnswer } from '@registry/angular/hero-answer'
import { LogosMarquee } from '@registry/angular/logos-marquee'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { FeaturesBento } from '@registry/angular/features-bento'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { FaqSearch } from '@registry/angular/faq-search'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Galaxy } from '@registry/angular/galaxy'
import { Nebula } from '@registry/angular/nebula'
import { bento, faqs, footer, labs, menus, plans, questions, steps, versus, voices, themeStyle } from '../template-content/ai-agent'

// AI research agent: Lumen, an AI that reads 400 sources and cites every sentence: a hero that answers a question in front of you, each number opening its source, on a drifting galaxy; then the method step by step, a comparison, plans and a sign-off on a nebula.
@Component({
  selector: 'demo-ai-agent',
  imports: [NavbarMega, HeroAnswer, LogosMarquee, FeaturesScroll, FeaturesBento, FeaturesCompare, TestimonialsMarquee, PricingToggle, FaqSearch, CtaBanner, FooterNewsletter, Galaxy, Nebula],
  template: `
    <div data-slot="template-page">
      <main data-template="ai-agent" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'Lumen'" [menus]="menus" [links]="['Pricing', 'Research']" [cta]="'Start free'"></us-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="galaxy">
          <us-galaxy [speed]="0.5"></us-galaxy>
          <us-hero-answer [heading]="'Research that cites its sources'" [questions]="questions" [subheading]="'Lumen reads four hundred papers and filings, argues with itself, and links every sentence to the line it came from.'" [primary]="'Start free'" [note]="'Five reports a month, no card.'" [questionsLabel]="'Try a question'"></us-hero-answer>
        </div>
        <div data-slot="template-section"><us-logos-marquee [logos]="labs" [heading]="'Used by research teams at'"></us-logos-marquee></div>
        <div data-slot="template-section"><us-features-scroll [heading]="'From question to cited brief'" [items]="steps" [subheading]="'Scroll through what happens in the nine minutes after you hit enter.'"></us-features-scroll></div>
        <div data-slot="template-section"><us-features-bento [title]="'Built for people who check'" [items]="bento" [subtitle]="'The numbers our users quote back to us.'"></us-features-bento></div>
        <div data-slot="template-section"><us-features-compare [heading]="'Not another chatbot'" [rows]="versus" [subheading]="'What changes when an AI has to show its work.'" [us]="'Lumen'" [them]="'Chat assistants'"></us-features-compare></div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'People who click the citations'" [items]="voices"></us-testimonials-marquee></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Start free, research forever'" [plans]="plans" [subtitle]="'Five reports a month on us. Upgrade when Lumen becomes part of the job.'"></us-pricing-toggle></div>
        <div data-slot="template-section"><us-faq-search [title]="'Before you ask Lumen'" [items]="faqs" [subtitle]="'Ask us these first.'"></us-faq-search></div>
        <div data-slot="template-section" data-backdrop="nebula">
          <us-nebula></us-nebula>
          <us-cta-banner [title]="'Bring the question you’ve been putting off'" [subtitle]="'Nine minutes from now you’ll have two pages, and every line will hold.'" [primary]="'Start free'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Lumen'" [columns]="footer" [tagline]="'Research that cites its sources.'" [note]="'Made in Edinburgh'" [heading]="'The monthly reading list'" [text]="'Ten papers our users could not stop citing. One email a month.'" [placeholder]="'you@lab.org'"></us-footer-newsletter></div>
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
  protected readonly questions = questions
  protected readonly steps = steps
  protected readonly versus = versus
  protected readonly voices = voices
  protected readonly themeStyle = themeStyle
}
