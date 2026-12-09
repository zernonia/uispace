// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Navbar } from '@registry/solid/navbar'
import { HeroRotating } from '@registry/solid/hero-rotating'
import { CaseStudy } from '@registry/solid/case-study'
import { FeaturesBento } from '@registry/solid/features-bento'
import { TeamMembers } from '@registry/solid/team-members'
import { TestimonialsMarquee } from '@registry/solid/testimonials-marquee'
import { ContactSplit } from '@registry/solid/contact-split'
import { FooterColumns } from '@registry/solid/footer-columns'
import { InkSmoke } from '@registry-pro/solid/ink-smoke'
import { Kaleidoscope } from '@registry-pro/solid/kaleidoscope'
import { footer, nav, people, results, services, voices, ways, words, theme } from '../template-content/creative-agency'

// Creative agency: Monograph, a four-person agency: black and red, ink smoke under a rotating headline, a case study whose numbers count up, services in a bento, flip-card people, voices and a contact half over a kaleidoscope.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="creative-agency" data-uv-scheme="dark" data-template-look="guides" style={theme}>
        <div data-slot="template-section"><Navbar brand={'Monograph'} links={nav} value={'work'} cta={'Start a project'} /></div>
        <div data-slot="template-section" data-backdrop="ink-smoke">
          <InkSmoke />
          <HeroRotating title={'We make'} words={words} subtitle={'Monograph is a four-person studio in Porto. We name, draw, animate and launch things for people who care how they look.'} secondary={'Studio'} primary={'See the work'} />
        </div>
        <div data-slot="template-section"><CaseStudy company={'Halcyon Audio'} quote={'They named us, drew us and launched us in six weeks. The motion is what people share; pre-orders did the rest.'} author={'Clara Voss'} byline={'Founder, Halcyon Audio'} metrics={results} hue={25} /></div>
        <div data-slot="template-section"><FeaturesBento title={'What we do'} subtitle={'Four things, done properly.'} items={services} /></div>
        <div data-slot="template-section"><TeamMembers heading={'The studio'} subheading={'Four people. You meet all of us.'} people={people} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'Said about us'} items={voices} /></div>
        <div data-slot="template-section" data-backdrop="kaleidoscope">
          <Kaleidoscope speed={0.4} />
          <ContactSplit heading={'Tell us about it'} subheading={'A paragraph is enough. We reply to every message.'} ways={ways} city={'Porto'} topics={['Brand', 'Website', 'Motion', 'Launch']} />
        </div>
        <div data-slot="template-section"><FooterColumns brand={'Monograph'} tagline={'Brands, motion and launches.'} columns={footer} legal={'© 2026 Monograph Studio Lda.'} /></div>
      </main>
    </div>
  )
}
