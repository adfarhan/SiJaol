<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SewingIcons from './SewingIcons.vue'
import { TRUST_STATS } from '../data/sijaolData'

const emit = defineEmits(['open-order', 'open-partner'])

// State interaksi mikro & visibilitas khusus komposisi Kartu Pola Pesanan (Kolom Kanan)
const cardContainerRef = ref(null)
const isCardVisible = ref(false)
const pointerOffset = ref({ x: 0, y: 0 })
const isPointerInside = ref(false)
const prefersReducedMotion = ref(false)

let observer = null
let motionMediaQuery = null

function updateReducedMotion(e) {
  prefersReducedMotion.value = e.matches
  if (e.matches) {
    pointerOffset.value = { x: 0, y: 0 }
    isPointerInside.value = false
  }
}

function handlePointerMove(e) {
  if (prefersReducedMotion.value || window.innerWidth < 1024 || !cardContainerRef.value) return
  const rect = cardContainerRef.value.getBoundingClientRect()
  const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
  const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
  pointerOffset.value = {
    x: Math.max(-1, Math.min(1, normX)),
    y: Math.max(-1, Math.min(1, normY)),
  }
  isPointerInside.value = true
}

function handlePointerLeave() {
  isPointerInside.value = false
  pointerOffset.value = { x: 0, y: 0 }
}

const cardTiltStyle = computed(() => {
  if (prefersReducedMotion.value) return {}
  const rx = (-pointerOffset.value.y * 4.5).toFixed(2)
  const ry = (pointerOffset.value.x * 4.5).toFixed(2)
  return {
    transform: `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`,
    transition: isPointerInside.value ? 'transform 120ms ease-out' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
  }
})

const swatchParallaxStyle = computed(() => {
  if (prefersReducedMotion.value) return {}
  const tx = (-pointerOffset.value.x * 6).toFixed(2)
  const ty = (-pointerOffset.value.y * 6).toFixed(2)
  return {
    transform: `translate3d(${tx}px, ${ty}px, 0)`,
    transition: isPointerInside.value ? 'transform 140ms ease-out' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
  }
})

const tapeParallaxStyle = computed(() => {
  if (prefersReducedMotion.value) return {}
  const tx = (pointerOffset.value.x * 11).toFixed(2)
  const ty = (pointerOffset.value.y * 11).toFixed(2)
  return {
    transform: `translate3d(${tx}px, ${ty}px, 0)`,
    transition: isPointerInside.value ? 'transform 140ms ease-out' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
  }
})

const pinParallaxStyle = computed(() => {
  if (prefersReducedMotion.value) return {}
  const tx = (pointerOffset.value.x * 14).toFixed(2)
  const ty = (pointerOffset.value.y * 14).toFixed(2)
  return {
    transform: `translate3d(${tx}px, ${ty}px, 0)`,
    transition: isPointerInside.value ? 'transform 140ms ease-out' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
  }
})

onMounted(() => {
  motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = motionMediaQuery.matches
  motionMediaQuery.addEventListener('change', updateReducedMotion)

  if (cardContainerRef.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          isCardVisible.value = true
          observer?.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(cardContainerRef.value)
  } else {
    isCardVisible.value = true
  }
})

onUnmounted(() => {
  observer?.disconnect()
  motionMediaQuery?.removeEventListener('change', updateReducedMotion)
})
</script>

