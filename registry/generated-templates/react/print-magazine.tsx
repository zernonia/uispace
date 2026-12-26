import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroIssue } from './components/uispace/hero-issue'
import { BlogFeatured } from './components/uispace/blog-featured'
import { FeaturesBento } from './components/uispace/features-bento'
import { TestimonialsCarousel } from './components/uispace/testimonials-carousel'
import { PricingSingle } from './components/uispace/pricing-single'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { footer, nav, pages, perks, stories, words, theme } from './content'

// Print magazine: Inkwell, a printed quarterly about cities at night: the issue itself lies in the hero and its pages turn by hand, then the stories, why print, readers’ words and one plan.
export function PrintMagazinePage() {
  return (
    <main data-template="print-magazine" data-us="" data-us-scheme="light" data-template-look="guides" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Inkwell'} links={nav} value={'issues'} cta={'Subscribe'} /></div>
      <div data-slot="template-section"><HeroIssue heading={'Cities, told by the people awake in them'} masthead={'Inkwell'} pages={pages} subheading={'A printed quarterly of long stories and photographs. Pull a page and look inside.'} primary={'Subscribe'} note={'Four issues a year. No adverts.'} issue={'Issue 24: Night shifts'} /></div>
      <div data-slot="template-section"><BlogFeatured heading={'From the latest issue'} posts={stories} subheading={'Three of the twelve stories.'} /></div>
      <div data-slot="template-section"><FeaturesBento title={'Why print'} items={perks} subtitle={'Because some things deserve paper.'} /></div>
      <div data-slot="template-section"><TestimonialsCarousel items={words} heading={'Readers'} /></div>
      <div data-slot="template-section"><PricingSingle plan={'A year of Inkwell'} monthly={6} yearly={5} features={['4 printed issues', 'Back issues online', 'Reader nights', 'Free worldwide delivery']} text={'Four issues, every back issue online and a seat at reader nights. Delivered anywhere.'} minSeats={1} unit={'subscription'} cta={'Subscribe'} /></div>
      <div data-slot="template-section"><FooterNewsletter brand={'Inkwell'} columns={footer} tagline={'Cities, in print.'} note={'Printed in Verona'} heading={'One story, on us'} text={'A piece from the archive on the first Sunday of the month.'} placeholder={'you@example.com'} /></div>
    </main>
  )
}
