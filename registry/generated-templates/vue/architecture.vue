<script setup lang="ts">
// Architecture practice: Form & Field, architects in timber: a quiet grey serif page over moving contour lines, a project whose numbers count up, principles that open on hover, the people, open roles and a contact half.
import Navbar from './components/uiverse/navbar.vue'
import HeroCentered from './components/uiverse/hero-centered.vue'
import CaseStudy from './components/uiverse/case-study.vue'
import FeaturesList from './components/uiverse/features-list.vue'
import TeamMembers from './components/uiverse/team-members.vue'
import CareersList from './components/uiverse/careers-list.vue'
import ContactSplit from './components/uiverse/contact-split.vue'
import FooterColumns from './components/uiverse/footer-columns.vue'
import Topography from './components/uiverse-pro/topography.vue'
import { footer, nav, people, principles, results, roles, ways, theme } from './content'
</script>

<template>
  <main data-template="architecture" data-uv-scheme="light" data-template-look="guides" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'Form & Field'" :links="nav" :value="'projects'" :cta="'Start a project'" /></div>
    <div data-slot="template-section" data-backdrop="topography">
      <Topography :speed="0.4" />
      <HeroCentered :badge="'RIBA Stirling Prize shortlist 2026'" :title="'Buildings that start with the ground'" :subtitle="'We design homes, schools and workplaces in timber, after a year of walking the site. Then we come back to see how they are lived in.'" :primary="'See projects'" :secondary="'Our approach'" />
    </div>
    <div data-slot="template-section"><CaseStudy :company="'Larkhall Yard'" :quote="'A hundred and forty timber homes around a shared garden, built on a former bus depot without a single gas connection.'" :author="'Elsa Lind'" :byline="'Founding partner'" :metrics="results" :hue="95" /></div>
    <div data-slot="template-section"><FeaturesList :heading="'How we work'" :subheading="'Four habits we will not give up.'" :eyebrow="'Practice'" :items="principles" :button="'Read the architecture'" /></div>
    <div data-slot="template-section"><TeamMembers :heading="'Partners and associates'" :subheading="'Tap a card.'" :people="people" /></div>
    <div data-slot="template-section"><CareersList :heading="'Join the practice'" :subheading="'Four-day weeks and a studio with a garden.'" :jobs="roles" /></div>
    <div data-slot="template-section"><ContactSplit :heading="'Start with a walk'" :subheading="'Tell us about the site. The first visit is on us.'" :ways="ways" :city="'London'" :topics="['Housing', 'Schools', 'Workplace', 'Press']" /></div>
    <div data-slot="template-section"><FooterColumns :brand="'Form & Field'" :tagline="'Architecture in timber.'" :columns="footer" :legal="'© 2026 Form & Field Architects LLP'" /></div>
  </main>
</template>
