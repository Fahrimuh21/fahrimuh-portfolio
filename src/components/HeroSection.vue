<script setup>
import { onMounted, ref } from 'vue'
import { slatCanvas, makeRng } from '../utils/slatRenderer'
import heroBackground from '../assets/Background.png'

const wordmarkCanvas = ref(null)

onMounted(async () => {
  await Promise.all([
    document.fonts.load('700 100px Syncopate'),
    document.fonts.load('600 40px "Cormorant Garamond"'),
    document.fonts.load('20px "Krona One"')
  ])

  const { gsap, SplitText } = window
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isDesktop = window.innerWidth >= 992
  const Out = gsap.parseEase('Out') || 'power3.out'

  // Draw giant "FAHRI" slat wordmark with seeded drips
  const cols = isDesktop ? 240 : 150
  const texCanvas = document.createElement('canvas')
  texCanvas.width = 2400
  texCanvas.height = 440
  const tctx = texCanvas.getContext('2d')

  tctx.fillStyle = '#000'
  tctx.fillRect(0, 0, 2400, 440)
  tctx.fillStyle = '#fff'
  tctx.font = '700 300px Syncopate, Arial, sans-serif'
  tctx.textAlign = 'center'
  tctx.save()
  tctx.translate(1200, 352)
  tctx.scale(0.98, 1.08)
  tctx.fillText('FAHRI', 0, 0)
  tctx.restore()

  const imgData = tctx.getImageData(0, 0, 2400, 440)
  const data = imgData.data
  const rng = makeRng(7)
  const colW = 2400 / cols

  for (let c = 0; c < cols; c++) {
    const x0 = Math.floor(c * colW)
    const x1 = Math.floor((c + 1) * colW)
    const br = 0.7 + rng() * 0.2
    let topY = 440
    let botY = 0

    for (let y = 0; y < 440; y++) {
      for (let x = x0; x < x1; x++) {
        const idx = (y * 2400 + x) * 4
        if (data[idx] > 20) {
          if (y < topY) topY = y
          if (y > botY) botY = y
          data[idx] = data[idx + 1] = data[idx + 2] = Math.round(data[idx] * br)
        }
      }
    }

    if (topY < botY) {
      const dripUp = Math.round(rng() * rng() * 60)
      const dripDn = Math.round(rng() * rng() * 90)
      const stripeW = Math.max(1, Math.round((x1 - x0) * 0.34))
      const sx0 = x0 + Math.floor((x1 - x0 - stripeW) / 2)
      const val = Math.round(255 * br)

      for (let y = Math.max(0, topY - dripUp); y < topY; y++) {
        for (let x = sx0; x < sx0 + stripeW; x++) {
          const idx = (y * 2400 + x) * 4
          data[idx] = data[idx + 1] = data[idx + 2] = val
        }
      }
      for (let y = botY + 1; y <= Math.min(439, botY + dripDn); y++) {
        for (let x = sx0; x < sx0 + stripeW; x++) {
          const idx = (y * 2400 + x) * 4
          data[idx] = data[idx + 1] = data[idx + 2] = val
        }
      }
    }
  }
  tctx.putImageData(imgData, 0, 0)

  const wmSlat = slatCanvas(
    wordmarkCanvas.value,
    [
      {
        type: 'canvas',
        el: texCanvas,
        config: {
          xSquares: cols,
          ySquares: 60,
          blackPoint: 255,
          whitePoint: reducedMotion ? 0 : 255.5,
          bgOpacity: 0
        }
      }
    ],
    { fill: '#eef4ff' }
  )

  if (reducedMotion || !gsap) return

  if (wmSlat) {
    gsap.to(wmSlat.layers[0].cfg, {
      whitePoint: 0,
      duration: 1.6,
      delay: 0.35,
      ease: Out
    })
  }

  const splitLbl = new SplitText('.hero-label', { type: 'words' })
  const wraps = [-150, 75, -75, 150]
  gsap.from(splitLbl.words, {
    scale: 0,
    opacity: 0,
    yPercent: (i) => wraps[i % wraps.length],
    duration: 1.2,
    delay: 0.25,
    stagger: { each: 0.025, from: 'random' },
    ease: Out
  })

  gsap.from(['.hero-nav', '.info-row'], {
    yPercent: 60,
    opacity: 0,
    duration: 1.2,
    delay: 0.3,
    stagger: 0.1,
    ease: Out
  })

  gsap.from('.hero-badge', {
    scale: 0,
    rotation: -25,
    opacity: 0,
    duration: 1.2,
    delay: 0.5,
    ease: Out
  })

  if (isDesktop) {
    gsap.to(['.hero-label', '.wordmark-w'], {
      yPercent: -100,
      scale: 0.5,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-scroll-area',
        start: 'top top',
        end: '50% bottom',
        scrub: 0.25
      }
    })

    const shrinkTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-scroll-area',
        start: '70% bottom',
        end: 'bottom bottom',
        scrub: 1
      }
    })
    shrinkTl.to('.hero-w', { scale: 0.3, ease: Out, duration: 1 }, 0)
    shrinkTl.to('.hero-s', { opacity: 0, duration: 0.33, ease: 'none' }, 0)
  } else {
    gsap.to(['.hero-label', '.wordmark-w'], {
      yPercent: -60,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-scroll-area',
        start: 'top top',
        end: '50% bottom',
        scrub: 0.25
      }
    })
    gsap.to('.hero-w', {
      scale: 0.55,
      ease: Out,
      scrollTrigger: {
        trigger: '.hero-scroll-area',
        start: '50% bottom',
        end: 'bottom bottom',
        scrub: 1
      }
    })
  }
})
</script>

