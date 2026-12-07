<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const submitted = ref(false)

function submitForm() {
  submitted.value = true
  const subject = encodeURIComponent(`Pesan Portofolio / Portfolio Inquiry from ${form.name}`)
  const body = encodeURIComponent(`Nama / Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
  window.location.href = `mailto:fahrimuh775@gmail.com?subject=${subject}&body=${body}`
}
</script>

<template>
  <section id="contact" class="bg-[#0c1422] py-20 text-[#eef4ff] md:py-24">
    <div class="mx-auto max-w-4xl px-6">
      <div class="text-center">
        <p class="font-label-caps text-[max(11px,calc(11.5*var(--u)))] uppercase tracking-[0.06em] text-[#58a6ff]">
          • • • &nbsp; TERHUBUNG / GET IN TOUCH &nbsp; • • •
        </p>
        <h2 class="font-serif-display mt-3 text-4xl font-semibold tracking-[-0.012em] text-[#eef4ff] sm:text-5xl">
          Mari Berkolaborasi<br /><span class="text-[#a9b8cc]">Let's Collaborate</span>
        </h2>
        <p class="mt-3 text-sm leading-relaxed text-[#a9b8cc]">
          Terbuka untuk proyek pengembangan back-end, riset UI/UX, dan kesempatan mentoring.
          <span class="mt-1 block text-[#8192aa]">
            Available for back-end development, UI/UX research, and mentoring opportunities.
          </span>
        </p>
      </div>

      <div class="mt-10 grid gap-8 rounded-2xl border border-[#a9b8cc]/15 bg-[#111c2d] p-6 sm:p-8 md:grid-cols-5">
        <div class="space-y-4 md:col-span-2">
          <div>
            <p class="font-label-caps text-[10px] uppercase tracking-wider text-[#8fc4ff]">Lokasi / Location</p>
            <p class="text-sm font-semibold text-[#eef4ff]">Brebes, Jawa Tengah 52252 / Brebes, Central Java 52252</p>
          </div>
          <div>
            <p class="font-label-caps text-[10px] uppercase tracking-wider text-[#8fc4ff]">Telepon / Phone · WhatsApp</p>
            <a href="tel:+6288226534051" class="text-sm font-semibold text-[#eef4ff] hover:underline">
              +62 882 2653 4051
            </a>
          </div>
          <div>
            <p class="font-label-caps text-[10px] uppercase tracking-wider text-[#8fc4ff]">Email</p>
            <a href="mailto:fahrimuh775@gmail.com" class="text-sm font-semibold text-[#eef4ff] hover:underline">
              fahrimuh775@gmail.com
            </a>
          </div>

          <div class="flex flex-wrap gap-3 pt-2">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-lg border border-[#a9b8cc]/20 bg-[#16243a] px-3 py-1.5 text-xs font-bold text-[#c4d2e5] transition-colors hover:border-[#58a6ff]"
            >
              LinkedIn / Muhammad Fahri
            </a>
            <a
              href="https://github.com/Fahrimuh21"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-lg border border-[#a9b8cc]/20 bg-[#16243a] px-3 py-1.5 text-xs font-bold text-[#c4d2e5] transition-colors hover:border-[#58a6ff]"
            >
              GitHub / Muhammad Fahri
            </a>
          </div>
        </div>

        <form class="space-y-4 md:col-span-3" @submit.prevent="submitForm">
          <div>
            <label for="contact-name" class="mb-1 block text-xs font-semibold text-[#c4d2e5]">Nama / Name</label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              required
              placeholder="Nama lengkap / Full name"
              class="w-full rounded-xl border border-[#a9b8cc]/25 bg-[#0c1422] px-4 py-2.5 text-sm text-[#eef4ff] placeholder-[#8192aa] focus:border-[#58a6ff] focus:outline-none"
            />
          </div>
          <div>
            <label for="contact-email" class="mb-1 block text-xs font-semibold text-[#c4d2e5]">Email Anda / Your Email</label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              required
              placeholder="nama@domain.com"
              class="w-full rounded-xl border border-[#a9b8cc]/25 bg-[#0c1422] px-4 py-2.5 text-sm text-[#eef4ff] placeholder-[#8192aa] focus:border-[#58a6ff] focus:outline-none"
            />
          </div>
          <div>
            <label for="contact-message" class="mb-1 block text-xs font-semibold text-[#c4d2e5]">Pesan / Message</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="3"
              required
              placeholder="Ceritakan rencana kolaborasi / Tell me about your project..."
              class="w-full rounded-xl border border-[#a9b8cc]/25 bg-[#0c1422] px-4 py-2.5 text-sm text-[#eef4ff] placeholder-[#8192aa] focus:border-[#58a6ff] focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            class="mag font-label-caps inline-flex items-center justify-center rounded-full bg-[#58a6ff] px-7 py-3 text-[11px] uppercase tracking-[0.08em] text-[#080d17] transition-colors hover:bg-[#8fc4ff]"
          >
            KIRIM PESAN / SEND MESSAGE
          </button>

          <p v-if="submitted" class="text-xs font-semibold text-[#a9b8cc]">
            Pesan siap dikirim melalui aplikasi email Anda / Your email app is opening with the message.
          </p>
        </form>
      </div>

      <footer class="mt-14 border-t border-[#a9b8cc]/15 pt-6 text-center text-xs text-[#8192aa]">
        &copy; {{ new Date().getFullYear() }} Muhammad Fahri. Dibangun dengan Vue 3, GSAP, Lenis, dan WebGL / Built with Vue 3, GSAP, Lenis, and WebGL.
      </footer>
    </div>
  </section>
</template>
