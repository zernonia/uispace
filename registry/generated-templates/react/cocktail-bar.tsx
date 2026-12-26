import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { EventsList } from './components/uispace/events-list'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterColumns } from './components/uispace/footer-columns'
import { LavaLamp } from './components/uispace-pro/lava-lamp'
import { NeonSign } from './components/uispace-pro/neon-sign'
import { footer, menu, nav, nights, reviews, ways, theme } from './content'

// Cocktail bar: Lava Lounge, a 1970s cocktail bar: lava lamps glowing behind the hero, drinks and the room, nights to book, reviews and a contact half under a buzzing neon sign.
export function CocktailBarPage() {
  return (
    <main data-template="cocktail-bar" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Lava Lounge'} links={nav} value={'drinks'} cta={'Book a booth'} /></div>
      <div data-slot="template-section" data-backdrop="lava-lamp">
        <LavaLamp speed={0.6} />
        <HeroCentered title={'Pour one out for 1976'} badge={'Open Wednesday to Sunday from 5'} subtitle={'Seventies cocktails, fondue and sixty lava lamps in a basement on Mill Hill. Records only; nobody takes requests.'} primary={'Book a booth'} secondary={'See the drinks'} />
      </div>
      <div data-slot="template-section"><FeaturesAlternating items={menu} heading={'Drinks and the room'} /></div>
      <div data-slot="template-section"><EventsList heading={'Nights'} events={nights} subheading={'Booths go fast on Thursdays.'} /></div>
      <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Overheard at the bar'} /></div>
      <div data-slot="template-section" data-backdrop="neon-sign">
        <NeonSign text={'OPEN'} speed={0.6} />
        <ContactSplit heading={'Book a booth'} ways={ways} subheading={'Parties up to twelve; for more, ask about the back bar.'} topics={['A booth', 'A party', 'A class', 'Something else']} city={'Leeds'} />
      </div>
      <div data-slot="template-section"><FooterColumns brand={'Lava Lounge'} columns={footer} tagline={'Cocktails like it is 1976.'} legal={'© 2026 Lava Lounge Ltd. Please drink responsibly.'} /></div>
    </main>
  )
}
