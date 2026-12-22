import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroWaitlist } from './components/uispace/hero-waitlist'
import { LogosMarquee } from './components/uispace/logos-marquee'
import { FeaturesScroll } from './components/uispace/features-scroll'
import { FeaturesBento } from './components/uispace/features-bento'
import { FeaturesCompare } from './components/uispace/features-compare'
import { TestimonialsMarquee } from './components/uispace/testimonials-marquee'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { FaqSearch } from './components/uispace/faq-search'
import { CtaDownload } from './components/uispace/cta-download'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Galaxy } from './components/uispace/galaxy'
import { Nebula } from './components/uispace/nebula'
import { bento, faqs, footer, labs, menus, plans, platforms, steps, versus, voices, theme } from './content'

// AI research agent: Lumen, an AI that reads 400 sources and cites every sentence: a deep violet page on a drifting galaxy, a mega menu, a waitlist hero, the method told as you scroll, a bento, a comparison and a download on a nebula.
export function AiAgentPage() {
  return (
    <main data-template="ai-agent" data-us-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><NavbarMega brand={'Lumen'} menus={menus} links={['Pricing', 'Research']} cta={'Try Lumen'} /></div>
      <div data-slot="template-section" data-backdrop="galaxy">
        <Galaxy speed={0.5} />
        <HeroWaitlist heading={'Research that cites its sources'} subheading={'Ask a real question. Lumen reads four hundred papers, filings and pages, argues with itself, and hands you two pages where every sentence links to its source.'} badge={'Lumen 2 is in private beta'} count={18412} avatars={['HI', 'AO', 'JH', 'LF', 'MC']} button={'Join the beta'} />
      </div>
      <div data-slot="template-section"><LogosMarquee heading={'Used by research teams at'} logos={labs} /></div>
      <div data-slot="template-section"><FeaturesScroll heading={'From question to cited brief'} subheading={'Scroll through what happens in the nine minutes after you hit enter.'} items={steps} /></div>
      <div data-slot="template-section"><FeaturesBento title={'Built for people who check'} subtitle={'The numbers our users quote back to us.'} items={bento} /></div>
      <div data-slot="template-section"><FeaturesCompare heading={'Not another chatbot'} subheading={'What changes when an AI has to show its work.'} us={'Lumen'} them={'Chat assistants'} rows={versus} /></div>
      <div data-slot="template-section"><TestimonialsMarquee title={'People who click the citations'} items={voices} /></div>
      <div data-slot="template-section"><PricingToggle title={'Start free, research forever'} subtitle={'Five reports a month on us. Upgrade when Lumen becomes part of the job.'} plans={plans} /></div>
      <div data-slot="template-section"><FaqSearch title={'Before you ask Lumen'} subtitle={'Ask us these first.'} items={faqs} /></div>
      <div data-slot="template-section" data-backdrop="nebula">
        <Nebula />
        <CtaDownload heading={'Lumen on your desktop'} subheading={'Run it on files that never leave your laptop: contracts, lab notebooks, board packs.'} app={'Lumen'} version={'2.0 beta'} platforms={platforms} />
      </div>
      <div data-slot="template-section"><FooterNewsletter brand={'Lumen'} tagline={'Research that cites its sources.'} columns={footer} note={'Made in Edinburgh'} heading={'The monthly reading list'} text={'Ten papers our users could not stop citing. One email a month.'} placeholder={'you@lab.org'} /></div>
    </main>
  )
}
