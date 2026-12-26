<script lang="ts">
  // Planetarium: Orrery, a city planetarium: a brass orrery turning behind the hero, tonight’s shows, the exhibits, the people under the dome, memberships compared and a countdown beside a ringed planet.
  import Navbar from './components/uispace/navbar.svelte'
  import HeroCentered from './components/uispace/hero-centered.svelte'
  import EventsList from './components/uispace/events-list.svelte'
  import FeaturesAlternating from './components/uispace/features-alternating.svelte'
  import TeamGrid from './components/uispace/team-grid.svelte'
  import PricingCompare from './components/uispace/pricing-compare.svelte'
  import CtaCountdown from './components/uispace/cta-countdown.svelte'
  import FooterColumns from './components/uispace/footer-columns.svelte'
  import Orrery from './components/uispace-pro/orrery.svelte'
  import RingedPlanet from './components/uispace-pro/ringed-planet.svelte'
  import { compare, exhibits, footer, nav, shows, team, tiers, themeStyle } from './content'
</script>

<main data-template="planetarium" data-us="" data-us-scheme="dark" style={themeStyle}>
  <div data-slot="template-section"><Navbar brand={'Orrery'} links={nav} value={'shows'} cta={'Book tickets'} /></div>
  <div data-slot="template-section" data-backdrop="orrery">
    <Orrery speed={0.5} />
    <HeroCentered title={'The whole sky, under one roof'} badge={'Open late every Friday'} subtitle={'Live shows in a twenty-one-metre dome, a brass solar system three storeys tall and telescopes on the roof.'} primary={'See tonight’s shows'} secondary={'Plan a visit'} />
  </div>
  <div data-slot="template-section"><EventsList heading={'Shows this week'} events={shows} subheading={'Relaxed sessions every Sunday morning.'} /></div>
  <div data-slot="template-section"><FeaturesAlternating items={exhibits} heading={'Inside the building'} /></div>
  <div data-slot="template-section"><TeamGrid title={'Under the dome'} members={team} subtitle={'The people who run the sky.'} /></div>
  <div data-slot="template-section"><PricingCompare title={'Become a member'} plans={tiers} rows={compare} /></div>
  <div data-slot="template-section" data-backdrop="ringed-planet">
    <RingedPlanet speed={0.5} />
    <CtaCountdown title={'Saturn is at its best in'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} subtitle={'Roof telescopes open for members first.'} button={'Get a reminder'} />
  </div>
  <div data-slot="template-section"><FooterColumns brand={'Orrery'} columns={footer} tagline={'The city’s planetarium since 1891.'} legal={'© 2026 Orrery Trust. Registered charity 1180412.'} /></div>
</main>
