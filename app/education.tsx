export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-y border-white/10 bg-surface/50 px-6 py-24 sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-accent">
            Pendidikan / Education
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.05em] text-text-primary sm:text-6xl">
            Perjalanan Akademik
            <span className="block text-text-secondary">Academic Journey</span>
          </h2>
        </div>
        <p className="max-w-xl text-base leading-7 text-text-secondary md:justify-self-end">
          Saat ini menempuh studi Informatika di Universitas Diponegoro.
          <span className="mt-2 block text-text-secondary/75">
            Currently pursuing an Informatics degree at Diponegoro University.
          </span>
        </p>
      </div>

      <article className="mx-auto mt-12 grid max-w-7xl gap-8 rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-accent">
            Studi Saat Ini / Current Studies
          </p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Universitas Diponegoro
          </h3>
          <p className="mt-2 font-semibold text-text-secondary">
            Program Studi Informatika / Informatics Program
          </p>
          <p className="mt-1 text-sm text-text-secondary/70">
            Sedang ditempuh / In progress
          </p>
        </div>
        <div className="border-t border-white/10 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-accent">
            Indeks Prestasi / GPA
          </p>
          <p className="mt-1 text-5xl font-black tracking-tight text-blue-accent">
            3.69<span className="text-2xl text-text-secondary"> / 4.00</span>
          </p>
        </div>
      </article>
    </section>
  )
}
