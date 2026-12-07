<script setup>
import { ref, computed, onMounted } from 'vue'

const selectedCategory = ref('All')
const categories = [
  { value: 'All', label: 'Semua / All' },
  { value: 'Web & IoT', label: 'Web & IoT' },
  { value: 'UI/UX', label: 'UI/UX' }
]

const projects = [
  {
    title: 'Ruang Kita',
    subtitle: {
      id: 'Sistem Reservasi dan Pengelolaan Fasilitas',
      en: 'Facility Reservation & Management System'
    },
    type: 'Web & IoT',
    role: { id: 'Manajer Proyek & Pengembang Web', en: 'Project Manager & Web Developer' },
    description: {
      id: 'Saya mengoordinasikan kerja tim dan membangun aplikasi Vue.js + Laravel untuk reservasi fasilitas, jadwal ketersediaan, laporan, ekspor CSV, dan integrasi API.',
      en: 'I coordinated team workflows and built a Vue.js + Laravel app for facility reservations, availability schedules, reports, CSV exports, and API integrations.'
    },
    tags: ['Vue.js', 'Laravel', 'REST API', 'Ekspor CSV / CSV Export'],
    link: 'https://github.com/Fahrimuh21/Reservasi-Fasilitas-',
    linkLabel: { id: 'Lihat Repositori GitHub', en: 'View GitHub Repository' }
  },
  {
    title: 'NaspionTech',
    subtitle: {
      id: 'Sistem Pemantauan Selang Nasogastrik Berbasis IoT',
      en: 'IoT-Based Nasogastric Tube Monitoring System'
    },
    type: 'Web & IoT',
    role: { id: 'Pengembang Full-Stack & IoT', en: 'Full-Stack & IoT Developer' },
    description: {
      id: 'Saya membangun dashboard pemantauan responsif dengan Vue.js dan REST API Node.js yang terhubung ke HiveMQ MQTT untuk visualisasi sensor, notifikasi, dan riwayat.',
      en: 'I built a responsive Vue.js dashboard and Node.js REST API with HiveMQ MQTT for live sensor views, alerts, and monitoring history.'
    },
    tags: ['Vue.js', 'Node.js', 'HiveMQ MQTT', 'Waktu Nyata / Real-Time'],
    link: 'https://naspiontech.com/',
    linkLabel: { id: 'Kunjungi Situs', en: 'Visit Website' }
  },
  {
    title: 'TEPAT',
    subtitle: {
      id: 'Platform Layanan Publik dan Navigasi Bantuan Sosial',
      en: 'Civic Services & Public Benefits Platform'
    },
    type: 'UI/UX',
    role: { id: 'Peneliti & Desainer UI/UX', en: 'UI/UX Researcher & Designer' },
    description: {
      id: 'Saya merancang alur dan antarmuka yang berpusat pada pengguna untuk konsultasi (TanyaHak), simulasi kelayakan (CekHak), dan pengelolaan dokumen (SiapBerkas).',
      en: 'I designed human-centered flows for consultations (TanyaHak), benefit eligibility checks (CekHak), and document management (SiapBerkas).'
    },
    tags: ['Figma', 'HCD', 'Alur Pengguna / User Flows', 'Teknologi Layanan Publik / Civic Tech'],
    link: '',
    linkLabel: ''
  },
  {
    title: 'HigienKu',
    subtitle: {
      id: 'Aplikasi Sanitasi untuk UMKM Kuliner',
      en: 'Sanitation App for Culinary SMEs'
    },
    type: 'UI/UX',
    role: { id: 'Desainer UI/UX', en: 'UI/UX Designer' },
    description: {
      id: 'Saya membuat prototipe Figma dan menguji kegunaan dengan Maze. Fitur utamanya mencakup PindaiKu, HarianKu, dan LaporKu.',
      en: 'I created Figma prototypes and ran Maze usability tests. Core modules include PindaiKu, HarianKu, and LaporKu.'
    },
    tags: ['Figma', 'Maze', 'Uji Kegunaan / Usability Testing', 'HCD'],
    link: '',
    linkLabel: ''
  },
  {
    title: 'REKSAKA',
    subtitle: {
      id: 'Aplikasi Pendamping Remaja dan Wali',
      en: 'Companion App for Youth & Guardians'
    },
    type: 'UI/UX',
    role: { id: 'Desainer UI/UX', en: 'UI/UX Designer' },
    description: {
      id: 'Saya merancang pengalaman pendamping yang tenang dan suportif bagi remaja serta wali melalui fitur Peta Diri, Ruang Latih, dan Cermin Pendamping.',
      en: 'I designed a calm, supportive experience for teens and guardians through Peta Diri, Ruang Latih, and Cermin Pendamping.'
    },
    tags: ['Figma', 'Konten Empatik / Empathetic Copy', 'HCD', 'Uji Kegunaan / Usability Testing'],
    link: '',
    linkLabel: ''
  },
  {
    title: 'MindBridge',
    subtitle: {
      id: 'Aplikasi Pengenalan Emosi untuk Anak',
      en: 'Emotion Recognition App for Children'
    },
    type: 'UI/UX',
    role: { id: 'Peneliti & Desainer UI/UX', en: 'UI/UX Researcher & Designer' },
    description: {
      id: 'Saya merancang aplikasi yang membantu anak dengan alexithymia mengenali emosi melalui Design Thinking, prototipe interaktif, pengujian Maze, dan evaluasi SUS.',
      en: 'I designed an app to help children with alexithymia recognize emotions through Design Thinking, interactive prototypes, Maze tests, and SUS evaluation.'
    },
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
  { badge: 'Juara 1 / 1st Place', title: 'UI/UX Challenge FIKOMDIGI FEST 2026', role: 'Peneliti & Desainer UI/UX / UI/UX Researcher & Designer' },
  { badge: 'Juara 2 / 2nd Place', title: 'HI-TECH 8 UI/UX Competition 2026', role: 'Peneliti & Desainer UI/UX / UI/UX Researcher & Designer' },
  { badge: 'Juara 3 / 3rd Place', title: 'Silogy National Competition 2026', role: 'Peneliti & Desainer UI/UX / UI/UX Researcher & Designer' },
  { badge: '7 Finalis Teratas / Top 7 Finalist', title: 'UXVIDIA Arkavidia 10.0 ITB 2026', role: 'Peneliti & Desainer UI/UX / UI/UX Researcher & Designer' },
  { badge: 'Finalis / Finalist', title: 'ICPC Asia Jakarta Regional Contest 2025', role: 'Programmer Kompetitif / Competitive Programmer' },
  { badge: 'Proposal Didanai / Funded Proposal', title: 'PKM Karsa Cipta 2026', role: 'Insinyur Perangkat Lunak / Software Engineer' }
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
  <section id="projects" class="border-b border-[#c4d2e5]/15 bg-[#0c1422] py-20 text-[#eef4ff] md:py-28">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="font-label-caps text-[max(11px,calc(11.5*var(--u)))] uppercase tracking-[0.06em] text-[#58a6ff]">
            • • • &nbsp; PILIHAN KARYA / SELECTED WORK &nbsp; • • •
          </p>
          <h2 class="font-serif-display mt-3 text-4xl font-semibold leading-[0.9] tracking-[-0.012em] text-[#eef4ff] sm:text-6xl">
            Proyek Pilihan<br />
            <span class="pl-8 text-[#a9b8cc] sm:pl-16">Selected Work</span>
          </h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="category in categories"
            :key="category.value"
            type="button"
            class="font-label-caps rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.06em] transition-colors"
            :class="
              selectedCategory === category.value
                ? 'bg-[#58a6ff] text-[#080d17]'
                : 'border border-[#a9b8cc]/30 bg-transparent text-[#c4d2e5] hover:border-[#58a6ff] hover:text-[#eef4ff]'
            "
            @click="selectedCategory = category.value"
          >
            {{ category.label }}
          </button>
        </div>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="project in filteredProjects"
          :key="project.title"
          class="proj-card flex flex-col justify-between rounded-2xl border border-[#a9b8cc]/15 bg-[#111c2d] p-6 transition-colors hover:border-[#58a6ff]/60"
        >
          <div>
            <slot :name="`screenshot-${project.title.toLowerCase().replace(/\s+/g, '-')}`" />

            <div class="flex items-center justify-between gap-2">
              <span class="font-label-caps rounded-full bg-[#58a6ff]/15 px-3 py-1 text-[10px] uppercase tracking-[0.06em] text-[#8fc4ff]">
                {{ project.type }}
              </span>
              <span class="text-right text-[11px] font-semibold text-[#a9b8cc]">
                {{ project.role.id }}<br />
                <span class="font-normal text-[#8192aa]">{{ project.role.en }}</span>
              </span>
            </div>

            <h3 class="font-serif-display mt-4 text-2xl font-semibold uppercase text-[#eef4ff]">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-xs font-semibold text-[#c4d2e5]">
              {{ project.subtitle.id }}<br />
              <span class="font-normal text-[#8e9eb4]">{{ project.subtitle.en }}</span>
            </p>

            <p class="mt-3 text-xs leading-relaxed text-[#d3deed]">
              {{ project.description.id }}
              <span class="mt-2 block text-[#a9b8cc]">{{ project.description.en }}</span>
            </p>
          </div>

          <div class="mt-6 border-t border-[#a9b8cc]/15 pt-4">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.tags"
                :key="tech"
                class="rounded bg-[#16243a] px-2.5 py-1 text-[10px] font-semibold text-[#c4d2e5]"
              >
                {{ tech }}
              </span>
            </div>

            <div v-if="project.link" class="mt-4">
              <a
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="font-label-caps inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.06em] text-[#58a6ff] underline-offset-4 hover:underline"
              >
                <span>{{ project.linkLabel.id }} / {{ project.linkLabel.en }}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      </div>

      <div class="mt-16 rounded-2xl border border-[#a9b8cc]/15 bg-[#111c2d] p-6 sm:p-8">
        <p class="font-label-caps text-xs uppercase tracking-[0.08em] text-[#58a6ff]">
          PRESTASI / HONORS &amp; ACHIEVEMENTS
        </p>
        <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="award in awards"
            :key="award.title"
            class="rounded-xl border border-[#a9b8cc]/10 bg-[#16243a] p-4"
          >
            <span class="font-label-caps text-[10px] uppercase tracking-[0.06em] text-[#8fc4ff]">
              {{ award.badge }}
            </span>
            <p class="mt-1 text-sm font-bold text-[#eef4ff]">{{ award.title }}</p>
            <p class="mt-1 text-xs text-[#a9b8cc]">{{ award.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
