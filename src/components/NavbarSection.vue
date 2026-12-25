<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SewingIcons from './SewingIcons.vue'

const emit = defineEmits(['open-order'])

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Katalog', href: '#katalog' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
]

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function handleOrderClick() {
  closeMenu()
  emit('open-order')
}

function handleScroll() {
  isScrolled.value = window.scrollY > 16
}

function handleKeydown(e) {
  if (e.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header
    class="sticky top-0 z-40 transition-colors duration-200 bg-[#2F4A44] text-[#FAF6EE]"
    :class="isScrolled ? 'border-b-2 border-dashed border-[#D4A24C]/65' : 'border-b border-[#FAF6EE]/10'"
  >
    <nav
      class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4"
      aria-label="Navigasi utama SiJaol"
    >
      <!-- Logo -->
      <a
        href="#beranda"
        class="inline-flex items-center gap-2.5 text-[#FAF6EE] hover:text-[#D4A24C] transition-colors rounded-sm"
      >
        <span
          class="w-9 h-9 rounded-md border border-[#D4A24C]/60 bg-[#233833] flex items-center justify-center text-[#D4A24C]"
        >
          <SewingIcons name="needle" size-class="w-5 h-5" />
        </span>
        <span class="flex flex-col leading-none">
          <span class="font-heading text-xl font-bold tracking-tight">SiJaol</span>
          <span class="text-[11px] text-[#D4A24C] font-medium">Sistem Jahit Online</span>
        </span>
      </a>

      <!-- Menu Desktop -->
      <ul class="hidden lg:flex items-center gap-7">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="text-sm font-medium text-[#FAF6EE]/90 hover:text-[#D4A24C] transition-colors py-1 border-b-2 border-transparent hover:border-dashed hover:border-[#D4A24C]"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- CTA Desktop & Hamburger Mobile -->
      <div class="flex items-center gap-3">
        <button
          type="button"
          @click="handleOrderClick"
          class="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#D4A24C] hover:bg-[#B68632] text-[#232321] font-semibold text-sm transition-colors cursor-pointer"
        >
          Pesan Sekarang
        </button>

        <button
          type="button"
          class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#FAF6EE]/25 text-[#FAF6EE] hover:border-[#D4A24C] hover:text-[#D4A24C] transition-colors cursor-pointer"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-nav-drawer"
          aria-label="Buka menu navigasi"
          @click="toggleMenu"
        >
          <svg
            class="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- Mobile Drawer Backdrop + Menu -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 z-50 bg-[#232321]/60 lg:hidden"
        @click.self="closeMenu"
      >
        <Transition
          appear
          enter-active-class="transition-transform duration-250 ease-out"
          enter-from-class="translate-x-full"
          enter-to-class="translate-x-0"
          leave-active-class="transition-transform duration-200 ease-in"
          leave-from-class="translate-x-0"
          leave-to-class="translate-x-full"
        >
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi seluler"
            class="ml-auto w-76 max-w-[85vw] h-full bg-[#2F4A44] text-[#FAF6EE] border-l-2 border-dashed border-[#D4A24C]/55 p-6 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between pb-5 border-b border-dashed border-[#FAF6EE]/20">
                <span class="font-heading text-lg font-bold text-[#FAF6EE]">Menu SiJaol</span>
                <button
                  type="button"
                  aria-label="Tutup menu navigasi"
                  class="w-9 h-9 rounded-md border border-[#FAF6EE]/25 flex items-center justify-center text-[#FAF6EE] hover:text-[#D4A24C] hover:border-[#D4A24C] transition-colors cursor-pointer"
                  @click="closeMenu"
                >
                  <svg
                    class="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <ul class="mt-6 space-y-2">
                <li v-for="link in navLinks" :key="link.href">
                  <a
                    :href="link.href"
                    class="block px-3 py-3 rounded-md text-base font-medium text-[#FAF6EE] hover:bg-[#233833] hover:text-[#D4A24C] transition-colors"
                    @click="closeMenu"
                  >
                    {{ link.label }}
                  </a>
                </li>
              </ul>
            </div>

            <div class="pt-6 border-t border-dashed border-[#FAF6EE]/20 space-y-3">
              <button
                type="button"
                @click="handleOrderClick"
                class="w-full py-3 px-4 rounded-md bg-[#D4A24C] hover:bg-[#B68632] text-[#232321] font-semibold text-sm transition-colors cursor-pointer"
              >
                Pesan Jahit Sekarang
              </button>
              <p class="text-xs text-[#FAF6EE]/75 text-center">
                Layanan pelanggan: Senin–Sabtu, 08.30–19.00 WIB
              </p>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </header>
</template>
