"use client"

import Image from "next/image"
import { useState } from "react"

const categories = ["Semua / All", "Back-End", "Front-End", "UI/UX"] as const

const skills = [
  { name: "HTML / CSS / JavaScript", category: "Front-End", image: "/icons/fahri-javascript.png", detail: "Dasar pengembangan web / Web fundamentals" },
  { name: "Vue.js", category: "Front-End", image: "/icons/fahri-vue.png", detail: "Aplikasi & reaktivitas / Apps & reactivity" },
  { name: "Tailwind CSS", category: "Front-End", image: "/icons/fahri-tailwind.png", detail: "Antarmuka utility-first / Utility-first UI" },
  { name: "Laravel", category: "Back-End", image: "/icons/fahri-laravel.png", detail: "PHP & Eloquent ORM" },
  { name: "Go & Gin", category: "Back-End", image: "/icons/fahri-go.png", detail: "Pengembangan API / API development" },
  { name: "Node.js", category: "Back-End", image: "/icons/fahri-node.png", detail: "REST API & MQTT" },
  { name: "Figma", category: "UI/UX", image: "/icons/fahri-figma.png", detail: "Prototipe & HCD / Prototyping & HCD" },
  { name: "Maze & SUS", category: "UI/UX", image: "/icons/fahri-maze.png", detail: "Uji kegunaan / Usability testing" },
]

const additionalSkills = [
  "PHP",
  "Bootstrap",
  "Competitive Programming (C++)",
  "REST APIs",
  "HiveMQ (MQTT)",
  "Database Transactions",
  "Human-Centered Design",
  "Design Thinking",
]

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>(categories[0])
  const visibleSkills =
    selectedCategory === categories[0]
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory)

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-white/10 bg-background px-6 py-24 sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-accent">
              Kemampuan / Capabilities
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] text-text-primary sm:text-6xl">
              Keahlian Saya <span className="text-blue-accent">/</span>
              <span className="block text-text-secondary">My Toolkit.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter skills">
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

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visibleSkills.map((skill) => (
            <article
              key={skill.name}
              className="flex min-h-44 flex-col items-center justify-center rounded-2xl border border-white/10 bg-surface p-5 text-center transition-colors hover:border-blue-accent/50"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white p-2">
                <Image
                  src={skill.image}
                  alt=""
                  aria-hidden="true"
                  width={56}
                  height={56}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h3 className="mt-4 text-sm font-bold text-text-primary">{skill.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">{skill.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-blue-accent">
            Lainnya / Also:
          </span>
          {additionalSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/10 bg-surface px-3 py-1.5 text-xs text-text-secondary"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
