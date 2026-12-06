<script setup>
import { ref, computed } from 'vue'

const selectedTab = ref('All')
const tabs = ['All', 'Back-End', 'Front-End', 'UI/UX']

const skills = [
  { name: 'HTML / CSS / JS', short: 'JS', category: 'Front-End', subtitle: 'Web Fundamentals' },
  { name: 'Vue.js', short: 'VU', category: 'Front-End', subtitle: 'SPA & Reactivity' },
  { name: 'Laravel', short: 'LV', category: 'Back-End', subtitle: 'PHP & Eloquent' },
  { name: 'Golang & Gin', short: 'GO', category: 'Back-End', subtitle: 'High-Perf APIs' },
  { name: 'Node.js', short: 'NJ', category: 'Back-End', subtitle: 'REST & MQTT' },
  { name: 'Figma', short: 'FG', category: 'UI/UX', subtitle: 'Prototyping & HCD' },
  { name: 'Tailwind CSS', short: 'TW', category: 'Front-End', subtitle: 'Utility-First UI' },
  { name: 'Maze & SUS', short: 'UX', category: 'UI/UX', subtitle: 'Usability Testing' }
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
  <section id="skills" class="border-b border-[#1c120a]/15 bg-[#edd9cf] py-20 text-[#1c120a] md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="font-label-caps text-[max(11px,calc(11.5*var(--u)))] uppercase tracking-[0.06em] text-[#3a2618]">
            • • • &nbsp; CAPABILITIES &nbsp; • • •
          </p>
          <h2 class="font-serif-display mt-3 text-4xl font-semibold uppercase leading-[0.85] tracking-[-0.012em] text-[#1c120a] sm:text-5xl">
            MY SKILLS
          </h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in tabs"
            :key="tab"
            type="button"
            class="font-label-caps rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.06em] transition-colors"
            :class="
              selectedTab === tab
                ? 'bg-[#1c120a] text-[#f0e2d4]'
                : 'border border-[#1c120a]/25 bg-transparent text-[#3a2618] hover:border-[#1c120a]'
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
            class="flex aspect-square flex-col items-center justify-center rounded-2xl border border-[#1c120a]/15 bg-[#f5e7df] p-4 text-center transition-colors hover:border-[#1c120a]/45"
          >
            <div class="font-label-caps flex h-12 w-12 items-center justify-center rounded-xl bg-[#1c120a] text-xs text-[#f0e2d4]">
              {{ skill.short }}
            </div>
            <p class="mt-3 text-xs font-bold text-[#1c120a]">{{ skill.name }}</p>
            <p class="mt-0.5 text-[10px] text-[#6d4638]">{{ skill.subtitle }}</p>
          </div>
        </div>

        <div class="col-span-2 flex flex-col justify-between rounded-2xl border border-[#1c120a]/20 bg-[#120c07] p-6 text-center text-[#f0e2d4] sm:col-span-3 lg:col-span-2">
          <div class="my-auto">
            <p class="font-serif-display text-6xl font-semibold text-[#c9926a]">2024</p>
            <p class="mt-3 text-base font-bold leading-snug text-[#f0e2d4]">
              BSI Awardee &amp;<br />Active Builder
            </p>
            <p class="mt-2 text-xs leading-relaxed text-[#f0e2d4]/75">
              BSI Scholarship Unggulan 2024, OSN &amp; BSI Mentor, and National UI/UX &amp; ICPC Competitor.
            </p>
          </div>
          <div class="font-label-caps mt-6 border-t border-[#f0e2d4]/15 pt-4 text-[11px] uppercase tracking-[0.06em] text-[#c9926a]">
            GPA 3.69 / 4.00 — UNDIP
          </div>
        </div>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-2">
        <span class="font-label-caps mr-2 text-[11px] uppercase tracking-[0.08em] text-[#6d4638]">ALSO:</span>
        <span
          v-for="tag in additionalSkills"
          :key="tag"
          class="rounded-full border border-[#1c120a]/15 bg-[#f5e7df] px-3.5 py-1.5 text-xs font-medium text-[#3a2618]"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </section>
</template>
