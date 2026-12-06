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
  <section class="hero-glow relative overflow-hidden pb-20 pt-12 md:pb-24 md:pt-16">
    <div class="mx-auto max-w-6xl px-6 text-center">
      <!-- University Badge -->
      <p
        class="mb-3 inline-block rounded-full border border-limeaccent-400/30 bg-limeaccent-400/10 px-4 py-1 text-xs font-semibold tracking-wider text-limeaccent-400"
      >
        S1 Informatics — Diponegoro University
      </p>

      <!-- Main Headline -->
      <h1 class="mx-auto max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
        I'm <span class="text-limeaccent-400">Muhammad Fahri</span>
        <span class="mt-2 block text-xl font-bold text-slate-200 sm:text-2xl md:text-3xl">
          Back-End Developer &amp; UI/UX Researcher
        </span>
      </h1>

      <!-- Centerpiece Portrait + Floating Cards -->
      <div class="relative mx-auto mt-10 flex max-w-4xl flex-col items-center justify-center md:mt-14">
        <!-- Floating Left Card -->
        <div
          class="glass-card z-20 mb-6 w-full max-w-xs rounded-2xl p-4 text-left shadow-2xl transition hover:-translate-y-1 md:absolute md:left-0 md:top-16 md:mb-0 md:-rotate-3"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-white">Awardee BSI Scholarship Unggulan</span>
            <span class="rounded bg-limeaccent-400/20 px-2 py-0.5 text-[11px] font-bold text-limeaccent-400">
              2024
            </span>
          </div>
          <p class="mt-2 text-xs leading-relaxed text-slate-300">
            S1 Informatics at Diponegoro University (GPA <strong class="text-white">3.69/4.00</strong>) &amp; Vice
            Chairman of Anforcom.
          </p>
        </div>

        <!-- Portrait / Avatar Container -->
        <div class="relative z-10 flex flex-col items-center">
          <div
            class="relative h-72 w-64 overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-navy-800 to-navy-950 shadow-2xl sm:h-80 sm:w-72"
          >
            <slot name="portrait">
              <!-- Placeholder slot for personal photo -->
              <img
                src="https://placehold.co/480x560/151B2E/38BDF8?text=Muhammad+Fahri"
                alt="Muhammad Fahri"
                class="h-full w-full object-cover object-top"
              />
            </slot>
            <div
              class="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent"
            ></div>
          </div>

          <!-- Lime-Yellow CTA Pill -->
          <a
            href="#projects"
            class="z-20 -mt-5 inline-flex items-center gap-2 rounded-full bg-limeaccent-400 px-7 py-3 text-xs font-extrabold tracking-widest text-navy-950 shadow-lg shadow-limeaccent-400/20 transition hover:scale-105 hover:bg-limeaccent-500"
          >
            MY PROJECTS
          </a>
        </div>

        <!-- Floating Right Card (MY EXPERTISE) -->
        <div
          class="glass-card z-20 mt-6 w-full max-w-xs rounded-2xl p-4 text-left shadow-2xl transition hover:-translate-y-1 md:absolute md:right-0 md:top-10 md:mt-0 md:rotate-3"
        >
          <p class="mb-3 text-xs font-extrabold tracking-wider text-white">MY EXPERTISE</p>
          <div class="space-y-3 text-xs">
            <div v-for="item in expertiseBars" :key="item.label">
              <div class="mb-1 flex justify-between gap-2 text-[11px] font-semibold text-slate-200">
                <span>{{ item.label }}</span>
                <span class="shrink-0 text-limeaccent-400">{{ item.level }}</span>
              </div>
              <p class="mb-1.5 text-[10px] text-slate-400">{{ item.detail }}</p>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div class="h-full rounded-full bg-limeaccent-400" :style="{ width: item.width }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
