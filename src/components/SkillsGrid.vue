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
    badgeClass: 'bg-amber-500/15 text-amber-300'
  },
  {
    name: 'Vue.js',
    short: 'VU',
    category: 'Front-End',
    subtitle: 'SPA & Reactivity',
    badgeClass: 'bg-emerald-500/15 text-emerald-300'
  },
  {
    name: 'Laravel',
    short: 'LV',
    category: 'Back-End',
    subtitle: 'PHP & Eloquent',
    badgeClass: 'bg-rose-500/15 text-rose-300'
  },
  {
    name: 'Golang & Gin',
    short: 'GO',
    category: 'Back-End',
    subtitle: 'High-Perf APIs',
    badgeClass: 'bg-cyan-500/15 text-cyan-300'
  },
  {
    name: 'Node.js',
    short: 'NJ',
    category: 'Back-End',
    subtitle: 'REST & MQTT',
    badgeClass: 'bg-green-500/15 text-green-300'
  },
  {
    name: 'Figma',
    short: 'FG',
    category: 'UI/UX',
    subtitle: 'Prototyping & HCD',
    badgeClass: 'bg-violet-500/15 text-violet-300'
  },
  {
    name: 'Tailwind CSS',
    short: 'TW',
    category: 'Front-End',
    subtitle: 'Utility-First UI',
    badgeClass: 'bg-sky-500/15 text-sky-300'
  },
  {
    name: 'Maze & SUS',
    short: 'UX',
    category: 'UI/UX',
    subtitle: 'Usability Testing',
    badgeClass: 'bg-accent-400/15 text-accent-400'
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
  <section id="skills" class="border-b border-slate-800/80 bg-navy-950 py-20 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h2 class="text-3xl font-extrabold tracking-wide text-accent-400 sm:text-4xl">
          MY SKILLS
        </h2>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in tabs"
            :key="tab"
            type="button"
            class="rounded-full px-4 py-1.5 text-xs font-bold transition-colors"
            :class="
              selectedTab === tab
                ? 'bg-accent-400 text-navy-950'
                : 'border border-slate-800 bg-navy-900 text-slate-300 hover:border-accent-400/60'
            "
            @click="selectedTab = tab"
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div class="col-span-2 grid grid-cols-2 gap-4 sm:col-span-3 sm:grid-cols-4 lg:col-span-4">
          <div
            v-for="skill in filteredSkills"
            :key="skill.name"
            class="group flex aspect-square flex-col items-center justify-center rounded-2xl border border-slate-800 bg-navy-900 p-4 text-center transition-colors hover:border-accent-400/60"
          >
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-extrabold tracking-tight"
              :class="skill.badgeClass"
            >
              {{ skill.short }}
            </div>
            <p class="mt-3 text-xs font-bold text-slate-100 group-hover:text-accent-400">
              {{ skill.name }}
            </p>
            <p class="mt-0.5 text-[10px] text-slate-400">{{ skill.subtitle }}</p>
          </div>
        </div>

        <div
          class="col-span-2 flex flex-col justify-between rounded-2xl border border-accent-400/30 bg-navy-900 p-6 text-center sm:col-span-3 lg:col-span-2"
        >
          <div class="my-auto">
            <p class="text-5xl font-extrabold text-accent-400 sm:text-6xl">2024</p>
            <p class="mt-3 text-base font-bold leading-snug text-white">
              BSI Awardee &amp;<br />Active Builder
            </p>
            <p class="mt-2 text-xs leading-relaxed text-slate-400">
              BSI Scholarship Unggulan 2024, OSN &amp; BSI Mentor, and National UI/UX &amp; ICPC Competitor.
            </p>
          </div>
          <div class="mt-6 border-t border-slate-800 pt-4 text-xs font-semibold text-accent-400">
            GPA 3.69 / 4.00 — Undip
          </div>
        </div>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-2">
        <span class="mr-2 text-xs font-bold tracking-widest text-slate-500">ALSO:</span>
        <span
          v-for="tag in additionalSkills"
          :key="tag"
          class="rounded-full border border-slate-800 bg-navy-900 px-3.5 py-1.5 text-xs font-medium text-slate-300"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </section>
</template>
