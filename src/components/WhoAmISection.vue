<script setup>
const highlights = [
  { label: 'ICPC Asia Jakarta 2025', detail: 'Regional Competitive Programming Finalist' },
  { label: 'PKM Karsa Cipta 2026', detail: 'Funded Proposal — Software Engineer' },
  { label: 'OSN Informatics Tutor', detail: 'SMAN 2 Brebes & MAN 1 Yogyakarta' },
  { label: 'BSI Scholarship Mentor', detail: 'Mentoring BSI Scholarship Pelajar' }
]
</script>

<template>
  <section id="about" class="border-b border-slate-800/80 bg-navy-900 py-20 md:py-24">
    <div class="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12 lg:items-center">
      <!-- Left: Heading & Bio -->
      <div class="lg:col-span-7">
        <h2 class="text-3xl font-extrabold tracking-wide text-accent-400 sm:text-4xl">
          WHO AM I ?
        </h2>

        <div class="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          <p>
            I am <strong class="text-white">Muhammad Fahri</strong>, an Informatics undergraduate student at
            <strong class="text-white">Diponegoro University (2024–Now)</strong> with hands-on experience in web
            development using <strong class="text-white">JavaScript, PHP, and Golang</strong>, working across
            <strong class="text-white">Bootstrap, Tailwind CSS, Laravel, Gin, Node.js, and Vue.js</strong>.
          </p>
          <p>
            In addition to back-end and full-stack development, I specialize in
            <strong class="text-white">UI/UX design &amp; usability testing</strong>—applying Human-Centered Design
            (HCD), Figma prototyping, Maze testing, and System Usability Scale (SUS) evaluations.
          </p>
          <p>
            I also actively mentor students for the
            <strong class="text-white">Informatics Olympiad (OSN)</strong> and serve as a mentor for
            <strong class="text-white">BSI Scholarship Pelajar</strong>.
          </p>
        </div>

        <div class="mt-8">
          <a
            href="#projects"
            class="inline-flex items-center gap-2 rounded-full bg-accent-400 px-7 py-3 text-xs font-extrabold tracking-widest text-navy-950 transition-colors hover:bg-accent-500"
          >
            SHOW MY PROJECTS
          </a>
        </div>
      </div>

      <!-- Right: Structured Credential Grid -->
      <div class="grid gap-4 sm:grid-cols-2 lg:col-span-5">
        <div
          v-for="item in highlights"
          :key="item.label"
          class="rounded-2xl border border-slate-800 bg-navy-950 p-5"
        >
          <p class="text-xs font-extrabold text-accent-400">{{ item.label }}</p>
          <p class="mt-1.5 text-xs leading-relaxed text-slate-300">{{ item.detail }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
