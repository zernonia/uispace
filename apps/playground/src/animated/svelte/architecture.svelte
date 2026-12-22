<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Architecture practice: Form & Field, architects in timber: a quiet grey serif page over moving contour lines, a project whose numbers count up, principles that open on hover, the people, open roles and a contact half.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import CaseStudy from '@registry/svelte/case-study.svelte'
  import FeaturesList from '@registry/svelte/features-list.svelte'
  import TeamMembers from '@registry/svelte/team-members.svelte'
  import CareersList from '@registry/svelte/careers-list.svelte'
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import Topography from '@registry/svelte/topography.svelte'
  import { footer, nav, people, principles, results, roles, ways, themeStyle } from '../template-content/architecture'
</script>

<div data-slot="template-page">
  <main data-template="architecture" data-us-scheme="light" data-template-look="guides" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Form & Field'} links={nav} value={'projects'} cta={'Start a project'} /></div>
    <div data-slot="template-section" data-backdrop="topography">
      <Topography speed={0.4} />
      <HeroCentered title={'Buildings that start with the ground'} badge={'RIBA Stirling Prize shortlist 2026'} subtitle={'We design homes, schools and workplaces in timber, after a year of walking the site. Then we come back to see how they are lived in.'} primary={'See projects'} secondary={'Our approach'} />
    </div>
    <div data-slot="template-section"><CaseStudy company={'Larkhall Yard'} quote={'A hundred and forty timber homes around a shared garden, built on a former bus depot without a single gas connection.'} author={'Elsa Lind'} metrics={results} byline={'Founding partner'} hue={95} /></div>
    <div data-slot="template-section"><FeaturesList heading={'How we work'} items={principles} subheading={'Four habits we will not give up.'} eyebrow={'Practice'} button={'See a project’s first year'} /></div>
    <div data-slot="template-section"><TeamMembers heading={'Partners and associates'} people={people} subheading={'Tap a card.'} /></div>
    <div data-slot="template-section"><CareersList heading={'Join the practice'} jobs={roles} subheading={'Four-day weeks and a studio with a garden.'} /></div>
    <div data-slot="template-section"><ContactSplit heading={'Start with a walk'} ways={ways} subheading={'Tell us about the site. The first visit is on us.'} topics={['Housing', 'Schools', 'Workplace', 'Press']} city={'London'} /></div>
    <div data-slot="template-section"><FooterColumns brand={'Form & Field'} columns={footer} tagline={'Architecture in timber.'} legal={'© 2026 Form & Field Architects LLP'} social={['Instagram', 'LinkedIn']} /></div>
  </main>
</div>
