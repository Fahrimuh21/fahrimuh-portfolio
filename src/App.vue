<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import WhoAmISection from './components/WhoAmISection.vue'
import SkillsGrid from './components/SkillsGrid.vue'
import ProjectsShowcase from './components/ProjectsShowcase.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <div class="min-h-screen bg-navy-950 text-slate-50">
    <Navbar />
    <main>
      <HeroSection />
      <WhoAmISection />
      <SkillsGrid />
      <ProjectsShowcase />
      <ContactSection />
    </main>
  </div>
</template>
