import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { EventsList } from './components/uispace/events-list'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Lighthouse } from './components/uispace-pro/lighthouse'
import { WaveLines } from './components/uispace/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, theme } from './content'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
export function CoastalHotelPage() {
  return (
    <main data-template="coastal-hotel" data-us-scheme="dark" style={theme as CSSProperties}>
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
        <FooterNewsletter brand={'Beacon House'} tagline={'Six rooms by the light.'} columns={footer} note={'Penwith Point, Cornwall'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} />
      </div>
    </main>
  )
}
