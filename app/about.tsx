import Image from "next/image"

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/10 bg-background px-6 py-24 sm:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="relative mx-auto flex h-[320px] w-full max-w-md items-end justify-center sm:h-[420px]">
          <div className="absolute bottom-5 h-64 w-64 rounded-full border border-blue-accent/20 bg-blue-accent/10 sm:h-80 sm:w-80" />
          <Image
            src="/images/fahri-profile.png"
            alt="Muhammad Fahri mengenakan blazer kampus biru"
            width={383}
            height={600}
            sizes="(max-width: 640px) 80vw, 400px"
            className="relative z-10 h-[84%] w-auto max-w-[56%] object-contain object-bottom"
          />
          <Image
            src="/images/fahri-portrait.png"
            alt="Muhammad Fahri berdiri dengan tangan terlipat"
            width={383}
            height={600}
            sizes="(max-width: 640px) 80vw, 400px"
            className="relative z-20 -ml-16 h-full w-auto max-w-[56%] object-contain object-bottom drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)]"
          />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-accent">
            Tentang Saya / About Me
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] text-text-primary sm:text-6xl">
            Belajar. Membangun.
            <span className="mt-1 block text-text-secondary">Learn. Build. Understand.</span>
          </h2>
          <p className="mt-7 text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            Saya Muhammad Fahri, mahasiswa Informatika Universitas Diponegoro yang tertarik pada
            pengembangan back-end serta riset dan desain UI/UX. Saya senang membangun solusi digital
            yang fungsional dan merancang pengalaman yang mudah dipahami pengguna.
            <span className="mt-4 block text-text-secondary/75">
              I&apos;m Muhammad Fahri, an Informatics student at Diponegoro University interested
              in back-end development, UI/UX research, and design. I enjoy building functional
              digital solutions and creating experiences that are easy to understand.
            </span>
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-accent">
                Fokus / Focus
              </p>
              <p className="mt-2 font-semibold text-text-primary">Back-End &amp; UI/UX</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-accent">
                Beasiswa / Scholarship
              </p>
              <p className="mt-2 font-semibold text-text-primary">BSI Awardee · 2024</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
