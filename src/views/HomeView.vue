<script setup lang="ts">
import HeroSection from '@/components/home/HeroSection.vue'
import ProjectsSection from '@/components/home/ProjectsSection.vue'
import SkillsSection from '@/components/home/SkillsSection.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import ExperienceSection from '@/components/home/ExperienceSection.vue'
import CertificatesSection from '@/components/home/CertificatesSection.vue'
import ContactSection from '@/components/home/ContactSection.vue'
import { usePageTitle } from '@/composables/usePageTitle'
import { useSectionObserver } from '@/composables/useActiveSection'
import { navigation, site } from '@/data/site'

usePageTitle(() => site.role)
// Highlights the matching header link while each section is on screen.
useSectionObserver(navigation.map((item) => item.hash.slice(1)))
</script>

<template>
  <!-- Reorder, remove or add sections here. -->
  <div>
    <HeroSection />
    <ProjectsSection />
    <SkillsSection />
    <AboutSection />
    <ExperienceSection />
    <CertificatesSection />
    <ContactSection />
  </div>
</template>
