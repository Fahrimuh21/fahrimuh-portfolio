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
  const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`)
  const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
  window.location.href = `mailto:fahrimuh775@gmail.com?subject=${subject}&body=${body}`
}
</script>

<template>
  <section id="contact" class="bg-[#edd9cf] py-20 text-[#1c120a] md:py-24">
    <div class="mx-auto max-w-4xl px-6">
      <div class="text-center">
        <p class="font-label-caps text-[max(11px,calc(11.5*var(--u)))] uppercase tracking-[0.06em] text-[#3a2618]">
          • • • &nbsp; CONSULTATION &nbsp; • • •
        </p>
        <h2 class="font-serif-display mt-3 text-4xl font-semibold uppercase tracking-[-0.012em] text-[#1c120a] sm:text-5xl">
          LET'S HAVE A CHAT
        </h2>
        <p class="mt-2 text-sm text-[#6d4638]">
          Open for back-end development, UI/UX research collaboration, and mentoring opportunities.
        </p>
      </div>

      <div class="mt-10 grid gap-8 rounded-2xl border border-[#1c120a]/15 bg-[#f5e7df] p-6 sm:p-8 md:grid-cols-5">
        <div class="space-y-4 md:col-span-2">
          <div>
            <p class="font-label-caps text-[10px] uppercase tracking-wider text-[#6d4638]">Location</p>
            <p class="text-sm font-semibold text-[#1c120a]">Brebes, Jawa Tengah, 52252</p>
          </div>
          <div>
            <p class="font-label-caps text-[10px] uppercase tracking-wider text-[#6d4638]">Phone / WhatsApp</p>
            <a href="tel:+6288226534051" class="text-sm font-semibold text-[#1c120a] hover:underline">
              +62 882 2653 4051
            </a>
          </div>
          <div>
            <p class="font-label-caps text-[10px] uppercase tracking-wider text-[#6d4638]">Email</p>
            <a href="mailto:fahrimuh775@gmail.com" class="text-sm font-semibold text-[#1c120a] hover:underline">
              fahrimuh775@gmail.com
            </a>
          </div>

          <div class="flex flex-wrap gap-3 pt-2">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-lg border border-[#1c120a]/20 bg-[#edd9cf] px-3 py-1.5 text-xs font-bold text-[#1c120a] transition-colors hover:border-[#1c120a]"
            >
              LinkedIn: Muhammad Fahri
            </a>
            <a
              href="https://github.com/Fahrimuh21"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-lg border border-[#1c120a]/20 bg-[#edd9cf] px-3 py-1.5 text-xs font-bold text-[#1c120a] transition-colors hover:border-[#1c120a]"
            >
              GitHub: Muhammad Fahri
            </a>
          </div>
        </div>

        <form class="space-y-4 md:col-span-3" @submit.prevent="submitForm">
          <div>
            <label for="contact-name" class="mb-1 block text-xs font-semibold text-[#3a2618]">Your Name</label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              required
              placeholder="Your full name"
              class="w-full rounded-xl border border-[#1c120a]/20 bg-[#edd9cf]/60 px-4 py-2.5 text-sm text-[#1c120a] placeholder-[#6d4638]/70 focus:border-[#1c120a] focus:outline-none"
            />
          </div>
          <div>
            <label for="contact-email" class="mb-1 block text-xs font-semibold text-[#3a2618]">Your Email</label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              required
              placeholder="email@domain.com"
              class="w-full rounded-xl border border-[#1c120a]/20 bg-[#edd9cf]/60 px-4 py-2.5 text-sm text-[#1c120a] placeholder-[#6d4638]/70 focus:border-[#1c120a] focus:outline-none"
            />
          </div>
          <div>
            <label for="contact-message" class="mb-1 block text-xs font-semibold text-[#3a2618]">Message</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="3"
              required
              placeholder="Tell me about your project or collaboration..."
              class="w-full rounded-xl border border-[#1c120a]/20 bg-[#edd9cf]/60 px-4 py-2.5 text-sm text-[#1c120a] placeholder-[#6d4638]/70 focus:border-[#1c120a] focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            class="mag font-label-caps inline-flex items-center justify-center rounded-full bg-[#c9926a] px-7 py-3 text-[11px] uppercase tracking-[0.08em] text-[#f0e2d4] transition-colors hover:bg-[#1c120a]"
          >
            SUBMIT HERE
          </button>

          <p v-if="submitted" class="text-xs font-semibold text-[#3a2618]">
            Message prepared! Opening your email client to contact fahrimuh775@gmail.com.
          </p>
        </form>
      </div>

      <footer class="mt-14 border-t border-[#1c120a]/15 pt-6 text-center text-xs text-[#6d4638]">
        &copy; {{ new Date().getFullYear() }} Muhammad Fahri. Built with Vue 3, GSAP, Lenis &amp; WebGL Slat Renderer.
      </footer>
    </div>
  </section>
</template>
