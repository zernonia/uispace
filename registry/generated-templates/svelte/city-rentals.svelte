<script lang="ts">
  // City rentals: Skyline, homes to rent in fast cities: a search hero over a city whose windows light up, a comparison with agencies, what you get, renters’ words and a contact half, in night-blue and amber.
  import Navbar from './components/uispace/navbar.svelte'
  import HeroSearch from './components/uispace/hero-search.svelte'
  import FeaturesCompare from './components/uispace/features-compare.svelte'
  import FeaturesGrid from './components/uispace/features-grid.svelte'
  import TestimonialsGrid from './components/uispace/testimonials-grid.svelte'
  import ContactSplit from './components/uispace/contact-split.svelte'
  import FooterColumns from './components/uispace/footer-columns.svelte'
  import IsometricCity from './components/uispace-pro/isometric-city.svelte'
  import { examples, footer, nav, perks, popular, reviews, versus, ways, themeStyle } from './content'
</script>

<main data-template="city-rentals" data-us="" data-us-scheme="dark" style={themeStyle}>
  <div data-slot="template-section"><Navbar brand={'Skyline'} links={nav} value={'rent'} cta={'List a home'} /></div>
  <div data-slot="template-section" data-backdrop="isometric-city">
    <IsometricCity speed={0.6} />
    <HeroSearch heading={'Find a home in a city you just moved to'} subheading={'Every home visited by us, a live video tour, no agency fee and keys in a week, in twelve cities.'} examples={examples} popular={popular} button={'Search homes'} />
  </div>
  <div data-slot="template-section"><FeaturesCompare heading={'Renting, without the agency'} rows={versus} subheading={'What changes when the landlord pays the fee.'} us={'Skyline'} them={'Agencies'} /></div>
  <div data-slot="template-section"><FeaturesGrid title={'What you get'} items={perks} subtitle={'From the first search to the broken boiler.'} /></div>
  <div data-slot="template-section"><TestimonialsGrid title={'People who moved with us'} items={reviews} subtitle={'From 38 countries to 12 cities.'} /></div>
  <div data-slot="template-section"><ContactSplit heading={'Talk to a local'} ways={ways} subheading={'Our teams live in the cities they rent in.'} topics={['Renting', 'Landlords', 'Press', 'Other']} city={'Lisbon'} /></div>
  <div data-slot="template-section"><FooterColumns brand={'Skyline'} columns={footer} tagline={'Homes to rent in cities that move fast.'} legal={'© 2026 Skyline Homes BV'} /></div>
</main>
