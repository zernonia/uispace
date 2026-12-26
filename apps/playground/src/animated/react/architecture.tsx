/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroProjects } from '@registry/react/hero-projects'
import { FeaturesAlternating } from '@registry/react/features-alternating'
import { CaseStudy } from '@registry/react/case-study'
import { FeaturesList } from '@registry/react/features-list'
import { TeamMembers } from '@registry/react/team-members'
import { CareersList } from '@registry/react/careers-list'
import { ContactSplit } from '@registry/react/contact-split'
import { FooterColumns } from '@registry/react/footer-columns'
import { footer, nav, people, principles, projects, results, roles, visits, ways, theme } from '../template-content/architecture'

// Architecture practice: Form & Field, architects in timber: the projects themselves in the hero, each with a full-height photo, then a project’s first and fifth year, what it saved, four habits, the people, open roles and an invitation to walk the site.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="architecture" data-us="" data-us-scheme="light" data-template-look="guides" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Form & Field'} links={nav} value={'projects'} cta={'Start a project'} /></div>
        <div data-slot="template-section"><HeroProjects heading={'Buildings that start with the ground'} projects={projects} subheading={'Homes, schools and shelters in timber, after a year of walking the site.'} primary={'Start a project'} note={'The first site walk is on us.'} /></div>
        <div data-slot="template-section"><FeaturesAlternating items={visits} /></div>
        <div data-slot="template-section"><CaseStudy company={'Larkhall Yard'} quote={'A hundred and forty timber homes around a shared garden, built on a former bus depot without a single gas connection.'} author={'Elsa Lind'} metrics={results} byline={'Founding partner'} hue={95} /></div>
        <div data-slot="template-section"><FeaturesList heading={'How we work'} items={principles} subheading={'Four habits we will not give up.'} eyebrow={'Practice'} button={'See a project’s first year'} /></div>
        <div data-slot="template-section"><TeamMembers heading={'Partners and associates'} people={people} subheading={'Tap a card.'} /></div>
        <div data-slot="template-section"><CareersList heading={'Join the practice'} jobs={roles} subheading={'Four-day weeks and a studio with a garden.'} /></div>
        <div data-slot="template-section"><ContactSplit heading={'Start with a walk'} ways={ways} subheading={'Tell us about the site. The first visit is on us.'} topics={['Housing', 'Schools', 'Workplace', 'Press']} city={'London'} /></div>
        <div data-slot="template-section"><FooterColumns brand={'Form & Field'} columns={footer} tagline={'Architecture in timber.'} legal={'© 2026 Form & Field Architects LLP'} social={['Instagram', 'LinkedIn']} /></div>
      </main>
    </div>
  )
}
