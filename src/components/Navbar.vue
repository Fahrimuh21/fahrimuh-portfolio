<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const navLinks = [
  { label: 'ABOUT ME', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' }
]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-800/80 bg-navy-950/95">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a href="#" class="group flex items-center gap-3">
        <div
          class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-navy-900 text-sm font-extrabold text-accent-400 transition-colors group-hover:border-accent-400"
        >
          MF
        </div>
        <div class="hidden sm:block">
          <p class="text-xs font-bold tracking-widest text-white">MUHAMMAD FAHRI</p>
          <p class="text-[10px] tracking-wider text-slate-400">BACK-END &amp; UI/UX</p>
        </div>
      </a>

      <nav class="hidden items-center gap-8 text-xs font-semibold tracking-widest text-slate-300 md:flex">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="transition-colors hover:text-accent-400"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex items-center gap-3">
        <a
          href="#contact"
          class="inline-flex items-center gap-2.5 rounded-full border border-slate-700 bg-navy-900 py-1.5 pl-4 pr-1.5 text-xs font-bold tracking-wider text-white transition-colors hover:border-accent-400"
        >
          <span>CONTACT</span>
          <span class="flex h-7 w-7 items-center justify-center rounded-full bg-accent-400 text-navy-950">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10" />
            </svg>
          </span>
        </a>

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:border-accent-400 hover:text-accent-400 md:hidden"
          aria-label="Toggle navigation menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg
            v-if="!mobileMenuOpen"
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="border-t border-slate-800 bg-navy-900 px-6 py-4 md:hidden">
      <nav class="flex flex-col gap-3 text-xs font-semibold tracking-widest text-slate-300">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="py-1 transition-colors hover:text-accent-400"
          @click="mobileMenuOpen = false"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
