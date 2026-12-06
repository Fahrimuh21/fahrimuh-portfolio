<script setup>
const expertiseBars = [
  {
    label: 'Back-End & Web Dev',
    detail: 'JS, PHP, Golang, Laravel, Gin, Node.js, Vue.js',
    level: 'Core',
    width: '92%'
  },
  {
    label: 'UI/UX & HCD',
    detail: 'Figma, Maze, SUS Evaluation',
    level: 'Awarded',
    width: '94%'
  },
  {
    label: 'Competitive Prog. & Mentoring',
    detail: 'ICPC Finalist, OSN & BSI Mentor',
    level: 'Strong',
    width: '88%'
  }
]
</script>

<template>
  <section class="border-b border-slate-800/80 bg-navy-950 py-16 md:py-24">
    <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
      <!-- Left Editorial Column -->
      <div class="lg:col-span-7">
        <div class="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-accent-400">
          <span>S1 Informatics — Diponegoro University</span>
          <span class="text-slate-600">•</span>
          <span class="text-slate-300">GPA 3.69/4.00</span>
        </div>

        <h1 class="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
          I'm <span class="text-accent-400">Muhammad Fahri</span>
        </h1>
        <p class="mt-3 text-xl font-bold text-slate-300 sm:text-2xl">
          Back-End Developer &amp; UI/UX Researcher
        </p>

        <p class="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Building reliable web systems with Laravel, Golang, Node.js, and Vue.js while crafting
          human-centered digital products validated through Figma, Maze, and SUS.
        </p>

        <!-- Primary Actions -->
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            class="inline-flex items-center gap-2 rounded-full bg-accent-400 px-7 py-3 text-xs font-extrabold tracking-widest text-navy-950 transition-colors hover:bg-accent-500"
          >
            MY PROJECTS
          </a>
          <a
            href="#contact"
            class="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-navy-900 px-6 py-3 text-xs font-bold tracking-wider text-slate-200 transition-colors hover:border-accent-400 hover:text-white"
          >
            LET'S TALK
          </a>
        </div>

        <!-- Credential Strip -->
        <div class="mt-10 grid gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-2">
          <div>
            <p class="text-xs font-bold text-white">Awardee BSI Scholarship Unggulan 2024</p>
            <p class="mt-1 text-xs text-slate-400">Academic &amp; leadership scholarship recipient</p>
          </div>
          <div>
            <p class="text-xs font-bold text-white">Vice Chairman of Anforcom</p>
            <p class="mt-1 text-xs text-slate-400">Annual Informatics Competition, Undip</p>
          </div>
        </div>
      </div>

      <!-- Right Visual & Expertise Column -->
      <div class="space-y-4 lg:col-span-5">
        <div class="overflow-hidden rounded-2xl border border-slate-800 bg-navy-900">
          <div class="aspect-[4/4.3] w-full overflow-hidden bg-navy-850">
            <slot name="portrait">
              <img
                src="https://placehold.co/480x520/151D31/38BDF8?text=Muhammad+Fahri"
                alt="Muhammad Fahri"
                class="h-full w-full object-cover object-top"
              />
            </slot>
          </div>
        </div>

        <div class="rounded-2xl border border-slate-800 bg-navy-900 p-5">
          <p class="mb-4 text-xs font-extrabold tracking-widest text-slate-300">MY EXPERTISE</p>
          <div class="space-y-3.5">
            <div v-for="item in expertiseBars" :key="item.label">
              <div class="mb-1 flex justify-between gap-2 text-xs font-semibold text-slate-200">
                <span>{{ item.label }}</span>
                <span class="shrink-0 text-accent-400">{{ item.level }}</span>
              </div>
              <p class="mb-1.5 text-[11px] text-slate-400">{{ item.detail }}</p>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-navy-950">
                <div class="h-full rounded-full bg-accent-400" :style="{ width: item.width }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
