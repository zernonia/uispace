import type { CSSProperties } from 'react'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { EventsList } from './components/uiverse/events-list'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { ContactSplit } from './components/uiverse/contact-split'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { Lighthouse } from './components/uiverse-pro/lighthouse'
import { WaveLines } from './components/uiverse-pro/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, theme } from './content'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
export function CoastalHotelPage() {
  return (
    <main data-template="coastal-hotel" data-uv-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Beacon House'} links={nav} value={'rooms'} cta={'Book a stay'} /></div>
      <div data-slot="template-section" data-backdrop="lighthouse">
        <Lighthouse speed={0.5} />
        <HeroCentered badge={'Storm season, from £180 a night'} title={'Sleep where the keepers slept'} subtitle={'Six rooms in the old keepers’ cottages, a hundred metres from a working lighthouse at the end of Cornwall.'} primary={'Book a stay'} secondary={'See the rooms'} />
      </div>
      <div data-slot="template-section"><FeaturesAlternating heading={'Rooms and the long table'} items={rooms} /></div>
      <div data-slot="template-section"><EventsList heading={'Stays to book'} subheading={'Small, seasonal and slightly wild.'} events={stays} /></div>
      <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From the guest book'} /></div>
      <div data-slot="template-section"><ContactSplit heading={'Ask us anything'} subheading={'Dogs, dietary needs, the road in: we reply the same day.'} ways={ways} city={'Penwith'} topics={['A stay', 'Dinner', 'Exclusive hire', 'Something else']} /></div>
      <div data-slot="template-section" data-backdrop="wave-lines">
        <WaveLines />
        <FooterNewsletter brand={'Beacon House'} tagline={'Six rooms by the light.'} columns={footer} note={'Penwith Point, Cornwall'} />
      </div>
    </main>
  )
}
