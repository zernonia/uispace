<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // AI research agent: Lumen, an AI that reads 400 sources and cites every sentence: a hero that answers a question in front of you, each number opening its source, on a drifting galaxy; then the method step by step, a comparison, plans and a sign-off on a nebula.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroAnswer from '@registry/svelte/hero-answer.svelte'
  import LogosMarquee from '@registry/svelte/logos-marquee.svelte'
  import FeaturesScroll from '@registry/svelte/features-scroll.svelte'
  import FeaturesBento from '@registry/svelte/features-bento.svelte'
  import FeaturesCompare from '@registry/svelte/features-compare.svelte'
  import TestimonialsMarquee from '@registry/svelte/testimonials-marquee.svelte'
  import PricingToggle from '@registry/svelte/pricing-toggle.svelte'
  import FaqSearch from '@registry/svelte/faq-search.svelte'
  import CtaBanner from '@registry/svelte/cta-banner.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import Galaxy from '@registry/svelte/galaxy.svelte'
  import Nebula from '@registry/svelte/nebula.svelte'
  import { bento, faqs, footer, labs, menus, plans, questions, steps, versus, voices, themeStyle } from '../template-content/ai-agent'
</script>

<div data-slot="template-page">
  <main data-template="ai-agent" data-us="" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><NavbarMega brand={'Lumen'} menus={menus} links={['Pricing', 'Research']} cta={'Start free'} /></div>
    <div data-slot="template-section" data-backdrop="galaxy">
      <Galaxy speed={0.5} />
      <HeroAnswer heading={'Research that cites its sources'} questions={questions} subheading={'Lumen reads four hundred papers and filings, argues with itself, and links every sentence to the line it came from.'} primary={'Start free'} note={'Five reports a month, no card.'} questionsLabel={'Try a question'} />
    </div>
    <div data-slot="template-section"><LogosMarquee logos={labs} heading={'Used by research teams at'} /></div>
    <div data-slot="template-section"><FeaturesScroll heading={'From question to cited brief'} items={steps} subheading={'Scroll through what happens in the nine minutes after you hit enter.'} /></div>
    <div data-slot="template-section"><FeaturesBento title={'Built for people who check'} items={bento} subtitle={'The numbers our users quote back to us.'} /></div>
    <div data-slot="template-section"><FeaturesCompare heading={'Not another chatbot'} rows={versus} subheading={'What changes when an AI has to show its work.'} us={'Lumen'} them={'Chat assistants'} /></div>
    <div data-slot="template-section"><TestimonialsMarquee title={'People who click the citations'} items={voices} /></div>
    <div data-slot="template-section"><PricingToggle title={'Start free, research forever'} plans={plans} subtitle={'Five reports a month on us. Upgrade when Lumen becomes part of the job.'} /></div>
    <div data-slot="template-section"><FaqSearch title={'Before you ask Lumen'} items={faqs} subtitle={'Ask us these first.'} /></div>
    <div data-slot="template-section" data-backdrop="nebula">
      <Nebula />
      <CtaBanner title={'Bring the question you’ve been putting off'} subtitle={'Nine minutes from now you’ll have two pages, and every line will hold.'} primary={'Start free'} />
    </div>
    <div data-slot="template-section"><FooterNewsletter brand={'Lumen'} columns={footer} tagline={'Research that cites its sources.'} note={'Made in Edinburgh'} heading={'The monthly reading list'} text={'Ten papers our users could not stop citing. One email a month.'} placeholder={'you@lab.org'} /></div>
  </main>
</div>
