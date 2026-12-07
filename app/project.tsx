"use client"

import { useState } from "react"

const categories = ["Semua / All", "Web & IoT", "UI/UX"] as const

type PortfolioProject = {
  title: string
  type: string
  role: string
  subtitle: string
  description: string
  descriptionEn: string
  tags: string[]
  link?: string
  linkLabel?: string
}

const projects: PortfolioProject[] = [
  {
    title: "Ruang Kita",
    type: "Web & IoT",
    role: "Manajer Proyek & Pengembang Web / Project Manager & Web Developer",
    subtitle: "Sistem Reservasi dan Pengelolaan Fasilitas / Facility Reservation & Management System",
    description:
      "Saya mengoordinasikan kerja tim dan membangun aplikasi Vue.js + Laravel untuk reservasi fasilitas, jadwal ketersediaan, laporan, ekspor CSV, dan integrasi API.",
    descriptionEn:
      "I coordinated team workflows and built a Vue.js + Laravel app for facility reservations, availability schedules, reports, CSV exports, and API integrations.",
    tags: ["Vue.js", "Laravel", "REST API", "CSV Export"],
    link: "https://github.com/Fahrimuh21/Reservasi-Fasilitas-",
    linkLabel: "Lihat repositori / View repository",
  },
  {
    title: "NaspionTech",
    type: "Web & IoT",
    role: "Pengembang Full-Stack & IoT / Full-Stack & IoT Developer",
    subtitle: "Sistem Pemantauan Selang Nasogastrik Berbasis IoT / IoT-Based Nasogastric Tube Monitoring System",
    description:
      "Saya membangun dashboard pemantauan responsif dengan Vue.js dan REST API Node.js yang terhubung ke HiveMQ MQTT untuk visualisasi sensor, notifikasi, dan riwayat.",
    descriptionEn:
      "I built a responsive Vue.js dashboard and Node.js REST API with HiveMQ MQTT for live sensor views, alerts, and monitoring history.",
    tags: ["Vue.js", "Node.js", "HiveMQ MQTT", "Real-Time"],
    link: "https://naspiontech.com/",
    linkLabel: "Kunjungi situs / Visit website",
  },
  {
    title: "TEPAT",
    type: "UI/UX",
    role: "Peneliti & Desainer UI/UX / UI/UX Researcher & Designer",
    subtitle: "Platform Layanan Publik dan Navigasi Bantuan Sosial / Civic Services & Public Benefits Platform",
    description:
      "Saya merancang alur dan antarmuka berpusat pada pengguna untuk konsultasi (TanyaHak), simulasi kelayakan (CekHak), dan pengelolaan dokumen (SiapBerkas).",
    descriptionEn:
      "I designed human-centered flows for consultations (TanyaHak), benefit eligibility checks (CekHak), and document management (SiapBerkas).",
    tags: ["Figma", "HCD", "User Flows", "Civic Tech"],
  },
  {
    title: "HigienKu",
    type: "UI/UX",
    role: "Desainer UI/UX / UI/UX Designer",
    subtitle: "Aplikasi Sanitasi untuk UMKM Kuliner / Sanitation App for Culinary SMEs",
    description:
      "Saya membuat prototipe Figma dan menguji kegunaan dengan Maze. Fitur utamanya mencakup PindaiKu, HarianKu, dan LaporKu.",
    descriptionEn:
      "I created Figma prototypes and ran Maze usability tests. Core modules include PindaiKu, HarianKu, and LaporKu.",
    tags: ["Figma", "Maze", "Usability Testing", "HCD"],
  },
  {
    title: "REKSAKA",
    type: "UI/UX",
    role: "Desainer UI/UX / UI/UX Designer",
    subtitle: "Aplikasi Pendamping Remaja dan Wali / Companion App for Youth & Guardians",
    description:
      "Saya merancang pengalaman yang tenang dan suportif bagi remaja serta wali melalui fitur Peta Diri, Ruang Latih, dan Cermin Pendamping.",
    descriptionEn:
      "I designed a calm, supportive experience for teens and guardians through Peta Diri, Ruang Latih, and Cermin Pendamping.",
    tags: ["Figma", "Empathetic Copy", "HCD", "Usability Testing"],
  },
  {
    title: "MindBridge",
    type: "UI/UX",
    role: "Peneliti & Desainer UI/UX / UI/UX Researcher & Designer",
    subtitle: "Aplikasi Pengenalan Emosi untuk Anak / Emotion Recognition App for Children",
    description:
      "Saya merancang aplikasi yang membantu anak dengan alexithymia mengenali emosi melalui Design Thinking, prototipe interaktif, pengujian Maze, dan evaluasi SUS.",
    descriptionEn:
      "I designed an app to help children with alexithymia recognize emotions through Design Thinking, interactive prototypes, Maze tests, and SUS evaluation.",
    tags: ["Design Thinking", "Maze", "SUS", "Figma"],
  },
]

export default function Project() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>(categories[0])
  const visibleProjects =
    selectedCategory === categories[0]
      ? projects
      : projects.filter((project) => project.type === selectedCategory)

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-white/10 bg-surface/50 px-6 py-24 sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-accent">
              Pilihan Karya / Selected Work
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] text-text-primary sm:text-6xl">
              Proyek Pilihan <span className="text-blue-accent">/</span>
              <span className="block text-text-secondary">Selected Work.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === category
                    ? "bg-blue-accent text-background"
                    : "border border-white/15 text-text-secondary hover:border-blue-accent hover:text-text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <article
              key={project.title}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-blue-accent/50"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-blue-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-light">
                  {project.type}
                </span>
                <span className="text-xs font-semibold tabular-nums text-text-secondary/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-black tracking-tight text-text-primary">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-text-secondary">
                {project.subtitle}
              </p>
              <p className="mt-4 text-xs font-semibold leading-relaxed text-blue-light/90">
                {project.role}
              </p>
              <p className="mt-4 text-sm leading-6 text-text-secondary">{project.description}</p>
              <p className="mt-3 text-sm leading-6 text-text-secondary/70">
                {project.descriptionEn}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-background px-2.5 py-1 text-[11px] font-medium text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-bold uppercase tracking-[0.12em] text-blue-light hover:text-text-primary"
                >
                  {project.linkLabel}
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
