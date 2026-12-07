<script setup>
import { onMounted, ref } from 'vue'
import { slatCanvas, makeRng } from '../utils/slatRenderer'
import portraitOne from '../assets/Foto Fahri 1.png'
import portraitTwo from '../assets/Foto Fahri 2.png'

const bandCanvas = ref(null)

onMounted(async () => {
  await document.fonts.load('600 40px "Cormorant Garamond"')

  // Slat band strip transition (dark -> cream #edd9cf)
  const bTex = document.createElement('canvas')
  bTex.width = 600
  bTex.height = 200
  const bctx = bTex.getContext('2d')
  const bRng = makeRng(11)

  for (let i = 0; i < 600; i++) {
    const lift = 0.5 + 0.3 * Math.sin((i / 600) * 2.2 * Math.PI + 1.3) + bRng() * 0.12
    const wavyH = 0.6 - lift * 0.4
    const g = bctx.createLinearGradient(0, 0, 0, 200)
    g.addColorStop(0, 'rgb(4,4,4)')
    g.addColorStop(Math.max(0.05, Math.min(0.95, wavyH)), 'rgb(60,60,60)')
    g.addColorStop(1, 'rgb(255,255,255)')
    bctx.fillStyle = g
    bctx.fillRect(i, 0, 1, 200)
  }

  slatCanvas(
    bandCanvas.value,
    [
      {
        type: 'canvas',
        el: bTex,
        config: { xSquares: 150, ySquares: 40, blackPoint: 255, whitePoint: 0 }
      }
    ],
    { bg: '#120c07', fill: '#edd9cf' }
  )

  const { gsap, SplitText } = window
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion || !gsap) return

  const Out = gsap.parseEase('Out') || 'power3.out'
  const splitQuote = new SplitText('.prologue-quote', { type: 'chars' })
  gsap.from(splitQuote.chars, {
    opacity: 0.12,
    stagger: 0.1,
    ease: Out,
    scrollTrigger: {
      trigger: '#about',
      start: 'top 75%',
      end: 'bottom 60%',
      scrub: true
    }
  })

  const splitTag = new SplitText('.prologue-tag', { type: 'words' })
  gsap.from(splitTag.words, {
    scale: 0,
    opacity: 0,
    duration: 1.2,
    stagger: 0.05,
    ease: Out,
    scrollTrigger: { trigger: '.prologue-tag', start: 'top bottom', once: true }
  })
})
</script>

<template>
  <section id="about" class="relative z-[3] overflow-hidden bg-[#120c07] px-6 py-24 lg:min-h-[95vh] lg:px-[calc(52*var(--u))] lg:py-[calc(110*var(--u))]">
    <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div
        role="group"
        aria-label="Portraits of Muhammad Fahri"
        class="mx-auto flex h-[300px] w-full max-w-[420px] items-end justify-center sm:h-[380px] lg:h-[440px]"
      >
        <img
          :src="portraitOne"
          alt="Muhammad Fahri in a blue university blazer"
          loading="lazy"
          decoding="async"
          class="h-[82%] w-auto max-w-[58%] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.3)]"
        />
        <img
          :src="portraitTwo"
          alt="Muhammad Fahri standing with arms crossed"
          loading="lazy"
          decoding="async"
          class="-ml-10 h-full w-auto max-w-[58%] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.3)]"
        />
      </div>

      <div>
        <p
          class="prologue-quote font-serif-display max-w-[calc(760*var(--u))] text-left text-[calc(26*var(--u))] font-semibold uppercase leading-[1.03] tracking-[-0.005em] text-[#f0e2d4] lg:ml-auto lg:text-right lg:text-[calc(44*var(--u))]"
        >
          INFORMATICS UNDERGRADUATE AT DIPONEGORO UNIVERSITY BUILDING WEB SYSTEMS IN JAVASCRIPT, PHP, AND GOLANG WHILE CRAFTING HUMAN-CENTERED UI/UX AND MENTORING OSN &amp; BSI SCHOLARS
        </p>

        <div class="mt-12 flex justify-center lg:mt-16">
          <p class="prologue-tag font-label-caps text-[max(11px,calc(11.5*var(--u)))] uppercase tracking-[0.06em] text-[#f0e2d4]">
            • • • &nbsp; ABOUT ME &nbsp; • • •
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Slat Band Transition -->
  <div class="relative z-[3] h-[16vh] bg-[#120c07] lg:h-[26vh]">
    <canvas ref="bandCanvas" class="block h-full w-full" />
  </div>
</template>
