<script setup>
import { ref, computed } from 'vue'
import figmaLogo from '../assets/Figma.png'
import goLogo from '../assets/Go.png'
import javascriptLogo from '../assets/Javascript.png'
import laravelLogo from '../assets/laravel.png'
import mazeLogo from '../assets/Maze.png'
import nodeLogo from '../assets/node.png'
import tailwindLogo from '../assets/tailwind.png'
import vueLogo from '../assets/vue.png'

const selectedTab = ref('All')
const tabs = [
  { value: 'All', label: 'Semua / All' },
  { value: 'Back-End', label: 'Back-End' },
  { value: 'Front-End', label: 'Front-End' },
  { value: 'UI/UX', label: 'UI/UX' }
]

const skills = [
  { name: 'HTML / CSS / JS', image: javascriptLogo, category: 'Front-End', subtitle: { id: 'Dasar Pengembangan Web', en: 'Web Fundamentals' } },
  { name: 'Vue.js', image: vueLogo, category: 'Front-End', subtitle: { id: 'Aplikasi & Reaktivitas', en: 'Apps & Reactivity' } },
  { name: 'Laravel', image: laravelLogo, category: 'Back-End', subtitle: { id: 'PHP & Eloquent ORM', en: 'PHP & Eloquent ORM' } },
  { name: 'Golang & Gin', image: goLogo, category: 'Back-End', subtitle: { id: 'API Berkinerja Tinggi', en: 'High-Performance APIs' } },
  { name: 'Node.js', image: nodeLogo, category: 'Back-End', subtitle: { id: 'API REST & MQTT', en: 'REST APIs & MQTT' } },
  { name: 'Figma', image: figmaLogo, category: 'UI/UX', subtitle: { id: 'Prototipe & HCD', en: 'Prototyping & HCD' } },
  { name: 'Tailwind CSS', image: tailwindLogo, category: 'Front-End', subtitle: { id: 'Antarmuka Utility-First', en: 'Utility-First UI' } },
  { name: 'Maze & SUS', image: mazeLogo, category: 'UI/UX', subtitle: { id: 'Uji Kegunaan', en: 'Usability Testing' } }
]

const filteredSkills = computed(() => {
  if (selectedTab.value === 'All') return skills
  return skills.filter((s) => s.category === selectedTab.value)
})

const additionalSkills = [
  'PHP',
  'Bootstrap',
  'Pemrograman Kompetitif C++ / Competitive Programming',
  'API REST',
  'HiveMQ (MQTT)',
  'Transaksi Basis Data / Database Transactions',
  'Desain Berpusat pada Manusia / Human-Centered Design',
  'Design Thinking'
]
</script>

<template>
  <section id="skills" class="border-b border-[#a9b8cc]/15 bg-[#080d17] py-20 text-[#eef4ff] md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="font-label-caps text-[max(11px,calc(11.5*var(--u)))] uppercase tracking-[0.06em] text-[#58a6ff]">
            • • • &nbsp; KEMAMPUAN / CAPABILITIES &nbsp; • • •
          </p>
          <h2 class="font-serif-display mt-3 text-4xl font-semibold leading-[0.9] tracking-[-0.012em] text-[#eef4ff] sm:text-5xl">
            Keahlian Saya<br /><span class="text-[#a9b8cc]">My Skills</span>
          </h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            type="button"
            class="font-label-caps rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.06em] transition-colors"
            :class="
              selectedTab === tab.value
                ? 'bg-[#58a6ff] text-[#080d17]'
                : 'border border-[#a9b8cc]/30 bg-transparent text-[#c4d2e5] hover:border-[#58a6ff] hover:text-[#eef4ff]'
            "
            @click="selectedTab = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div class="col-span-2 grid grid-cols-2 gap-4 sm:col-span-3 sm:grid-cols-4 lg:col-span-4">
          <div
            v-for="skill in filteredSkills"
            :key="skill.name"
            class="flex aspect-square flex-col items-center justify-center rounded-2xl border border-[#a9b8cc]/15 bg-[#111c2d] p-4 text-center transition-colors hover:border-[#58a6ff]/60"
          >
            <div class="flex h-14 w-14 items-center justify-center rounded-xl bg-[#dcecff] p-2">
              <img
                :src="skill.image"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                class="max-h-full max-w-full object-contain"
              />
            </div>
            <p class="mt-3 text-xs font-bold text-[#eef4ff]">{{ skill.name }}</p>
            <p class="mt-0.5 text-[10px] leading-snug text-[#a9b8cc]">
              {{ skill.subtitle.id }}<br />
              <span class="text-[#8192aa]">{{ skill.subtitle.en }}</span>
            </p>
          </div>
        </div>

        <div class="col-span-2 flex flex-col justify-between rounded-2xl border border-[#58a6ff]/30 bg-[#101b2c] p-6 text-center text-[#eef4ff] sm:col-span-3 lg:col-span-2">
          <div class="my-auto">
            <p class="font-serif-display text-6xl font-semibold text-[#58a6ff]">2024</p>
            <p class="mt-3 text-base font-bold leading-snug text-[#eef4ff]">
              Peraih Beasiswa BSI / BSI Scholar<br />
              <span class="text-[#c4d2e5]">Pengembang Aktif / Active Developer</span>
            </p>
            <p class="mt-2 text-xs leading-relaxed text-[#a9b8cc]">
              Mentor OSN dan BSI, serta peserta kompetisi nasional UI/UX dan ICPC.
              <span class="mt-2 block text-[#8192aa]">
                OSN and BSI mentor, and national UI/UX and ICPC competitor.
              </span>
            </p>
          </div>
          <div class="font-label-caps mt-6 border-t border-[#a9b8cc]/15 pt-4 text-[11px] uppercase tracking-[0.06em] text-[#8fc4ff]">
            IPK / GPA 3.69 / 4.00 — UNDIP
          </div>
        </div>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-2">
        <span class="font-label-caps mr-2 text-[11px] uppercase tracking-[0.08em] text-[#58a6ff]">LAINNYA / ALSO:</span>
        <span
          v-for="tag in additionalSkills"
          :key="tag"
          class="rounded-full border border-[#a9b8cc]/20 bg-[#111c2d] px-3.5 py-1.5 text-xs font-medium text-[#c4d2e5]"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </section>
</template>
