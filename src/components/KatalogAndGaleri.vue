<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { CATALOG_CATEGORIES, CATALOG_ITEMS, GALLERY_ITEMS } from '../data/sijaolData'

const emit = defineEmits(['select-garment'])

const activeCategory = ref('Semua')

const filteredCatalog = computed(() => {
  if (activeCategory.value === 'Semua') return CATALOG_ITEMS
  return CATALOG_ITEMS.filter((item) => item.category === activeCategory.value)
})

// Lightbox Galeri
const lightboxIndex = ref(null)

const activeGalleryItem = computed(() => {
  if (lightboxIndex.value === null) return null
  return GALLERY_ITEMS[lightboxIndex.value] || null
})

function openLightbox(index) {
  lightboxIndex.value = index
}

function closeLightbox() {
  lightboxIndex.value = null
}

function nextPhoto() {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value + 1) % GALLERY_ITEMS.length
}

function prevPhoto() {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
}

function handleKeydown(e) {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextPhoto()
  if (e.key === 'ArrowLeft') prevPhoto()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <!-- Section 6: Katalog Layanan -->
  <section id="katalog" class="bg-[#FAF6EE] text-[#232321] py-16 lg:py-20 stitch-divider-light">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div class="max-w-xl">
          <h2 class="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232321]">
            Katalog Layanan Jahit Custom
          </h2>
          <p class="mt-3 text-base text-[#857F72] leading-relaxed">
            Pilih kategori pakaian sesuai kebutuhan Anda. Harga final dihitung transparan sebelum pemesanan dikonfirmasi.
          </p>
        </div>

        <!-- Filter Kategori Fungsional -->
        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori pakaian">
          <button
            v-for="cat in CATALOG_CATEGORIES"
            :key="cat"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat"
            @click="activeCategory = cat"
            class="px-4 py-2 rounded-md text-sm font-semibold border transition-colors cursor-pointer"
            :class="
              activeCategory === cat
                ? 'bg-[#2F4A44] text-[#FAF6EE] border-[#2F4A44]'
                : 'bg-[#F2ECE0] text-[#232321] border-[#DFD7C6] hover:border-[#D4A24C]'
            "
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Grid Katalog -->
      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="item in filteredCatalog"
          :key="item.id"
          class="bg-[#F2ECE0]/75 border border-[#DFD7C6] rounded-lg p-6 flex flex-col justify-between hover:border-[#D4A24C] transition-colors"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold px-2.5 py-1 rounded bg-[#2F4A44]/10 text-[#2F4A44]">
                {{ item.category }}
              </span>
              <span class="text-xs font-medium text-[#857F72]">
                {{ item.duration }}
              </span>
            </div>

            <h3 class="mt-4 font-heading text-xl font-bold text-[#232321]">
              {{ item.name }}
            </h3>
            <p class="mt-1 text-base font-semibold text-[#B5473A]">
              {{ item.priceRange }}
            </p>
            <p class="mt-3 text-sm text-[#232321]/80 leading-relaxed">
              {{ item.description }}
            </p>

            <div class="mt-4 pt-4 border-t border-dashed border-[#DFD7C6]">
              <p class="text-xs text-[#857F72] mb-1.5">Rekomendasi kain:</p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="fabric in item.fabrics"
                  :key="fabric"
                  class="text-xs px-2 py-0.5 rounded bg-[#FAF6EE] border border-[#DFD7C6] text-[#232321]"
                >
                  {{ fabric }}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            @click="emit('select-garment', item.id)"
            class="mt-6 w-full py-2.5 px-4 rounded-md bg-[#2F4A44] hover:bg-[#233833] text-[#FAF6EE] font-semibold text-sm transition-colors cursor-pointer"
          >
            Pesan Model Ini
          </button>
        </article>
      </div>
    </div>
  </section>

  <!-- Section 7: Galeri Hasil Jahitan -->
  <section id="galeri" class="bg-[#2F4A44] text-[#FAF6EE] py-16 lg:py-20 stitch-divider-dark">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <h2 class="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF6EE]">
          Galeri Hasil Karya Penjahit Mitra
        </h2>
        <p class="mt-3 text-base text-[#FAF6EE]/80 leading-relaxed">
          Klik salah satu foto untuk melihat detail kain, studio penjahit, dan waktu pengerjaannya.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          v-for="(photo, index) in GALLERY_ITEMS"
          :key="photo.id"
          type="button"
          @click="openLightbox(index)"
          class="group text-left bg-[#233833] border border-[#FAF6EE]/15 hover:border-[#D4A24C] rounded-lg overflow-hidden transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#D4A24C]"
        >
          <div class="aspect-[4/3] w-full overflow-hidden bg-[#233833]">
            <img
              :src="photo.src"
              :alt="photo.alt"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div class="p-4 flex items-center justify-between gap-3">
            <div>
              <h3 class="font-heading text-base font-bold text-[#FAF6EE]">
                {{ photo.title }}
              </h3>
              <p class="text-xs text-[#FAF6EE]/75 mt-0.5">
                {{ photo.tailor }} · {{ photo.city }}
              </p>
            </div>
            <span class="text-xs font-medium text-[#D4A24C] shrink-0">
              Perbesar
            </span>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div
      v-if="activeGalleryItem"
      role="dialog"
      aria-modal="true"
      :aria-label="`Detail foto ${activeGalleryItem.title}`"
      class="fixed inset-0 z-50 bg-[#232321]/85 flex items-center justify-center p-4"
      @click.self="closeLightbox"
    >
      <div class="bg-[#FAF6EE] text-[#232321] rounded-lg max-w-3xl w-full overflow-hidden border-2 border-dashed border-[#D4A24C]">
        <div class="flex items-center justify-between px-5 py-3.5 border-b border-dashed border-[#DFD7C6]">
          <div>
            <h3 class="font-heading text-lg font-bold text-[#232321]">
              {{ activeGalleryItem.title }}
            </h3>
            <p class="text-xs text-[#857F72]">
              {{ activeGalleryItem.tailor }} ({{ activeGalleryItem.city }})
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup galeri foto"
            @click="closeLightbox"
            class="w-9 h-9 rounded-md border border-[#DFD7C6] flex items-center justify-center text-[#232321] hover:border-[#B5473A] hover:text-[#B5473A] transition-colors cursor-pointer"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <div class="bg-[#233833] flex items-center justify-center max-h-[60vh] overflow-hidden">
          <img
            :src="activeGalleryItem.src"
            :alt="activeGalleryItem.alt"
            class="max-h-[60vh] w-auto object-contain"
          />
        </div>

        <div class="px-5 py-4 flex flex-wrap items-center justify-between gap-4 bg-[#F2ECE0]">
          <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <span><strong class="text-[#232321]">Kain:</strong> {{ activeGalleryItem.fabric }}</span>
            <span><strong class="text-[#232321]">Pengerjaan:</strong> {{ activeGalleryItem.duration }}</span>
          </div>
          <div class="flex items-center gap-2">
            <button
              type="button"
              @click="prevPhoto"
              aria-label="Foto sebelumnya"
              class="px-3.5 py-1.5 rounded border border-[#DFD7C6] bg-[#FAF6EE] hover:border-[#2F4A44] text-sm font-medium cursor-pointer"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              @click="nextPhoto"
              aria-label="Foto berikutnya"
              class="px-3.5 py-1.5 rounded bg-[#2F4A44] hover:bg-[#233833] text-[#FAF6EE] text-sm font-medium cursor-pointer"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
