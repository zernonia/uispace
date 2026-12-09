// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroRotating } from '@registry/angular/hero-rotating'
import { CaseStudy } from '@registry/angular/case-study'
import { FeaturesBento } from '@registry/angular/features-bento'
import { TeamMembers } from '@registry/angular/team-members'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterColumns } from '@registry/angular/footer-columns'
import { InkSmoke } from '@registry-pro/angular/ink-smoke'
import { Kaleidoscope } from '@registry-pro/angular/kaleidoscope'
import { footer, nav, people, results, services, voices, ways, words, themeStyle } from '../template-content/creative-agency'

// Creative agency: Monograph, a four-person agency: black and red, ink smoke under a rotating headline, a case study whose numbers count up, services in a bento, flip-card people, voices and a contact half over a kaleidoscope.
@Component({
  selector: 'demo-creative-agency',
  imports: [Navbar, HeroRotating, CaseStudy, FeaturesBento, TeamMembers, TestimonialsMarquee, ContactSplit, FooterColumns, InkSmoke, Kaleidoscope],
  template: `
    <div data-slot="template-page">
      <main data-template="creative-agency" data-uv-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Monograph'" [links]="nav" [value]="'work'" [cta]="'Start a project'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="ink-smoke">
          <uv-ink-smoke></uv-ink-smoke>
          <uv-hero-rotating [title]="'We make'" [words]="words" [subtitle]="'Monograph is a four-person studio in Porto. We name, draw, animate and launch things for people who care how they look.'" [secondary]="'Studio'" [primary]="'See the work'"></uv-hero-rotating>
        </div>
        <div data-slot="template-section"><uv-case-study [company]="'Halcyon Audio'" [quote]="'They named us, drew us and launched us in six weeks. The motion is what people share; pre-orders did the rest.'" [author]="'Clara Voss'" [byline]="'Founder, Halcyon Audio'" [metrics]="results" [hue]="25"></uv-case-study></div>
        <div data-slot="template-section"><uv-features-bento [title]="'What we do'" [subtitle]="'Four things, done properly.'" [items]="services"></uv-features-bento></div>
        <div data-slot="template-section"><uv-team-members [heading]="'The studio'" [subheading]="'Four people. You meet all of us.'" [people]="people"></uv-team-members></div>
        <div data-slot="template-section"><uv-testimonials-marquee [title]="'Said about us'" [items]="voices"></uv-testimonials-marquee></div>
        <div data-slot="template-section" data-backdrop="kaleidoscope">
          <uv-kaleidoscope [speed]="0.4"></uv-kaleidoscope>
          <uv-contact-split [heading]="'Tell us about it'" [subheading]="'A paragraph is enough. We reply to every message.'" [ways]="ways" [city]="'Porto'" [topics]="['Brand', 'Website', 'Motion', 'Launch']"></uv-contact-split>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Monograph'" [tagline]="'Brands, motion and launches.'" [columns]="footer" [legal]="'© 2026 Monograph Studio Lda.'"></uv-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly people = people
  protected readonly results = results
  protected readonly services = services
  protected readonly voices = voices
  protected readonly ways = ways
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
