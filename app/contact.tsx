export default function Contact() {
  return (
    <section
      id="contacts"
      className="scroll-mt-24 bg-surface/50 px-6 py-24 sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-accent">
            Terhubung / Get in Touch
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] text-text-primary sm:text-6xl">
            Mari Berkolaborasi <span className="text-blue-accent">/</span>
            <span className="block text-text-secondary">Let&apos;s Collaborate.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-text-secondary sm:text-base">
            Terbuka untuk proyek pengembangan back-end, riset UI/UX, dan kesempatan mentoring.
            <span className="mt-2 block text-text-secondary/70">
              Available for back-end development, UI/UX research, and mentoring opportunities.
            </span>
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            href="mailto:fahrimuh775@gmail.com"
            className="group rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-blue-accent/60"
          >
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-accent">
              Email
            </span>
            <span className="mt-3 block text-lg font-semibold text-text-primary group-hover:text-blue-light">
              fahrimuh775@gmail.com
            </span>
          </a>
          <a
            href="tel:+6288226534051"
            className="group rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-blue-accent/60"
          >
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-accent">
              Telepon / Phone · WhatsApp
            </span>
            <span className="mt-3 block text-lg font-semibold text-text-primary group-hover:text-blue-light">
              +62 882 2653 4051
            </span>
          </a>
          <div className="rounded-2xl border border-white/10 bg-surface p-6">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-accent">
              Lokasi / Location
            </span>
            <span className="mt-3 block text-lg font-semibold text-text-primary">
              Brebes, Jawa Tengah / Central Java
            </span>
          </div>
          <a
            href="https://github.com/Fahrimuh21"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-blue-accent/60"
          >
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-accent">
              GitHub
            </span>
            <span className="mt-3 block text-lg font-semibold text-text-primary group-hover:text-blue-light">
              github.com/Fahrimuh21
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
