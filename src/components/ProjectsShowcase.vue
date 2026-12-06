<script setup>
import { ref, computed, onMounted } from 'vue'

const selectedCategory = ref('All')
const categories = ['All', 'Web & IoT', 'UI/UX']

const projects = [
  {
    title: 'Ruang Kita',
    subtitle: 'Facility Reservation & Management System',
    type: 'Web & IoT',
    role: 'Project Manager & Web Developer',
    description:
      'Coordinated team workflows and built a Vue.js + Laravel web application featuring responsive dashboards, facility reservation, availability scheduling, reporting, CSV export, and API integration.',
    tags: ['Vue.js', 'Laravel', 'REST API', 'CSV Export'],
    link: 'https://github.com/Fahrimuh21/Reservasi-Fasilitas-',
    linkLabel: 'View GitHub Repository'
  },
  {
    title: 'NaspionTech',
    subtitle: 'IoT-Based Nasogastric Tube Monitoring System',
    type: 'Web & IoT',
    role: 'Full-Stack & IoT Developer',
    description:
      'Developed a responsive Vue.js monitoring dashboard and Node.js REST API integrated with HiveMQ MQTT for real-time sensor visualization, alert notifications, and monitoring history.',
    tags: ['Vue.js', 'Node.js', 'HiveMQ MQTT', 'Real-Time'],
    link: 'https://naspiontech.com/',
    linkLabel: 'Visit NaspionTech'
  },
  {
    title: 'TEPAT',
    subtitle: 'Civic Service & Public Benefits Navigation Platform',
    type: 'UI/UX',
    role: 'UI/UX Researcher & Designer',
    description:
      'Designed Human-Centered Design (HCD) flows and intuitive interfaces for core civic features: consultative assistance (TanyaHak), eligibility simulation (CekHak), and document management (SiapBerkas).',
    tags: ['Figma', 'HCD', 'User Flows', 'Civic Tech'],
    link: '',
    linkLabel: ''
  },
  {
    title: 'HigienKu',
    subtitle: 'Culinary SME Sanitation Management App',
    type: 'UI/UX',
    role: 'UI/UX Designer',
    description:
      'Created Figma prototypes and conducted Maze usability testing for culinary SMEs, featuring empathetic instructions and core modules including PindaiKu, HarianKu, and LaporKu.',
    tags: ['Figma', 'Maze', 'Usability Testing', 'HCD'],
    link: '',
    linkLabel: ''
  },
  {
    title: 'REKSAKA',
    subtitle: 'Youth & Guardian Companion App',
    type: 'UI/UX',
    role: 'UI/UX Designer',
    description:
      'Crafted a calming, empathetic companion experience with reduced cognitive load for teens and guardians, featuring Peta Diri, Ruang Latih, and Cermin Pendamping.',
    tags: ['Figma', 'Empathetic Copy', 'HCD', 'Usability Testing'],
    link: '',
    linkLabel: ''
  },
  {
    title: 'MindBridge',
    subtitle: 'Emotion Recognition App for Children',
    type: 'UI/UX',
    role: 'UI/UX Researcher & Designer',
    description:
      'Designed an application helping children with alexithymia recognize emotions using Design Thinking, interactive prototyping, Maze testing, and System Usability Scale (SUS) evaluation.',
    tags: ['Design Thinking', 'Maze', 'SUS', 'Figma'],
    link: '',
    linkLabel: ''
  }
]

const filteredProjects = computed(() => {
  if (selectedCategory.value === 'All') return projects
  return projects.filter((p) => p.type === selectedCategory.value)
})

const awards = [
  { badge: '1st Place', title: 'UI/UX Challenge FIKOMDIGI FEST 2026', role: 'UI/UX Researcher & Designer' },
  { badge: '2nd Place', title: 'HI-TECH 8 UI/UX Competition 2026', role: 'UI/UX Researcher & Designer' },
  { badge: '3rd Place', title: 'Silogy National Competition 2026', role: 'UI/UX Researcher & Designer' },
  { badge: 'Top 7 Finalist', title: 'UXVIDIA Arkavidia 10.0 ITB 2026', role: 'UI/UX Researcher & Designer' },
  { badge: 'Finalist', title: 'ICPC Asia Jakarta Regional Contest 2025', role: 'Competitive Programmer' },
  { badge: 'Funded Proposal', title: 'PKM Karsa Cipta 2026', role: 'Software Engineer' }
]

