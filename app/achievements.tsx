const achievements = [
  {
    badge: "Beasiswa / Scholarship",
    title: "BSI Scholarship Unggulan 2024",
    role: "Penerima / Awardee",
  },
  {
    badge: "Juara 1 / 1st Place",
    title: "UI/UX Challenge FIKOMDIGI FEST 2026",
    role: "Peneliti & Desainer UI/UX / UI/UX Researcher & Designer",
  },
  {
    badge: "Juara 2 / 2nd Place",
    title: "HI-TECH 8 UI/UX Competition 2026",
    role: "Peneliti & Desainer UI/UX / UI/UX Researcher & Designer",
  },
  {
    badge: "Juara 3 / 3rd Place",
    title: "Silogy National Competition 2026",
    role: "Peneliti & Desainer UI/UX / UI/UX Researcher & Designer",
  },
  {
    badge: "7 Finalis Teratas / Top 7 Finalist",
    title: "UXVIDIA Arkavidia 10.0 ITB 2026",
    role: "Peneliti & Desainer UI/UX / UI/UX Researcher & Designer",
  },
  {
    badge: "Finalis / Finalist",
    title: "ICPC Asia Jakarta Regional Contest 2025",
    role: "Programmer Kompetitif / Competitive Programmer",
  },
  {
    badge: "Proposal Didanai / Funded Proposal",
    title: "PKM Karsa Cipta 2026",
    role: "Insinyur Perangkat Lunak / Software Engineer",
  },
]

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-24 border-y border-white/10 bg-background px-6 py-24 sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-accent">
              Pencapaian / Achievements
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] text-text-primary sm:text-6xl">
              Pencapaian <span className="text-blue-accent">/</span>
              <span className="block text-text-secondary">Recognition.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-text-secondary">
            Beberapa pencapaian akademik, desain, dan kompetisi.
            <span className="mt-1 block text-text-secondary/70">
              Selected academic, design, and competition achievements.
            </span>
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <article
              key={achievement.title}
              className="rounded-2xl border border-white/10 bg-surface p-5 transition-colors hover:border-blue-accent/50"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-light">
                {achievement.badge}
              </span>
              <h3 className="mt-3 text-base font-bold leading-snug text-text-primary">
                {achievement.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">{achievement.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
