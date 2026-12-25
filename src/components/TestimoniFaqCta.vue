<script setup>
import { ref, computed } from 'vue'
import { TESTIMONIALS, FAQ_ITEMS } from '../data/sijaolData'

const emit = defineEmits(['open-order', 'open-partner'])

// Carousel Testimoni
const currentSlide = ref(0)
const activeTestimonial = computed(() => TESTIMONIALS[currentSlide.value])

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % TESTIMONIALS.length
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
}

// Accordion FAQ
const openFaqId = ref(FAQ_ITEMS[0].id)

function toggleFaq(id) {
  openFaqId.value = openFaqId.value === id ? null : id
}
</script>

<template>
  <!-- Section 8: Testimoni -->
  <section id="testimoni" class="bg-[#FAF6EE] text-[#232321] py-16 lg:py-20">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="max-w-xl">
          <h2 class="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232321]">
            Cerita Pelanggan Setelah Baju Tiba
          </h2>
          <p class="mt-3 text-base text-[#857F72] leading-relaxed">
            Pengalaman nyata pelanggan yang memesan pakaian custom dari rumah melalui SiJaol.
          </p>
        </div>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Testimoni sebelumnya"
            @click="prevSlide"
            class="px-4 py-2 rounded-md border border-[#DFD7C6] bg-[#F2ECE0] hover:border-[#2F4A44] text-sm font-semibold text-[#232321] transition-colors cursor-pointer"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            aria-label="Testimoni berikutnya"
            @click="nextSlide"
            class="px-4 py-2 rounded-md bg-[#2F4A44] hover:bg-[#233833] text-sm font-semibold text-[#FAF6EE] transition-colors cursor-pointer"
          >
            Berikutnya
          </button>
        </div>
      </div>

      <!-- Slider Card -->
      <div class="mt-10 bg-[#F2ECE0] border-2 border-dashed border-[#D4A24C]/70 rounded-lg p-6 sm:p-10">
        <div class="grid md:grid-cols-12 gap-6 items-center">
          <div class="md:col-span-4 flex items-center gap-4">
            <div
              class="w-16 h-16 rounded-full bg-[#2F4A44] text-[#D4A24C] font-heading text-xl font-bold flex items-center justify-center shrink-0 border-2 border-[#D4A24C]"
              aria-hidden="true"
            >
              {{ activeTestimonial.initials }}
            </div>
            <div>
              <p class="font-heading text-lg font-bold text-[#232321]">{{ activeTestimonial.name }}</p>
              <p class="text-sm text-[#857F72]">{{ activeTestimonial.city }}</p>
              <p class="mt-1 text-xs font-semibold text-[#2F4A44]">
                Pesanan: {{ activeTestimonial.garment }}
              </p>
            </div>
          </div>

          <div class="md:col-span-8 md:border-l md:border-dashed md:border-[#DFD7C6] md:pl-8">
            <div class="flex items-center gap-1 text-[#D4A24C] mb-3" :aria-label="`Rating ${activeTestimonial.rating} dari 5`">
              <span v-for="star in activeTestimonial.rating" :key="star" class="text-base" aria-hidden="true">★</span>
            </div>
            <blockquote class="font-heading text-lg sm:text-xl text-[#232321] leading-relaxed">
              “{{ activeTestimonial.quote }}”
            </blockquote>
          </div>
        </div>

        <!-- Indikator Slide -->
        <div class="mt-6 pt-5 border-t border-dashed border-[#DFD7C6] flex items-center justify-between">
          <div class="flex items-center gap-2" role="tablist" aria-label="Pilih testimoni">
            <button
              v-for="(item, idx) in TESTIMONIALS"
              :key="item.id"
              type="button"
              role="tab"
              :aria-selected="currentSlide === idx"
              :aria-label="`Lihat testimoni ${item.name}`"
              @click="currentSlide = idx"
              class="h-2.5 rounded-full transition-all cursor-pointer"
              :class="currentSlide === idx ? 'w-8 bg-[#2F4A44]' : 'w-2.5 bg-[#DFD7C6] hover:bg-[#D4A24C]'"
            ></button>
          </div>
          <span class="text-xs font-medium text-[#857F72]">
            {{ currentSlide + 1 }} dari {{ TESTIMONIALS.length }}
          </span>
        </div>
      </div>
    </div>
  </section>

  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="stitch-divider-light"></div>
  </div>

  <!-- Section 9: FAQ -->
  <section id="faq" class="bg-[#FAF6EE] text-[#232321] py-16 lg:py-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto">
        <h2 class="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232321]">
          Pertanyaan yang Sering Diajukan
        </h2>
        <p class="mt-3 text-base text-[#857F72]">
          Informasi seputar akurasi ukuran, revisi jahitan, pembayaran aman, hingga pengiriman kain.
        </p>
      </div>

      <div class="mt-10 space-y-3.5">
        <div
          v-for="faq in FAQ_ITEMS"
          :key="faq.id"
          class="bg-[#F2ECE0]/70 border border-[#DFD7C6] rounded-lg overflow-hidden"
        >
          <button
            type="button"
            :aria-expanded="openFaqId === faq.id"
            :aria-controls="`panel-${faq.id}`"
            @click="toggleFaq(faq.id)"
            class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F2ECE0] transition-colors cursor-pointer"
          >
            <span class="font-heading text-base sm:text-lg font-bold text-[#232321]">
              {{ faq.question }}
            </span>
            <span
              class="w-7 h-7 rounded-full border border-[#DFD7C6] bg-[#FAF6EE] text-[#2F4A44] flex items-center justify-center shrink-0 font-bold text-base"
              aria-hidden="true"
            >
              {{ openFaqId === faq.id ? '−' : '+' }}
            </span>
          </button>

          <div
            v-show="openFaqId === faq.id"
            :id="`panel-${faq.id}`"
            class="px-5 pb-5 pt-1 text-sm sm:text-base text-[#232321]/85 leading-relaxed border-t border-dashed border-[#DFD7C6]"
          >
            {{ faq.answer }}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 10: CTA Akhir -->
  <section class="bg-[#2F4A44] text-[#FAF6EE] py-16 lg:py-20 stitch-divider-dark">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF6EE]">
        Potongan Rp50.000 untuk Pesanan Pertama &amp; Jaminan Revisi Gratis
      </h2>
      <p class="mt-4 text-base sm:text-lg text-[#FAF6EE]/85 max-w-2xl mx-auto leading-relaxed">
        Setiap jahitan dilindungi garansi penyesuaian ukuran 7 hari tanpa biaya tambahan. Mulai buat pakaian custom Anda hari ini.
      </p>

      <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          @click="emit('open-order')"
          class="w-full sm:w-auto px-7 py-3.5 rounded-md bg-[#D4A24C] hover:bg-[#B68632] text-[#232321] font-semibold text-base transition-colors cursor-pointer"
        >
          Buat Pesanan Pertama
        </button>

        <button
          type="button"
          @click="emit('open-partner')"
          class="w-full sm:w-auto px-7 py-3.5 rounded-md border border-[#FAF6EE]/40 hover:border-[#D4A24C] text-[#FAF6EE] hover:text-[#D4A24C] font-semibold text-base transition-colors cursor-pointer"
        >
          Daftar sebagai Penjahit Mitra
        </button>
      </div>
    </div>
  </section>
</template>
