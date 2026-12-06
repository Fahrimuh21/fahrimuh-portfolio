<script setup>
import { ref, computed } from 'vue'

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
  {
    badge: '1st Place',
    title: 'UI/UX Challenge FIKOMDIGI FEST 2026',
    role: 'UI/UX Researcher & Designer'
  },
  {
    badge: '2nd Place',
    title: 'HI-TECH 8 UI/UX Competition 2026',
    role: 'UI/UX Researcher & Designer'
  },
  {
    badge: '3rd Place',
    title: 'Silogy National Competition 2026',
    role: 'UI/UX Researcher & Designer'
  },
  {
    badge: 'Top 7 Finalist',
    title: 'UXVIDIA Arkavidia 10.0 ITB 2026',
    role: 'UI/UX Researcher & Designer'
  },
  {
    badge: 'Finalist',
    title: 'ICPC Asia Jakarta Regional Contest 2025',
    role: 'Competitive Programmer'
  },
  {
    badge: 'Funded Proposal',
    title: 'PKM Karsa Cipta 2026',
    role: 'Software Engineer'
  }
]
</script>

<template>
  <section id="projects" class="border-t border-white/5 bg-navy-900 py-20 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div class="text-center md:text-left">
          <h2 class="text-3xl font-extrabold tracking-wide text-limeaccent-400 sm:text-4xl">
            SELECTED PROJECTS
          </h2>
          <p class="mt-1 text-sm text-slate-400">
            Web engineering, IoT monitoring systems, and Human-Centered UI/UX products.
          </p>
        </div>

        <!-- Category Filter -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="rounded-full px-4 py-1.5 text-xs font-bold transition"
            :class="
              selectedCategory === cat
                ? 'bg-limeaccent-400 text-navy-950'
                : 'border border-white/10 bg-navy-850 text-slate-300 hover:border-limeaccent-400/50'
            "
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="project in filteredProjects"
          :key="project.title"
          class="flex flex-col justify-between rounded-2xl border border-white/10 bg-navy-850 p-6 transition duration-200 hover:-translate-y-1 hover:border-limeaccent-400/50"
        >
          <div>
            <!-- Screenshot Placeholder Slot -->
            <slot :name="`screenshot-${project.title.toLowerCase().replace(/\s+/g, '-')}`">
              <div
                class="mb-4 flex h-32 items-center justify-center rounded-xl border border-white/5 bg-navy-950/70 text-xs font-semibold tracking-wider text-slate-500"
              >
                {{ project.title }} Preview
              </div>
            </slot>

            <div class="flex items-center justify-between gap-2">
              <span class="rounded-full bg-limeaccent-400/15 px-3 py-1 text-[11px] font-bold text-limeaccent-400">
                {{ project.type }}
              </span>
              <span class="text-[11px] font-medium text-slate-400">{{ project.role }}</span>
            </div>

            <h3 class="mt-4 text-xl font-extrabold text-white">{{ project.title }}</h3>
            <p class="mt-1 text-xs font-semibold text-slate-400">{{ project.subtitle }}</p>

            <p class="mt-3 text-xs leading-relaxed text-slate-300">
              {{ project.description }}
            </p>
          </div>

          <div class="mt-6 border-t border-white/10 pt-4">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.tags"
                :key="tech"
                class="rounded bg-navy-950 px-2 py-1 text-[10px] font-semibold text-slate-300"
              >
                {{ tech }}
              </span>
            </div>

            <div v-if="project.link" class="mt-4">
              <a
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold text-limeaccent-400 hover:underline"
              >
                <span>{{ project.linkLabel }}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Highlights / Awards Strip -->
      <div class="mt-16 rounded-2xl border border-white/10 bg-navy-850 p-6 sm:p-8">
        <h3 class="text-lg font-extrabold tracking-wide text-limeaccent-400">
          HONORS &amp; ACHIEVEMENTS
        </h3>
        <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="award in awards"
            :key="award.title"
            class="rounded-xl border border-white/5 bg-navy-900/90 p-4 transition hover:border-limeaccent-400/30"
          >
            <span class="text-[11px] font-extrabold text-limeaccent-400">{{ award.badge }}</span>
            <p class="mt-1 text-sm font-bold text-white">{{ award.title }}</p>
            <p class="mt-1 text-xs text-slate-400">{{ award.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
