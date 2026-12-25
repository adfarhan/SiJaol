<script setup>
import { ref, computed } from 'vue'
import SewingIcons from './SewingIcons.vue'
import { ADVANTAGES, PROCESS_STEPS, TRACKING_SAMPLES } from '../data/sijaolData'

const orderCodeInput = ref('SJL-2026-0418')
const searchedCode = ref('SJL-2026-0418')
const trackingError = ref('')

const activeTracking = computed(() => {
  if (!searchedCode.value) return null
  return TRACKING_SAMPLES[searchedCode.value.toUpperCase()] || null
})

function handleTrackSubmit() {
  const cleaned = orderCodeInput.value.trim().toUpperCase()
  if (!cleaned) {
    trackingError.value = 'Masukkan kode pesanan terlebih dahulu, misalnya SJL-2026-0418.'
    searchedCode.value = ''
    return
  }

  if (!TRACKING_SAMPLES[cleaned]) {
    trackingError.value = `Kode "${cleaned}" tidak ditemukan. Coba salah satu kode contoh di bawah.`
    searchedCode.value = ''
    return
  }

  trackingError.value = ''
  searchedCode.value = cleaned
}

function selectSampleCode(code) {
  orderCodeInput.value = code
  searchedCode.value = code
  trackingError.value = ''
}
</script>

