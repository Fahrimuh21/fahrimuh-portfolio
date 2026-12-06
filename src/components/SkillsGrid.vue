<script setup>
import { ref, computed } from 'vue'

const selectedTab = ref('All')
const tabs = ['All', 'Back-End', 'Front-End', 'UI/UX']

const skills = [
  {
    name: 'HTML / CSS / JS',
    short: 'JS',
    category: 'Front-End',
    subtitle: 'Web Fundamentals',
    badgeClass: 'bg-amber-500/20 text-amber-300'
  },
  {
    name: 'Vue.js',
    short: 'VU',
    category: 'Front-End',
    subtitle: 'SPA & Reactivity',
    badgeClass: 'bg-emerald-500/20 text-emerald-300'
  },
  {
    name: 'Laravel',
    short: 'LV',
    category: 'Back-End',
    subtitle: 'PHP & Eloquent',
    badgeClass: 'bg-red-500/20 text-red-400'
  },
  {
    name: 'Golang & Gin',
    short: 'GO',
    category: 'Back-End',
    subtitle: 'High-Perf APIs',
    badgeClass: 'bg-cyan-500/20 text-cyan-300'
  },
  {
    name: 'Node.js',
    short: 'NJ',
    category: 'Back-End',
    subtitle: 'REST & MQTT',
    badgeClass: 'bg-green-500/20 text-green-300'
  },
  {
    name: 'Figma',
    short: 'FG',
    category: 'UI/UX',
    subtitle: 'Prototyping & HCD',
    badgeClass: 'bg-purple-500/20 text-purple-300'
  },
  {
    name: 'Tailwind CSS',
    short: 'TW',
    category: 'Front-End',
    subtitle: 'Utility-First UI',
    badgeClass: 'bg-sky-500/20 text-sky-300'
  },
  {
    name: 'Maze & SUS',
    short: 'UX',
    category: 'UI/UX',
    subtitle: 'Usability Testing',
    badgeClass: 'bg-limeaccent-400/20 text-limeaccent-400'
  }
]

const filteredSkills = computed(() => {
  if (selectedTab.value === 'All') return skills
  return skills.filter((s) => s.category === selectedTab.value)
})

const additionalSkills = [
  'PHP',
  'Bootstrap',
  'C++ Competitive Programming',
  'RESTful APIs',
  'HiveMQ (MQTT)',
  'Database Transactions',
  'Human-Centered Design (HCD)',
  'Design Thinking'
]
</script>

<template>
  <section id="skills" class="border-t border-white/5 bg-navy-950 py-20 md:py-24">
    <div class="mx-auto max-w-5xl px-6">
      <div class="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <h2 class="text-3xl font-extrabold tracking-wide text-limeaccent-400 sm:text-4xl">
          MY SKILLS
        </h2>

        <!-- Interactive Category Filter Tabs -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in tabs"
            :key="tab"
            type="button"
            class="rounded-full px-4 py-1.5 text-xs font-bold transition"
            :class="
              selectedTab === tab
                ? 'bg-limeaccent-400 text-navy-950'
                : 'border border-white/10 bg-navy-850 text-slate-300 hover:border-limeaccent-400/50'
            "
            @click="selectedTab = tab"
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <!-- Responsive Grid: Dark Square Cards + Highlight Card -->
      <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div class="col-span-2 grid grid-cols-2 gap-4 sm:col-span-3 sm:grid-cols-4 lg:col-span-4">
          <div
            v-for="skill in filteredSkills"
            :key="skill.name"
            class="group flex aspect-square flex-col items-center justify-center rounded-2xl border border-white/10 bg-navy-850 p-4 text-center transition duration-200 hover:-translate-y-1 hover:border-limeaccent-400/60"
          >
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-extrabold tracking-tight"
              :class="skill.badgeClass"
            >
              {{ skill.short }}
            </div>
            <p class="mt-3 text-xs font-bold text-slate-100 group-hover:text-limeaccent-400">
              {{ skill.name }}
            </p>
            <p class="mt-0.5 text-[10px] text-slate-400">{{ skill.subtitle }}</p>
          </div>
        </div>

        <!-- Prominent Highlight Card -->
        <div
          class="col-span-2 flex flex-col justify-between rounded-2xl border border-limeaccent-400/25 bg-navy-850 p-6 text-center transition hover:-translate-y-1 hover:border-limeaccent-400/60 sm:col-span-3 lg:col-span-2"
        >
          <div class="my-auto">
            <p class="text-5xl font-extrabold text-limeaccent-400 sm:text-6xl">2024</p>
            <p class="mt-3 text-base font-bold leading-snug text-white">
              BSI Awardee &amp;<br />Active Builder
            </p>
            <p class="mt-2 text-xs leading-relaxed text-slate-400">
              BSI Scholarship Unggulan 2024, OSN &amp; BSI Mentor, and National UI/UX &amp; ICPC Competitor.
            </p>
          </div>
          <div class="mt-6 border-t border-white/10 pt-4 text-xs font-semibold text-limeaccent-400">
            GPA 3.69 / 4.00 — Undip
          </div>
        </div>
      </div>

      <!-- Additional Competencies -->
      <div class="mt-10 text-center">
        <p class="mb-3 text-xs font-bold tracking-widest text-slate-400">ADDITIONAL TOOLS &amp; METHODS</p>
        <div class="flex flex-wrap justify-center gap-2">
          <span
            v-for="tag in additionalSkills"
            :key="tag"
            class="rounded-full border border-white/10 bg-navy-900 px-3.5 py-1.5 text-xs font-medium text-slate-300"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