<template>
  <section id="beranda" class="bg-[#2F4A44] text-[#FAF6EE] relative overflow-hidden">
    <!-- Latar belakang pola kertas jahit tipis -->
    <div
      class="absolute inset-0 opacity-[0.07] pointer-events-none"
      style="background-image: radial-gradient(#FAF6EE 1px, transparent 1px); background-size: 24px 24px;"
      aria-hidden="true"
    ></div>

    <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Kolom Kiri: Copywriting Nilai Utama -->
        <div class="lg:col-span-7 space-y-6">
          <h1 class="font-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-bold leading-[1.14] text-[#FAF6EE]">
            Jahit Baju Custom Sesuai Ukuran Anda, Tanpa Harus Datang ke Penjahit.
          </h1>

          <p class="text-base sm:text-lg text-[#FAF6EE]/85 leading-relaxed max-w-xl">
            Pesan kemeja, dress, seragam, kebaya, hingga jas langsung secara online di SiJaol. Pilih penjahit mitra
            terverifikasi, kirim ukuran tubuh dengan panduan mandiri, dan pantau progres jahitan hingga tiba di rumah.
          </p>

          <!-- Momen animasi utama: garis jahitan menjahit dari kiri ke kanan saat halaman dimuat -->
          <div class="py-1 max-w-md" aria-hidden="true">
            <svg viewBox="0 0 520 28" class="w-full h-7 overflow-visible">
              <path
                d="M 4 16 Q 130 6, 260 16 T 512 14"
                fill="none"
                stroke="#D4A24C"
                stroke-width="2.2"
                stroke-linecap="round"
                class="animate-hero-stitch"
              />
              <g class="animate-hero-needle">
                <path
                  d="M 0 14 L 18 6 L 15 14 L 18 16 Z"
                  fill="#FAF6EE"
                  stroke="#D4A24C"
                  stroke-width="1"
                />
              </g>
            </svg>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
            <button
              type="button"
              @click="emit('open-order')"
              class="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-[#D4A24C] hover:bg-[#B68632] text-[#232321] font-semibold text-base transition-colors cursor-pointer"
            >
              Pesan Jahit Sekarang
            </button>

            <a
              href="#cara-kerja"
              class="inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-[#FAF6EE]/45 bg-[#233833]/60 hover:bg-[#233833] hover:border-[#D4A24C] text-[#FAF6EE] hover:text-[#D4A24C] font-semibold text-base transition-colors"
            >
              Lihat Cara Kerja
            </a>
          </div>

          <p class="text-sm text-[#FAF6EE]/80 pt-1">
            Anda penjahit profesional?
            <button
              type="button"
              @click="emit('open-partner')"
              class="underline decoration-dashed underline-offset-4 text-[#D4A24C] hover:text-[#FAF6EE] font-medium ml-1 cursor-pointer"
            >
              Daftar sebagai Penjahit Mitra
            </button>
          </p>
        </div>

        <!-- Kolom Kanan: Komposisi Pola Kain & Jarum -->
        <div
          ref="cardContainerRef"
          class="lg:col-span-5 relative lg:py-4 lg:px-3"
          @pointermove="handlePointerMove"
          @pointerleave="handlePointerLeave"
        >
          <!-- Lapisan 1 (belakang): Potongan swatch kain terselip dengan rotasi organik (desktop) -->
          <div
            class="hidden lg:block absolute -top-3 -left-2 w-28 h-36 pointer-events-none z-0"
            :style="swatchParallaxStyle"
            aria-hidden="true"
          >
            <!-- Swatch Hijau Petrol -->
            <div
              class="w-20 h-24 rounded-sm bg-[#2F4A44] border border-[#FAF6EE]/30 -rotate-4 atelier-swatch-shadow opacity-85"
            >
              <div class="w-full h-full border border-dashed border-[#D4A24C]/40 m-1 rounded-xs"></div>
            </div>
            <!-- Swatch Merah Bata -->
            <div
              class="w-16 h-20 rounded-sm bg-[#B5473A] border border-[#FAF6EE]/25 rotate-3 -mt-14 ml-8 atelier-swatch-shadow opacity-85"
            ></div>
            <!-- Swatch Kuningan -->
            <div
              class="w-14 h-16 rounded-sm bg-[#D4A24C] border border-[#232321]/20 -rotate-2 -mt-10 ml-2 atelier-swatch-shadow opacity-80"
            ></div>
          </div>

          <!-- Lapisan 2 (tengah): Kartu Pola Pesanan utama dengan tilt 3D & garis jahitan animasi -->
          <div
            :style="cardTiltStyle"
            class="relative z-10 bg-[#FAF6EE] text-[#232321] rounded-lg p-6 sm:p-7 atelier-card-shadow will-change-transform"
          >
            <!-- Garis jahitan putus-putus di sekeliling kartu yang digambar saat masuk viewport -->
            <svg
              class="absolute inset-0 w-full h-full pointer-events-none rounded-lg overflow-visible"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="calc(100% - 4px)"
                height="calc(100% - 4px)"
                rx="7"
                fill="none"
                stroke="#D4A24C"
                stroke-width="2"
                class="card-stitch-rect"
                :class="{ 'animate-card-stitch': isCardVisible }"
              />
            </svg>

            <!-- Header kartu pola: clean & editorial -->
            <div class="relative z-10 flex items-start justify-between gap-4 pb-5 border-b border-dashed border-[#857F72]/35">
              <div>
                <p class="text-[11px] font-medium tracking-wide text-[#857F72]">
                  Kartu Pola · #SJL-0418
                </p>
                <p class="font-heading text-xl font-bold text-[#232321] mt-0.5 leading-snug">
                  Kemeja Linen Custom
                </p>
              </div>
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#2F4A44]/10 text-[#2F4A44] shrink-0">
                <span class="w-1.5 h-1.5 rounded-full bg-[#2F4A44]" aria-hidden="true"></span>
                Siap Jahit
              </span>
            </div>

            <!-- Tengah: Blueprint pola modern + metrik ukuran bersih 2x2 -->
            <div class="relative z-10 my-6 grid grid-cols-12 gap-5 items-center">
              <!-- Siluet pola di atas kertas pola titik halus -->
              <div
                class="col-span-5 flex items-center justify-center rounded-md py-4 px-2 border border-[#857F72]/20"
                style="background-image: radial-gradient(rgba(133, 127, 114, 0.22) 1px, transparent 1px); background-size: 12px 12px;"
              >
                <svg
                  viewBox="0 0 120 140"
                  class="w-full max-w-[104px] h-auto text-[#2F4A44]"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-label="Ilustrasi pola kemeja custom dengan garis ukur"
                >
                  <path d="M42 18 L60 27 L78 18 L104 32 L96 54 L84 48 L84 124 L36 124 L36 48 L24 54 L16 32 Z" />
                  <path d="M60 27 L60 124" stroke-dasharray="3 3" stroke="#D4A24C" />
                  <path d="M36 62 L84 62" stroke-dasharray="3 3" stroke="#B5473A" />
                  <circle cx="60" cy="48" r="1.4" fill="#D4A24C" stroke="none" />
                  <circle cx="60" cy="68" r="1.4" fill="#D4A24C" stroke="none" />
                  <circle cx="60" cy="88" r="1.4" fill="#D4A24C" stroke="none" />
                </svg>
              </div>

              <!-- Grid ukuran 2x2 modern -->
              <div class="col-span-7 grid grid-cols-2 gap-x-4 gap-y-4">
                <div class="border-l-2 border-[#D4A24C] pl-3">
                  <p class="text-[11px] text-[#857F72]">Lingkar Dada</p>
                  <p class="font-heading text-lg font-bold text-[#232321] tabular-nums mt-0.5">102 cm</p>
                </div>
                <div class="border-l-2 border-[#2F4A44]/40 pl-3">
                  <p class="text-[11px] text-[#857F72]">Lebar Bahu</p>
                  <p class="font-heading text-lg font-bold text-[#232321] tabular-nums mt-0.5">45 cm</p>
                </div>
                <div class="border-l-2 border-[#2F4A44]/40 pl-3">
                  <p class="text-[11px] text-[#857F72]">Panjang Lengan</p>
                  <p class="font-heading text-lg font-bold text-[#232321] tabular-nums mt-0.5">61 cm</p>
                </div>
                <div class="border-l-2 border-[#B5473A]/70 pl-3">
                  <p class="text-[11px] text-[#857F72]">Estimasi Selesai</p>
                  <p class="font-heading text-lg font-bold text-[#2F4A44] mt-0.5">6 hari</p>
                </div>
              </div>
            </div>

            <!-- Footer kartu: ringkas & modern -->
            <div class="relative z-10 flex items-center justify-between pt-4 border-t border-dashed border-[#857F72]/35">
              <div class="flex items-center gap-2">
                <div class="flex -space-x-1">
                  <span class="w-4 h-4 rounded-full bg-[#2F4A44] ring-2 ring-[#FAF6EE]" title="Hijau Petrol"></span>
                  <span class="w-4 h-4 rounded-full bg-[#D4A24C] ring-2 ring-[#FAF6EE]" title="Kuningan"></span>
                  <span class="w-4 h-4 rounded-full bg-[#B5473A] ring-2 ring-[#FAF6EE]" title="Merah Bata"></span>
                </div>
                <span class="text-xs text-[#857F72]">Linen Rami · 3 pilihan warna</span>
              </div>
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F4A44]">
                <SewingIcons name="scissors" size-class="w-3.5 h-3.5 text-[#D4A24C]" />
                Revisi Gratis 7 Hari
              </span>
            </div>
          </div>

          <!-- Lapisan 3a (depan): Jarum pentul menancap di sudut kanan atas kartu (desktop) -->
          <div
            class="hidden lg:block absolute -top-3 right-3 z-20 pointer-events-none"
            :style="pinParallaxStyle"
            aria-hidden="true"
          >
            <div class="relative atelier-prop-shadow">
              <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
                <!-- Batang jarum -->
                <path d="M29 15 L14 36" stroke="#857F72" stroke-width="2" stroke-linecap="round" />
                <path d="M14 36 L11 39" stroke="#232321" stroke-width="1.5" stroke-linecap="round" />
                <!-- Bayangan lubang tusukan di kartu -->
                <ellipse cx="14" cy="36" rx="2.5" ry="1.2" fill="#232321" opacity="0.28" />
                <!-- Kepala jarum pentul -->
                <circle cx="32" cy="12" r="7.5" fill="#B5473A" stroke="#FAF6EE" stroke-width="1.5" />
                <circle cx="30" cy="10" r="2" fill="#FAF6EE" opacity="0.45" />
              </svg>
              <!-- Kilau highlight sweep berkala pada kepala jarum -->
              <div class="absolute top-1 right-1 w-4 h-4 rounded-full overflow-hidden">
                <div class="w-2.5 h-6 bg-[#FAF6EE]/80 blur-[1px] animate-pin-sheen"></div>
              </div>
            </div>
          </div>

          <!-- Lapisan 3b (depan): Pita ukur melingkar diagonal di sudut kanan bawah (desktop) -->
          <div
            class="hidden lg:block absolute -bottom-5 -right-3 z-20 pointer-events-none"
            :style="tapeParallaxStyle"
            aria-hidden="true"
          >
            <div class="animate-tape-sway atelier-prop-shadow opacity-90">
              <svg width="116" height="68" viewBox="0 0 116 68" fill="none">
                <!-- Pita ukur melengkung -->
                <path
                  d="M 8 56 C 32 62, 74 52, 102 18 L 112 28 C 80 65, 34 72, 4 64 Z"
                  fill="#D4A24C"
                  stroke="#232321"
                  stroke-width="1.2"
                />
                <!-- Garis skala sentimeter -->
                <path d="M 22 59 L 23 53" stroke="#232321" stroke-width="1.2" />
                <path d="M 36 58 L 36 50" stroke="#232321" stroke-width="1.3" />
                <path d="M 50 54 L 49 48" stroke="#232321" stroke-width="1.2" />
                <path d="M 64 48 L 62 40" stroke="#232321" stroke-width="1.3" />
                <path d="M 78 40 L 75 34" stroke="#232321" stroke-width="1.2" />
                <path d="M 91 31 L 87 24" stroke="#232321" stroke-width="1.3" />
                <!-- Ujung logam kuningan pita ukur -->
                <path d="M 102 18 L 112 28 L 108 32 L 98 22 Z" fill="#2F4A44" stroke="#FAF6EE" stroke-width="0.9" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Trust Bar -->
      <div class="mt-12 pt-8 stitch-divider-dark grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div
          v-for="stat in TRUST_STATS"
          :key="stat.label"
          class="flex items-start gap-3.5"
        >
          <span class="w-2.5 h-2.5 rounded-full bg-[#D4A24C] mt-2 shrink-0" aria-hidden="true"></span>
          <div>
            <p class="font-heading text-2xl sm:text-3xl font-bold text-[#FAF6EE]">{{ stat.value }}</p>
            <p class="text-sm font-semibold text-[#D4A24C]">{{ stat.label }}</p>
            <p class="text-xs text-[#FAF6EE]/75 mt-0.5">{{ stat.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
