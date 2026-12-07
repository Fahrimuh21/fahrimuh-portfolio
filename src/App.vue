<script setup>
import { onMounted, ref } from 'vue'
import HeroSection from './components/HeroSection.vue'
import WhoAmISection from './components/WhoAmISection.vue'
import SkillsGrid from './components/SkillsGrid.vue'
import ProjectsShowcase from './components/ProjectsShowcase.vue'
import ContactSection from './components/ContactSection.vue'

const soundOff = ref(false)
const onBlueStage = ref(false)

onMounted(() => {
  const { gsap, ScrollTrigger, CustomEase } = window
  if (!gsap) return

  gsap.registerPlugin(ScrollTrigger, CustomEase, window.SplitText)
  gsap.config({ nullTargetWarn: false })

  CustomEase.create('InOut', '0.76,0,0.24,1')
  CustomEase.create('Out', '0.25,1,0.5,1')
  CustomEase.create('In', '0.5,0,0.75,0')

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let lenis = null
  if (!reducedMotion && window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      infinite: false,
      autoRaf: false
    })
    gsap.ticker.add((t) => lenis.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', ScrollTrigger.update)
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')
      if (!id || id === '#') return
      const target = id === '#top' ? 0 : document.querySelector(id)
      if (target === null) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(target, { duration: 1.6 })
      else if (target === 0) window.scrollTo(0, 0)
      else target.scrollIntoView()
    })
  })

  ScrollTrigger.create({
    trigger: '#stage-blue',
    start: 'top 10%',
    end: 'bottom top',
    onEnter: () => { onBlueStage.value = true },
    onLeave: () => { onBlueStage.value = false },
    onEnterBack: () => { onBlueStage.value = true },
    onLeaveBack: () => { onBlueStage.value = false }
  })

  if (window.matchMedia('(hover: hover)').matches && !reducedMotion) {
    document.querySelectorAll('.mag').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        gsap.to(el, {
          x: dx * 0.35,
          y: dy * 0.35,
          rotation: (dx / Math.max(1, r.width)) * 4,
          duration: 0.6,
          ease: 'power3.out'
        })
      })
      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.2,
          ease: 'elastic.out(1, 0.3)'
        })
      })
    })
  }
})
</script>

<template>
  <div id="top" class="min-h-screen bg-[#080d17] text-[#eef4ff]">
    <!-- Fixed Sound / Equaliser Toggle -->
    <button
      type="button"
      class="sound-btn fixed bottom-[22px] left-[18px] z-50 flex h-6 w-7 cursor-pointer items-end justify-between gap-[3px] bg-transparent p-1 max-lg:left-auto max-lg:right-[18px]"
      :class="{ off: soundOff }"
      :aria-label="
        soundOff
          ? 'Lanjutkan animasi indikator / Resume indicator animation'
          : 'Jeda animasi indikator / Pause indicator animation'
      "
      @click="soundOff = !soundOff"
    >
      <span
        v-for="n in 5"
        :key="n"
        class="sound-bar h-full w-[2px] origin-bottom transition-colors duration-300"
        :class="onBlueStage ? 'bg-[#58a6ff]' : 'bg-[#eef4ff]'"
      />
    </button>

    <main>
      <HeroSection />
      <WhoAmISection />
      <div id="stage-blue" class="bg-[#0c1422] text-[#eef4ff]">
        <ProjectsShowcase />
        <SkillsGrid />
        <ContactSection />
      </div>
    </main>
  </div>
</template>
