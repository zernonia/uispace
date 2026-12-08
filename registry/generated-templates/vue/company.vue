<script setup lang="ts">
// Company and team: An about page: split hero, numbers that count up, the team, customer logos, a contact form and the footer.
import Navbar from './components/uiverse/navbar.vue'
import HeroSplit from './components/uiverse/hero-split.vue'
import StatsCounters from './components/uiverse/stats-counters.vue'
import TeamGrid from './components/uiverse/team-grid.vue'
import LogosCycle from './components/uiverse/logos-cycle.vue'
import ContactForm from './components/uiverse/contact-form.vue'
import FooterColumns from './components/uiverse/footer-columns.vue'
import { contactDetails, footerColumns, heroPoints, logoNames, navLinks, statList, teamMembers } from './content'
</script>

<template>
  <main>
    <Navbar :brand="'Acme'" :links="navLinks" :value="'product'" :cta="'Get started'" />
    <HeroSplit :title="'Ship the interface your product deserves'" :subtitle="'Copy a block, keep the motion. Every piece works in six frameworks.'" :points="heroPoints" :cta="'Start building'" />
    <StatsCounters :heading="'Numbers that matter'" :subtitle="'What teams see in their first quarter.'" :items="statList" />
    <TeamGrid :title="'Meet the team'" :subtitle="'A small team that sweats the details.'" :members="teamMembers" />
    <LogosCycle :heading="'Trusted by teams at'" :logos="logoNames" />
    <ContactForm :title="'Talk to us'" :subtitle="'Questions about Pro, licences or a custom component? We’re happy to help.'" :details="contactDetails" />
    <FooterColumns :brand="'Acme'" :tagline="'Interfaces that move the way people expect.'" :columns="footerColumns" :legal="'© 2026 Acme Inc. All rights reserved.'" />
  </main>
</template>
