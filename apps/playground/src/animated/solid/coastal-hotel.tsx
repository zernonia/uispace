// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Navbar } from '@registry/solid/navbar'
import { HeroCentered } from '@registry/solid/hero-centered'
import { FeaturesAlternating } from '@registry/solid/features-alternating'
import { EventsList } from '@registry/solid/events-list'
import { ReviewsSummary } from '@registry/solid/reviews-summary'
import { ContactSplit } from '@registry/solid/contact-split'
import { FooterNewsletter } from '@registry/solid/footer-newsletter'
import { Lighthouse } from '@registry-pro/solid/lighthouse'
import { WaveLines } from '@registry/solid/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, theme } from '../template-content/coastal-hotel'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="coastal-hotel" data-us="" data-us-scheme="dark" style={theme}>
        <div data-slot="template-section"><Navbar brand={'Beacon House'} links={nav} value={'rooms'} cta={'Book a stay'} /></div>
        <div data-slot="template-section" data-backdrop="lighthouse">
          <Lighthouse speed={0.5} />
          <HeroCentered title={'Sleep where the keepers slept'} badge={'Storm season, from £180 a night'} subtitle={'Six rooms in the old keepers’ cottages, a hundred metres from a working lighthouse at the end of Cornwall.'} primary={'Book a stay'} secondary={'See the rooms'} />
        </div>
        <div data-slot="template-section"><FeaturesAlternating items={rooms} heading={'Rooms and the long table'} /></div>
        <div data-slot="template-section"><EventsList heading={'Stays to book'} events={stays} subheading={'Small, seasonal and slightly wild.'} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From the guest book'} /></div>
        <div data-slot="template-section"><ContactSplit heading={'Ask us anything'} ways={ways} subheading={'Dogs, dietary needs, the road in: we reply the same day.'} topics={['A stay', 'Dinner', 'Exclusive hire', 'Something else']} city={'Penwith'} /></div>
        <div data-slot="template-section" data-backdrop="wave-lines">
          <WaveLines />
          <FooterNewsletter brand={'Beacon House'} columns={footer} tagline={'Six rooms by the light.'} note={'Penwith Point, Cornwall'} />
        </div>
      </main>
    </div>
  )
}