<template>
  <!-- Section 4: Keunggulan SiJaol -->
  <section id="layanan" class="bg-[#FAF6EE] text-[#232321] py-16 lg:py-20">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <h2 class="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232321]">
          Mengapa Menjahit Lewat SiJaol Terasa Lebih Tenang
        </h2>
        <p class="mt-3 text-base text-[#857F72] leading-relaxed">
          Setiap proses dirancang untuk menggantikan bolak-balik ke tukang jahit dengan langkah yang terukur dan jelas.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <article
          v-for="item in ADVANTAGES"
          :key="item.id"
          class="bg-[#F2ECE0]/70 border border-[#DFD7C6] rounded-lg p-6 flex flex-col gap-3.5 hover:border-[#D4A24C] transition-colors"
        >
          <div class="w-11 h-11 rounded-md bg-[#2F4A44] text-[#D4A24C] flex items-center justify-center">
            <SewingIcons :name="item.icon" size-class="w-6 h-6" />
          </div>
          <h3 class="font-heading text-lg font-bold text-[#232321]">
            {{ item.title }}
          </h3>
          <p class="text-sm text-[#232321]/80 leading-relaxed">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>

  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="stitch-divider-light"></div>
  </div>

  <!-- Section 5: Cara Kerja (Pattern Path) + Widget Cek Status -->
  <section id="cara-kerja" class="bg-[#FAF6EE] text-[#232321] py-16 lg:py-20">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <h2 class="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232321]">
          Alur Pesanan dari Ukur Hingga Tiba di Rumah
        </h2>
        <p class="mt-3 text-base text-[#857F72] leading-relaxed">
          Ikuti empat tahap jalur pola berikut untuk menyelesaikan pakaian custom Anda.
        </p>
      </div>

      <!-- Pattern Path (alur jalur pola) -->
      <ol class="mt-12 relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Garis jahitan penghubung horizontal pada desktop -->
        <div
          class="hidden lg:block absolute top-7 left-12 right-12 border-t-2 border-dashed border-[#D4A24C] pointer-events-none"
          aria-hidden="true"
        ></div>

        <li
          v-for="step in PROCESS_STEPS"
          :key="step.step"
          class="relative flex flex-col items-start"
        >
          <div class="flex items-center gap-3 z-10 bg-[#FAF6EE] pr-3">
            <span
              class="w-14 h-14 rounded-full bg-[#2F4A44] text-[#D4A24C] border-2 border-dashed border-[#D4A24C] flex items-center justify-center font-heading text-lg font-bold shrink-0"
            >
              {{ step.step }}
            </span>
            <span class="w-9 h-9 rounded-md bg-[#F2ECE0] border border-[#DFD7C6] text-[#2F4A44] flex items-center justify-center">
              <SewingIcons :name="step.icon" size-class="w-5 h-5" />
            </span>
          </div>

          <h3 class="mt-4 font-heading text-lg font-bold text-[#232321]">
            {{ step.title }}
          </h3>
          <p class="mt-2 text-sm text-[#232321]/80 leading-relaxed">
            {{ step.description }}
          </p>
        </li>
      </ol>

      <!-- Widget Cek Status Jahitan Interaktif -->
      <div class="mt-14 bg-[#F2ECE0] border-2 border-dashed border-[#D4A24C]/75 rounded-lg p-6 sm:p-8">
        <div class="grid lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-5 space-y-4">
            <div class="flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-md bg-[#2F4A44] text-[#D4A24C] flex items-center justify-center">
                <SewingIcons name="needle" size-class="w-5 h-5" />
              </span>
              <h3 class="font-heading text-xl font-bold text-[#232321]">
                Lacak Progres Jahitan Anda
              </h3>
            </div>
            <p class="text-sm text-[#232321]/80 leading-relaxed">
              Masukkan kode pesanan untuk melihat tahap pengerjaan pakaian Anda secara langsung.
            </p>

            <form @submit.prevent="handleTrackSubmit" class="space-y-3" novalidate>
              <div>
                <label for="tracking-code-input" class="block text-xs font-semibold text-[#232321] mb-1.5">
                  Kode Pesanan SiJaol
                </label>
                <div class="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="tracking-code-input"
                    v-model="orderCodeInput"
                    type="text"
                    placeholder="Contoh: SJL-2026-0418"
                    class="flex-1 px-3.5 py-2.5 rounded-md bg-[#FAF6EE] border text-sm text-[#232321] placeholder:text-[#857F72]"
                    :class="trackingError ? 'border-[#B5473A]' : 'border-[#DFD7C6] focus:border-[#2F4A44]'"
                    @input="trackingError = ''"
                  />
                  <button
                    type="submit"
                    class="px-5 py-2.5 rounded-md bg-[#2F4A44] hover:bg-[#233833] text-[#FAF6EE] font-semibold text-sm transition-colors cursor-pointer shrink-0"
                  >
                    Cek Status
                  </button>
                </div>
                <p v-if="trackingError" role="alert" class="mt-1.5 text-xs font-medium text-[#B5473A]">
                  {{ trackingError }}
                </p>
              </div>
            </form>

            <div class="pt-1">
              <p class="text-xs text-[#857F72] mb-2">Coba kode simulasi:</p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="code in Object.keys(TRACKING_SAMPLES)"
                  :key="code"
                  type="button"
                  @click="selectSampleCode(code)"
                  class="text-xs font-medium px-2.5 py-1 rounded border transition-colors cursor-pointer"
                  :class="
                    searchedCode === code
                      ? 'bg-[#2F4A44] text-[#FAF6EE] border-[#2F4A44]'
                      : 'bg-[#FAF6EE] text-[#232321] border-[#DFD7C6] hover:border-[#D4A24C]'
                  "
                >
                  {{ code }}
                </button>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            <div v-if="activeTracking" class="bg-[#FAF6EE] border border-[#DFD7C6] rounded-lg p-5 sm:p-6">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-[#DFD7C6]">
                <div>
                  <p class="text-xs text-[#857F72]">Pesanan {{ activeTracking.code }}</p>
                  <p class="font-heading text-lg font-bold text-[#232321]">{{ activeTracking.garment }}</p>
                  <p class="text-xs text-[#2F4A44] font-medium mt-0.5">{{ activeTracking.tailor }}</p>
                </div>
                <span class="text-xs font-semibold px-3 py-1.5 rounded bg-[#D4A24C]/25 text-[#232321]">
                  Target selesai: {{ activeTracking.estimatedDone }}
                </span>
              </div>

              <ul class="mt-4 space-y-3">
                <li
                  v-for="(stage, idx) in activeTracking.stages"
                  :key="stage.label"
                  class="flex items-start justify-between gap-3 text-sm"
                >
                  <div class="flex items-start gap-3">
                    <span
                      class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold mt-0.5 shrink-0"
                      :class="
                        stage.done
                          ? 'bg-[#2F4A44] text-[#FAF6EE]'
                          : stage.active
                            ? 'bg-[#D4A24C] text-[#232321]'
                            : 'bg-[#DFD7C6] text-[#857F72]'
                      "
                    >
                      {{ stage.done ? '✓' : idx + 1 }}
                    </span>
                    <span
                      :class="
                        stage.done || stage.active
                          ? 'font-medium text-[#232321]'
                          : 'text-[#857F72]'
                      "
                    >
                      {{ stage.label }}
                    </span>
                  </div>
                  <span class="text-xs text-[#857F72] shrink-0">{{ stage.time }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