<template>
  <section class="hero-scroll-area relative h-[220vh] bg-[#16243a] lg:h-[260vh]">
    <div class="hero-w sticky top-0 z-[1] h-screen w-full overflow-hidden bg-[#080d17]">
      <img
        :src="heroBackground"
        alt=""
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-[center_45%] opacity-40"
      />

      <!-- Restrained blue tint keeps the portrait backdrop in the site palette. -->
      <div
        class="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_45%,rgba(88,166,255,0.2)_0%,rgba(8,13,23,0.9)_68%,#080d17_100%)]"
      />

      <!-- Bottom scrim -->
      <div
        class="hero-s relative z-[2] h-full w-full before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(to_top,rgba(8,13,23,0.78)_0%,rgba(8,13,23,0.45)_28%,transparent_55%)]"
      >
        <!-- Nav -->
        <nav
          class="hero-nav absolute left-0 right-0 top-[calc(30*var(--u))] z-10 flex h-[calc(40*var(--u))] items-center justify-between px-[calc(28*var(--u))] lg:px-[calc(36*var(--u))]"
        >
          <div class="flex items-center gap-[calc(42*var(--u))]">
            <a
              href="#about"
              class="mag font-label-caps inline-flex min-h-[24px] items-center gap-[calc(14*var(--u))] text-[max(11px,calc(13*var(--u)))] uppercase tracking-[0.06em]"
            >
              <span
                class="h-[calc(15*var(--u))] w-[calc(30*var(--u))] border-y-[calc(2*var(--u))] border-[#eef4ff]"
              />
              <span>TENTANG / ABOUT</span>
            </a>
            <a
              href="#skills"
              class="font-label-caps hidden min-h-[24px] items-center text-[max(11px,calc(13*var(--u)))] uppercase tracking-[0.06em] lg:inline-flex"
            >
              KEAHLIAN / SKILLS
            </a>
          </div>

          <a
            href="#top"
            class="font-wide-display text-[max(14px,calc(26*var(--u)))] font-bold uppercase tracking-[0.01em] text-[#eef4ff]"
          >
            FAHRI
          </a>

          <div class="flex items-center gap-[calc(26*var(--u))]">
            <a
              href="#projects"
              class="font-label-caps hidden min-h-[24px] items-center text-[max(11px,calc(13*var(--u)))] uppercase tracking-[0.06em] lg:inline-flex"
            >
              PROYEK / PROJECTS
            </a>
            <a
              href="#contact"
              class="mag font-label-caps inline-flex h-[max(28px,calc(35*var(--u)))] items-center justify-center rounded-full bg-[#58a6ff] px-[calc(22*var(--u))] text-[max(11px,calc(12.5*var(--u)))] uppercase tracking-[0.06em] text-[#080d17]"
            >
              KONTAK / CONTACT
            </a>
          </div>
        </nav>

        <!-- Hero Label -->
        <p
          class="hero-label font-label-caps absolute left-[calc(20*var(--u))] top-[calc(84*var(--u))] z-[5] text-[max(11px,calc(15*var(--u)))] uppercase tracking-[0.09em] text-[#eef4ff] lg:left-[calc(52*var(--u))] lg:top-[calc(132*var(--u))] lg:text-[max(11px,calc(20*var(--u)))]"
        >
          PENGEMBANG BACK-END · RISET UI/UX
          <span class="mt-1 block text-[0.78em] tracking-[0.07em] text-[#c4d2e5]">
            BACK-END DEV · UI/UX RESEARCH
          </span>
        </p>

        <!-- Circular Badge -->
        <a
          href="#projects"
          class="hero-badge mag font-label-caps absolute left-1/2 top-[calc(230*var(--u))] z-[6] flex h-[calc(104*var(--u))] w-[calc(104*var(--u))] -translate-x-1/2 items-center justify-center rounded-full border-[calc(1.5*var(--u))] border-[#eef4ff]/90 text-center text-[max(11px,calc(11.5*var(--u)))] uppercase leading-[1.35] tracking-[0.06em] lg:bottom-[max(calc(372*var(--u)),calc(18px+182*var(--u)))] lg:left-[calc(50%-58*var(--u))] lg:top-auto lg:h-[calc(146*var(--u))] lg:w-[calc(146*var(--u))] lg:translate-x-0"
        >
          <span>
            <span class="block">BEASISWA BSI</span>
            <span class="block text-[0.72em] text-[#c4d2e5]">BSI SCHOLARSHIP</span>
            <span class="mt-1 block">2024</span>
          </span>
        </a>

        <!-- Giant Slat Wordmark -->
        <div
          class="wordmark-w absolute bottom-[calc(150px+92*var(--u))] left-1/2 z-[5] h-[calc(70*var(--u))] w-[calc(358*var(--u))] -translate-x-1/2 [filter:drop-shadow(0_calc(3*var(--u))_calc(14*var(--u))_rgba(10,6,3,0.55))] lg:bottom-[max(calc(176*var(--u)),8px)] lg:h-[calc(182*var(--u))] lg:w-[calc(980*var(--u))]"
        >
          <canvas ref="wordmarkCanvas" class="block h-full w-full" />
        </div>

        <!-- Portfolio summary -->
        <div
          class="info-row absolute bottom-[34px] left-[calc(12*var(--u))] right-[calc(12*var(--u))] z-[5] grid grid-cols-3 text-center lg:bottom-[calc(52*var(--u))] lg:left-[calc(425*var(--u))] lg:right-[calc(10*var(--u))]"
        >
          <div class="px-[calc(10*var(--u))]">
            <p class="font-label-caps text-[max(11px,calc(13.5*var(--u)))] uppercase tracking-[0.06em]">
              PENGEMBANG BACK-END
            </p>
            <p class="font-label-caps mt-[calc(4*var(--u))] text-[max(11px,calc(9.5*var(--u)))] uppercase tracking-[0.08em] opacity-90">
              BACK-END · LARAVEL · GIN · NODE
            </p>
          </div>
          <div class="relative px-[calc(10*var(--u))] before:absolute before:-bottom-[calc(6*var(--u))] before:-top-[calc(6*var(--u))] before:left-0 before:w-[calc(1.5*var(--u))] before:bg-[#eef4ff]">
            <p class="font-label-caps text-[max(11px,calc(13.5*var(--u)))] uppercase tracking-[0.06em]">
              RISET &amp; DESAIN UI/UX
            </p>
            <p class="font-label-caps mt-[calc(4*var(--u))] text-[max(11px,calc(9.5*var(--u)))] uppercase tracking-[0.08em] opacity-90">
              UI/UX RESEARCH · FIGMA · MAZE
            </p>
          </div>
          <div class="relative px-[calc(10*var(--u))] before:absolute before:-bottom-[calc(6*var(--u))] before:-top-[calc(6*var(--u))] before:left-0 before:w-[calc(1.5*var(--u))] before:bg-[#eef4ff]">
            <p class="font-label-caps text-[max(11px,calc(13.5*var(--u)))] uppercase tracking-[0.06em]">
              MAHASISWA INFORMATIKA
            </p>
            <p class="font-label-caps mt-[calc(4*var(--u))] text-[max(11px,calc(9.5*var(--u)))] uppercase tracking-[0.08em] text-[#c4d2e5]">
              UNDIP INFORMATICS STUDENT
            </p>
            <p class="font-label-caps mt-[calc(4*var(--u))] text-[max(11px,calc(9.5*var(--u)))] uppercase tracking-[0.08em] opacity-90">
              IPK / GPA 3.69
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
