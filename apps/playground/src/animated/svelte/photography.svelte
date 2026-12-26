<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Photographer portfolio: Afterlight, a landscape photographer: a dusky serif page opening on a low sun over water, stories with a featured cover, prints and workshops in a bento, kind words and a contact half beside a paper boat in the rain.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import BlogFeatured from '@registry/svelte/blog-featured.svelte'
  import FeaturesBento from '@registry/svelte/features-bento.svelte'
  import TestimonialsCarousel from '@registry/svelte/testimonials-carousel.svelte'
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import HorizonSun from '@registry-pro/svelte/horizon-sun.svelte'
  import PaperBoat from '@registry-pro/svelte/paper-boat.svelte'
  import { footer, nav, offers, stories, ways, words, themeStyle } from '../template-content/photography'
</script>

<div data-slot="template-page">
  <main data-template="photography" data-us="" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Afterlight'} links={nav} value={'stories'} cta={'Shop prints'} /></div>
    <div data-slot="template-section" data-backdrop="horizon-sun">
      <HorizonSun speed={0.5} />
      <HeroCentered title={'I wait for the light so you do not have to'} badge={'New print edition: Skye, November'} subtitle={'Elin Hart photographs the north of Scotland and Norway, mostly at the edges of the day. Prints, books and small workshops.'} primary={'See the stories'} secondary={'Shop prints'} />
    </div>
    <div data-slot="template-section"><BlogFeatured heading={'Stories'} posts={stories} subheading={'Where the pictures came from.'} /></div>
    <div data-slot="template-section"><FeaturesBento title={'Prints, workshops and commissions'} items={offers} subtitle={'Ways to take the light home.'} /></div>
    <div data-slot="template-section"><TestimonialsCarousel items={words} heading={'Kind words'} /></div>
    <div data-slot="template-section" data-backdrop="paper-boat">
      <PaperBoat speed={0.6} />
      <ContactSplit heading={'Commissions and questions'} ways={ways} subheading={'Hotels, books, albums and the occasional wedding on a hill.'} topics={['Prints', 'Workshop', 'Commission', 'Licensing']} city={'Isle of Skye'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'Afterlight'} columns={footer} tagline={'Landscape photography from the far north.'} legal={'© 2026 Elin Hart. All photographs reserved.'} /></div>
  </main>
</div>
