import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { BlogFeatured } from './components/uispace/blog-featured'
import { FeaturesBento } from './components/uispace/features-bento'
import { TestimonialsCarousel } from './components/uispace/testimonials-carousel'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterColumns } from './components/uispace/footer-columns'
import { HorizonSun } from './components/uispace-pro/horizon-sun'
import { PaperBoat } from './components/uispace-pro/paper-boat'
import { footer, nav, offers, stories, ways, words, theme } from './content'

// Photographer portfolio: Afterlight, a landscape photographer: a dusky serif page opening on a low sun over water, stories with a featured cover, prints and workshops in a bento, kind words and a contact half beside a paper boat in the rain.
export function PhotographyPage() {
  return (
    <main data-template="photography" data-us-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Afterlight'} links={nav} value={'stories'} cta={'Shop prints'} /></div>
      <div data-slot="template-section" data-backdrop="horizon-sun">
        <HorizonSun speed={0.5} />
        <HeroCentered badge={'New print edition: Skye, November'} title={'I wait for the light so you do not have to'} subtitle={'Elin Hart photographs the north of Scotland and Norway, mostly at the edges of the day. Prints, books and small workshops.'} primary={'See the stories'} secondary={'Shop prints'} />
      </div>
      <div data-slot="template-section"><BlogFeatured heading={'Stories'} subheading={'Where the pictures came from.'} posts={stories} /></div>
      <div data-slot="template-section"><FeaturesBento title={'Prints, workshops and commissions'} subtitle={'Ways to take the light home.'} items={offers} /></div>
      <div data-slot="template-section"><TestimonialsCarousel heading={'Kind words'} items={words} /></div>
      <div data-slot="template-section" data-backdrop="paper-boat">
        <PaperBoat speed={0.6} />
        <ContactSplit heading={'Commissions and questions'} subheading={'Hotels, books, albums and the occasional wedding on a hill.'} ways={ways} city={'Isle of Skye'} topics={['Prints', 'Workshop', 'Commission', 'Licensing']} />
      </div>
      <div data-slot="template-section"><FooterColumns brand={'Afterlight'} tagline={'Landscape photography from the far north.'} columns={footer} legal={'© 2026 Elin Hart. All photographs reserved.'} /></div>
    </main>
  )
}
