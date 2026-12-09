import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { EventsList } from './components/uiverse/events-list'
import { PricingCompare } from './components/uiverse/pricing-compare'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { ContactSplit } from './components/uiverse/contact-split'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { SnowGlobe } from './components/uiverse-pro/snow-globe'
import { compare, footer, lessons, menus, reviews, slopes, tiers, ways, theme } from './content'

// Ski resort: Whitepeak, a family-run ski resort: snow swirling in a globe behind the hero, the mountain and the school, lessons with places left, passes compared, reviews and a contact half.
export function SkiResortPage() {
  return (
    <main data-template="ski-resort" data-uv-scheme="light" style={theme as CSSProperties}>
      <div data-slot="template-section"><NavbarMega brand={'Whitepeak'} menus={menus} links={['Snow report', 'Passes']} cta={'Book your week'} /></div>
      <div data-slot="template-section" data-backdrop="snow-globe">
        <SnowGlobe speed={0.5} />
        <HeroCentered badge={'142 cm on top · all lifts open'} title={'A mountain with room to ski'} subtitle={'Sixty-four kilometres, capped lift passes and a ski school where most kids ski the blue by Friday.'} primary={'Book your week'} secondary={'Today’s snow report'} />
      </div>
      <div data-slot="template-section"><FeaturesAlternating heading={'The mountain and the school'} items={slopes} /></div>
      <div data-slot="template-section"><EventsList heading={'Lessons with space'} subheading={'Groups of six, the same instructor all week.'} events={lessons} /></div>
      <div data-slot="template-section"><PricingCompare title={'Lift passes'} plans={tiers} rows={compare} /></div>
      <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Families say'} /></div>
      <div data-slot="template-section"><ContactSplit heading={'Plan your week'} subheading={'We help with lessons, hire and where to stay.'} ways={ways} city={'Tyrol'} topics={['A week', 'Ski school', 'Groups', 'Something else']} /></div>
      <div data-slot="template-section"><FooterNewsletter brand={'Whitepeak'} tagline={'A mountain with room to ski.'} columns={footer} note={'Tyrol, Austria'} /></div>
    </main>
  )
}
