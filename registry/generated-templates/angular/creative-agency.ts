import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroRotating } from './components/uispace/hero-rotating'
import { CaseStudy } from './components/uispace/case-study'
import { FeaturesBento } from './components/uispace/features-bento'
import { TeamMembers } from './components/uispace/team-members'
import { TestimonialsMarquee } from './components/uispace/testimonials-marquee'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterColumns } from './components/uispace/footer-columns'
import { InkSmoke } from './components/uispace-pro/ink-smoke'
import { Kaleidoscope } from './components/uispace-pro/kaleidoscope'
import { footer, nav, people, results, services, voices, ways, words, themeStyle } from './content'

// Creative agency: Monograph, a four-person agency: black and red, ink smoke under a rotating headline, a case study whose numbers count up, services in a bento, flip-card people, voices and a contact half over a kaleidoscope.
@Component({
  selector: 'app-creative-agency',
  imports: [Navbar, HeroRotating, CaseStudy, FeaturesBento, TeamMembers, TestimonialsMarquee, ContactSplit, FooterColumns, InkSmoke, Kaleidoscope],
  template: `
    <main data-template="creative-agency" data-us="" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Monograph'" [links]="nav" [value]="'work'" [cta]="'Start a project'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="ink-smoke">
        <us-ink-smoke></us-ink-smoke>
        <us-hero-rotating [title]="'We make'" [words]="words" [subtitle]="'Monograph is a four-person studio in Porto. We name, draw, animate and launch things for people who care how they look.'" [primary]="'See the work'" [secondary]="'Studio'"></us-hero-rotating>
      </div>
      <div data-slot="template-section"><us-case-study [company]="'Halcyon Audio'" [quote]="'They named us, drew us and launched us in six weeks. The motion is what people share; pre-orders did the rest.'" [author]="'Clara Voss'" [metrics]="results" [byline]="'Founder, Halcyon Audio'" [hue]="25"></us-case-study></div>
      <div data-slot="template-section"><us-features-bento [title]="'What we do'" [items]="services" [subtitle]="'Four things, done properly.'"></us-features-bento></div>
      <div data-slot="template-section"><us-team-members [heading]="'The studio'" [people]="people" [subheading]="'Four people. You meet all of us.'"></us-team-members></div>
      <div data-slot="template-section"><us-testimonials-marquee [title]="'Said about us'" [items]="voices"></us-testimonials-marquee></div>
      <div data-slot="template-section" data-backdrop="kaleidoscope">
        <us-kaleidoscope [speed]="0.4"></us-kaleidoscope>
        <us-contact-split [heading]="'Tell us about it'" [ways]="ways" [subheading]="'A paragraph is enough. We reply to every message.'" [topics]="['Brand', 'Website', 'Motion', 'Launch']" [city]="'Porto'"></us-contact-split>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'Monograph'" [columns]="footer" [tagline]="'Brands, motion and launches.'" [legal]="'© 2026 Monograph Studio Lda.'"></us-footer-columns></div>
    </main>
  `,
})
export class CreativeAgencyPage {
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
