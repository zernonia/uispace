<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Creative agency: Monograph, a four-person agency: black and red, ink smoke under a rotating headline, a case study whose numbers count up, services in a bento, flip-card people, voices and a contact half over a kaleidoscope.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroRotating from '@registry/svelte/hero-rotating.svelte'
  import CaseStudy from '@registry/svelte/case-study.svelte'
  import FeaturesBento from '@registry/svelte/features-bento.svelte'
  import TeamMembers from '@registry/svelte/team-members.svelte'
  import TestimonialsMarquee from '@registry/svelte/testimonials-marquee.svelte'
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import InkSmoke from '@registry-pro/svelte/ink-smoke.svelte'
  import Kaleidoscope from '@registry-pro/svelte/kaleidoscope.svelte'
  import { footer, nav, people, results, services, voices, ways, words, themeStyle } from '../template-content/creative-agency'
</script>

<div data-slot="template-page">
  <main data-template="creative-agency" data-us="" data-us-scheme="dark" data-template-look="guides" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Monograph'} links={nav} value={'work'} cta={'Start a project'} /></div>
    <div data-slot="template-section" data-backdrop="ink-smoke">
      <InkSmoke />
      <HeroRotating title={'We make'} words={words} subtitle={'Monograph is a four-person studio in Porto. We name, draw, animate and launch things for people who care how they look.'} primary={'See the work'} secondary={'Studio'} />
    </div>
    <div data-slot="template-section"><CaseStudy company={'Halcyon Audio'} quote={'They named us, drew us and launched us in six weeks. The motion is what people share; pre-orders did the rest.'} author={'Clara Voss'} metrics={results} byline={'Founder, Halcyon Audio'} hue={25} /></div>
    <div data-slot="template-section"><FeaturesBento title={'What we do'} items={services} subtitle={'Four things, done properly.'} /></div>
    <div data-slot="template-section"><TeamMembers heading={'The studio'} people={people} subheading={'Four people. You meet all of us.'} /></div>
    <div data-slot="template-section"><TestimonialsMarquee title={'Said about us'} items={voices} /></div>
    <div data-slot="template-section" data-backdrop="kaleidoscope">
      <Kaleidoscope speed={0.4} />
      <ContactSplit heading={'Tell us about it'} ways={ways} subheading={'A paragraph is enough. We reply to every message.'} topics={['Brand', 'Website', 'Motion', 'Launch']} city={'Porto'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'Monograph'} columns={footer} tagline={'Brands, motion and launches.'} legal={'© 2026 Monograph Studio Lda.'} /></div>
  </main>
</div>
