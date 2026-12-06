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
  <section id="contact" class="border-t border-white/5 bg-navy-950 py-20 md:py-24">
    <div class="mx-auto max-w-4xl px-6">
      <div class="text-center">
        <h2 class="text-3xl font-extrabold tracking-wide text-limeaccent-400 sm:text-4xl">
          LET'S HAVE A CHAT
        </h2>
        <p class="mt-2 text-sm text-slate-400">
          Open for back-end development, UI/UX research collaboration, and mentoring opportunities.
        </p>
      </div>

      <div class="mt-10 grid gap-8 rounded-3xl border border-white/10 bg-navy-850 p-6 sm:p-8 md:grid-cols-5">
        <!-- Contact Details -->
        <div class="space-y-4 md:col-span-2">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Location</p>
            <p class="text-sm font-semibold text-white">Brebes, Jawa Tengah, 52252</p>
          </div>
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Phone / WhatsApp</p>
            <a href="tel:+6288226534051" class="text-sm font-semibold text-white hover:text-limeaccent-400">
              +62 882 2653 4051
            </a>
          </div>
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email</p>
            <a href="mailto:fahrimuh775@gmail.com" class="text-sm font-semibold text-white hover:text-limeaccent-400">
              fahrimuh775@gmail.com
            </a>
          </div>

          <div class="flex flex-wrap gap-3 pt-2">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-lg border border-white/15 bg-navy-900 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-limeaccent-400 hover:text-limeaccent-400"
            >
              LinkedIn: Muhammad Fahri
            </a>
            <a
              href="https://github.com/Fahrimuh21"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-lg border border-white/15 bg-navy-900 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-limeaccent-400 hover:text-limeaccent-400"
            >
              GitHub: Muhammad Fahri
            </a>
          </div>
        </div>

        <!-- Interactive Contact Form -->
        <form class="space-y-4 md:col-span-3" @submit.prevent="submitForm">
          <div>
            <label for="contact-name" class="mb-1 block text-xs font-semibold text-slate-300">Your Name</label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              required
              placeholder="Your full name"
              class="w-full rounded-xl border border-white/10 bg-navy-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-limeaccent-400 focus:outline-none"
            />
          </div>
          <div>
            <label for="contact-email" class="mb-1 block text-xs font-semibold text-slate-300">Your Email</label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              required
              placeholder="email@domain.com"
              class="w-full rounded-xl border border-white/10 bg-navy-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-limeaccent-400 focus:outline-none"
            />
          </div>
          <div>
            <label for="contact-message" class="mb-1 block text-xs font-semibold text-slate-300">Message</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="3"
              required
              placeholder="Tell me about your project or collaboration..."
              class="w-full rounded-xl border border-white/10 bg-navy-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-limeaccent-400 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            class="inline-flex items-center justify-center rounded-full bg-limeaccent-400 px-7 py-3 text-xs font-extrabold tracking-widest text-navy-950 transition hover:bg-limeaccent-500"
          >
            SUBMIT HERE
          </button>

          <p v-if="submitted" class="text-xs font-semibold text-limeaccent-400">
            Message prepared! Opening your email client to contact fahrimuh775@gmail.com.
          </p>
        </form>
      </div>

      <footer class="mt-14 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
        &copy; {{ new Date().getFullYear() }} Muhammad Fahri. Built with Vue 3 &amp; Tailwind CSS.
      </footer>
    </div>
  </section>
</template>
