import Image from "next/image"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[760px] scroll-mt-24 items-center overflow-hidden bg-background px-6 pb-20 pt-32 sm:px-10 lg:min-h-screen lg:px-16"
    >
      <Image
        src="/images/city-background.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080d17_8%,rgba(8,13,23,0.9)_48%,rgba(8,13,23,0.58)_100%)]" />
      <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full bg-blue-accent/15 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-blue-accent sm:text-sm">
            Back-End Developer <span className="text-text-secondary">/</span> UI/UX Researcher
          </p>
          <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.06em] text-text-primary sm:text-7xl lg:text-8xl">
            Hi, I&apos;m
            <span className="mt-2 block text-blue-accent">Muhammad Fahri.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            Mahasiswa Informatika Universitas Diponegoro yang membangun aplikasi web dan merancang
            pengalaman digital berpusat pada pengguna.
            <span className="mt-2 block text-text-secondary/75">
              Informatics student at Diponegoro University, building web applications and
              human-centered digital experiences.
            </span>
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-blue-accent px-6 py-3 text-sm font-bold text-background transition-transform hover:-translate-y-0.5 hover:bg-blue-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-accent"
            >
              Lihat Proyek / Explore Projects
            </a>
            <a
              href="#contacts"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-blue-accent hover:text-blue-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-accent"
            >
              Hubungi Saya / Get in Touch
            </a>
          </div>

          <a
            href="https://github.com/Fahrimuh21"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-blue-light"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
            </svg>
            GitHub / Fahrimuh21
          </a>
        </div>

        <div className="relative mx-auto flex h-[350px] w-full max-w-md items-end justify-center sm:h-[480px] lg:h-[560px]">
          <div className="absolute bottom-8 h-64 w-64 rounded-full border border-blue-accent/20 bg-blue-accent/10 blur-2xl sm:h-80 sm:w-80" />
          <Image
            src="/images/fahri-portrait.png"
            alt="Muhammad Fahri mengenakan blazer kampus"
            width={383}
            height={600}
            loading="eager"
            sizes="(max-width: 640px) 80vw, 400px"
            className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
          />
          <div className="absolute bottom-8 left-0 z-20 rounded-2xl border border-white/10 bg-background/90 p-4 shadow-xl backdrop-blur-md sm:-left-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-accent">
              BSI Scholarship
            </p>
            <p className="mt-1 text-sm font-semibold text-text-primary">Awardee · 2024</p>
          </div>
        </div>
      </div>
    </section>
  )
}