onMounted(() => {
  const { gsap } = window
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion || !gsap) return

  const Out = gsap.parseEase('Out') || 'power3.out'
  gsap.from('.proj-card', {
    y: 40,
    opacity: 0,
    duration: 0.9,
    stagger: 0.08,
    ease: Out,
    scrollTrigger: {
      trigger: '#projects',
      start: 'top 75%',
      once: true
    }
  })
})
</script>

<template>
  <section id="projects" class="border-b border-[#1c120a]/15 bg-[#edd9cf] py-20 text-[#1c120a] md:py-28">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="font-label-caps text-[max(11px,calc(11.5*var(--u)))] uppercase tracking-[0.06em] text-[#3a2618]">
            • • • &nbsp; UNIQUENESS &nbsp; • • •
          </p>
          <h2 class="font-serif-display mt-3 text-4xl font-semibold uppercase leading-[0.85] tracking-[-0.012em] text-[#1c120a] sm:text-6xl">
            SELECTED<br />
            <span class="pl-8 sm:pl-16">PROJECTS</span>
          </h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="font-label-caps rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.06em] transition-colors"
            :class="
              selectedCategory === cat
                ? 'bg-[#1c120a] text-[#f0e2d4]'
                : 'border border-[#1c120a]/25 bg-transparent text-[#3a2618] hover:border-[#1c120a]'
            "
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="project in filteredProjects"
          :key="project.title"
          class="proj-card flex flex-col justify-between rounded-2xl border border-[#1c120a]/15 bg-[#f5e7df] p-6 shadow-[0_10px_30px_rgba(60,35,15,0.08)] transition-colors hover:border-[#1c120a]/40"
        >
          <div>
            <slot :name="`screenshot-${project.title.toLowerCase().replace(/\s+/g, '-')}`" />

            <div class="flex items-center justify-between gap-2">
              <span class="font-label-caps rounded-full bg-[#c9926a]/25 px-3 py-1 text-[10px] uppercase tracking-[0.06em] text-[#3a2618]">
                {{ project.type }}
              </span>
              <span class="text-[11px] font-semibold text-[#6d4638]">{{ project.role }}</span>
            </div>

            <h3 class="font-serif-display mt-4 text-2xl font-semibold uppercase text-[#1c120a]">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-xs font-semibold text-[#6d4638]">{{ project.subtitle }}</p>

            <p class="mt-3 text-xs leading-relaxed text-[#3a2618]">
              {{ project.description }}
            </p>
          </div>

          <div class="mt-6 border-t border-[#1c120a]/10 pt-4">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.tags"
                :key="tech"
                class="rounded bg-[#edd9cf] px-2.5 py-1 text-[10px] font-semibold text-[#3a2618]"
              >
                {{ tech }}
              </span>
            </div>

            <div v-if="project.link" class="mt-4">
              <a
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="font-label-caps inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.06em] text-[#1c120a] underline-offset-4 hover:underline"
              >
                <span>{{ project.linkLabel }}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Honors & Achievements -->
      <div class="mt-16 rounded-2xl border border-[#1c120a]/15 bg-[#f5e7df] p-6 sm:p-8">
        <p class="font-label-caps text-xs uppercase tracking-[0.08em] text-[#3a2618]">
          HONORS &amp; ACHIEVEMENTS
        </p>
        <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="award in awards"
            :key="award.title"
            class="rounded-xl border border-[#1c120a]/10 bg-[#edd9cf]/60 p-4"
          >
            <span class="font-label-caps text-[10px] uppercase tracking-[0.06em] text-[#6d4638]">
              {{ award.badge }}
            </span>
            <p class="mt-1 text-sm font-bold text-[#1c120a]">{{ award.title }}</p>
            <p class="mt-1 text-xs text-[#3a2618]">{{ award.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
