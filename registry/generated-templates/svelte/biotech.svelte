<script lang="ts">
  // Biotech company: Helixa, one-time gene therapies: a clean light page with a turning double helix behind the hero, numbers, the pipeline, the people, open roles and news, over a cell pattern at the foot.
  import Navbar from './components/uispace/navbar.svelte'
  import HeroCentered from './components/uispace/hero-centered.svelte'
  import StatsCounters from './components/uispace/stats-counters.svelte'
  import FeaturesList from './components/uispace/features-list.svelte'
  import TeamMembers from './components/uispace/team-members.svelte'
  import CareersList from './components/uispace/careers-list.svelte'
  import BlogFeatured from './components/uispace/blog-featured.svelte'
  import FooterColumns from './components/uispace/footer-columns.svelte'
  import DnaHelix from './components/uispace-pro/dna-helix.svelte'
  import Voronoi from './components/uispace-pro/voronoi.svelte'
  import { footer, nav, news, numbers, people, programmes, roles, themeStyle } from './content'
</script>

<main data-template="biotech" data-us="" data-us-scheme="light" style={themeStyle}>
  <div data-slot="template-section"><Navbar brand={'Helixa'} links={nav} value={'science'} cta={'For patients'} /></div>
  <div data-slot="template-section" data-backdrop="dna-helix">
    <DnaHelix speed={0.5} />
    <HeroCentered title={'One treatment, for life'} badge={'HLX-101 Phase 3 fully enrolled'} subtitle={'Helixa designs gene therapies for inherited diseases, so a single dose can replace a lifetime of treatment.'} primary={'Our pipeline'} secondary={'Clinical trials'} />
  </div>
  <div data-slot="template-section"><StatsCounters items={numbers} heading={'Where we are'} subtitle={'As of December 2026.'} /></div>
  <div data-slot="template-section"><FeaturesList heading={'The pipeline'} items={programmes} subheading={'Three programmes in the clinic, one platform behind them.'} eyebrow={'Programmes'} button={'Read the science'} /></div>
  <div data-slot="template-section"><TeamMembers heading={'Leadership'} people={people} subheading={'Tap a card.'} /></div>
  <div data-slot="template-section"><CareersList heading={'Join Helixa'} jobs={roles} subheading={'Ninety-six people, one lab, a lot of hope.'} /></div>
  <div data-slot="template-section"><BlogFeatured heading={'News'} posts={news} subheading={'From the lab and the clinic.'} /></div>
  <div data-slot="template-section" data-backdrop="voronoi">
    <Voronoi speed={0.4} />
    <FooterColumns brand={'Helixa'} columns={footer} tagline={'Gene therapies for inherited disease.'} legal={'© 2026 Helixa Therapeutics Ltd.'} />
  </div>
</main>
