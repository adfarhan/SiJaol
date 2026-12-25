<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue'
import { CATALOG_ITEMS } from '../data/sijaolData'
import SewingIcons from './SewingIcons.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  initialGarmentId: {
    type: String,
    default: 'kemeja-custom',
  },
})

const emit = defineEmits(['close'])

const showMeasureGuide = ref(false)
const submittedCode = ref('')

const form = reactive({
  garmentId: props.initialGarmentId || 'kemeja-custom',
  fabricSource: 'mitra', // 'mitra' | 'sendiri'
  quantity: 1,
  chest: '98',
  waist: '84',
  length: '72',
  customerName: '',
  whatsapp: '',
  city: '',
  notes: '',
})

const touched = reactive({
  quantity: false,
  chest: false,
  waist: false,
  length: false,
  customerName: false,
  whatsapp: false,
  city: false,
})

watch(
  () => props.initialGarmentId,
  (val) => {
    if (val) form.garmentId = val
  },
)

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      submittedCode.value = ''
    }
  },
)

const selectedGarment = computed(() => {
  return CATALOG_ITEMS.find((item) => item.id === form.garmentId) || CATALOG_ITEMS[0]
})

const estimatedTotal = computed(() => {
  const qty = Math.max(1, Number(form.quantity) || 1)
  const fabricAdd = form.fabricSource === 'mitra' ? 85000 : 0
  const subtotal = (selectedGarment.value.basePrice + fabricAdd) * qty
  const firstOrderDiscount = 50000
  return {
    subtotal,
    discount: firstOrderDiscount,
    final: Math.max(0, subtotal - firstOrderDiscount),
  }
})

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

const errors = computed(() => {
  const err = {}
  const qty = Number(form.quantity)
  if (!form.quantity || Number.isNaN(qty) || qty < 1 || qty > 100) {
    err.quantity = 'Jumlah pesanan harus antara 1 hingga 100 potong.'
  }

  const chest = Number(form.chest)
  if (!form.chest || Number.isNaN(chest) || chest < 65 || chest > 155) {
    err.chest = 'Lingkar dada harus diisi antara 65–155 cm.'
  }

  const waist = Number(form.waist)
  if (!form.waist || Number.isNaN(waist) || waist < 50 || waist > 150) {
    err.waist = 'Lingkar pinggang harus diisi antara 50–150 cm.'
  }

  const length = Number(form.length)
  if (!form.length || Number.isNaN(length) || length < 40 || length > 165) {
    err.length = 'Panjang baju harus diisi antara 40–165 cm.'
  }

  if (!form.customerName.trim() || form.customerName.trim().length < 3) {
    err.customerName = 'Nama lengkap minimal 3 huruf.'
  }

  const waClean = form.whatsapp.replace(/[\s-]/g, '')
  if (!/^(08|\+628|628)\d{8,12}$/.test(waClean)) {
    err.whatsapp = 'Nomor WhatsApp harus diawali 08 atau +62 dan terdiri dari 10–14 digit.'
  }

  if (!form.city.trim() || form.city.trim().length < 3) {
    err.city = 'Tuliskan kota tujuan pengiriman (minimal 3 huruf).'
  }

  return err
})

function touchAll() {
  Object.keys(touched).forEach((key) => {
    touched[key] = true
  })
}

function handleSubmit() {
  touchAll()
  if (Object.keys(errors.value).length > 0) return

  const randomNum = Math.floor(1000 + Math.random() * 9000)
  submittedCode.value = `SJL-2026-${randomNum}`
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div
    v-if="isOpen"
    role="dialog"
    aria-modal="true"
    aria-label="Formulir Pesan Jahit Custom SiJaol"
    class="fixed inset-0 z-50 bg-[#232321]/75 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    @click.self="emit('close')"
  >
    <div class="bg-[#FAF6EE] text-[#232321] rounded-lg max-w-2xl w-full my-auto border-2 border-dashed border-[#D4A24C] overflow-hidden max-h-[92vh] flex flex-col">
      <!-- Header Modal -->
      <div class="bg-[#2F4A44] text-[#FAF6EE] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0">
        <div class="flex items-center gap-3">
          <span class="w-9 h-9 rounded-md bg-[#233833] border border-[#D4A24C]/60 text-[#D4A24C] flex items-center justify-center">
            <SewingIcons name="tape" size-class="w-5 h-5" />
          </span>
          <div>
            <h2 class="font-heading text-lg sm:text-xl font-bold">Pesan Jahit Custom</h2>
            <p class="text-xs text-[#FAF6EE]/80">Estimasi harga langsung dihitung sebelum konfirmasi</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Tutup formulir pemesanan"
          @click="emit('close')"
          class="w-9 h-9 rounded-md border border-[#FAF6EE]/25 flex items-center justify-center hover:border-[#D4A24C] hover:text-[#D4A24C] cursor-pointer"
        >
          ✕
        </button>
      </div>

      <!-- Body Modal -->
      <div class="p-5 sm:p-6 overflow-y-auto space-y-5">
        <!-- State Konfirmasi Sukses -->
        <div v-if="submittedCode" class="py-4 space-y-4 text-center">
          <div class="w-14 h-14 rounded-full bg-[#2F4A44] text-[#D4A24C] mx-auto flex items-center justify-center">
            <SewingIcons name="shield-stitch" size-class="w-7 h-7" />
          </div>
          <h3 class="font-heading text-2xl font-bold text-[#232321]">
            Permintaan Jahit Diterima
          </h3>
          <p class="text-sm text-[#232321]/85 max-w-md mx-auto leading-relaxed">
            Terima kasih, <strong>{{ form.customerName }}</strong>. Tim SiJaol akan menghubungi WhatsApp Anda di
            <strong>{{ form.whatsapp }}</strong> dalam 15 menit untuk pencocokan penjahit mitra.
          </p>
          <div class="bg-[#F2ECE0] border-2 border-dashed border-[#D4A24C] rounded-lg p-4 max-w-sm mx-auto">
            <p class="text-xs text-[#857F72]">Kode Pesanan Anda</p>
            <p class="font-heading text-xl font-bold text-[#2F4A44] mt-0.5">{{ submittedCode }}</p>
            <p class="text-xs text-[#232321]/80 mt-2">
              {{ selectedGarment.name }} ({{ form.quantity }} pcs) · Estimasi {{ formatRupiah(estimatedTotal.final) }}
            </p>
          </div>
          <button
            type="button"
            @click="emit('close')"
            class="px-6 py-2.5 rounded-md bg-[#2F4A44] text-[#FAF6EE] font-semibold text-sm cursor-pointer"
          >
            Kembali ke Halaman
          </button>
        </div>

        <!-- Form Pemesanan -->
        <form v-else @submit.prevent="handleSubmit" class="space-y-5" novalidate>
          <!-- Jenis Pakaian & Sumber Kain -->
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label for="order-garment" class="block text-xs font-semibold text-[#232321] mb-1.5">
                Jenis Pakaian
              </label>
              <select
                id="order-garment"
                v-model="form.garmentId"
                class="w-full px-3.5 py-2.5 rounded-md bg-[#F2ECE0] border border-[#DFD7C6] text-sm text-[#232321]"
              >
                <option v-for="item in CATALOG_ITEMS" :key="item.id" :value="item.id">
                  {{ item.name }} ({{ item.duration }})
                </option>
              </select>
            </div>

            <div>
              <label for="order-qty" class="block text-xs font-semibold text-[#232321] mb-1.5">
                Jumlah Potong
              </label>
              <input
                id="order-qty"
                v-model.number="form.quantity"
                type="number"
                min="1"
                max="100"
                @blur="touched.quantity = true"
                class="w-full px-3.5 py-2.5 rounded-md bg-[#F2ECE0] border text-sm text-[#232321]"
                :class="touched.quantity && errors.quantity ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
              />
              <p v-if="touched.quantity && errors.quantity" class="mt-1 text-xs text-[#B5473A]">
                {{ errors.quantity }}
              </p>
            </div>
          </div>

          <!-- Pilihan Kain -->
          <div>
            <span class="block text-xs font-semibold text-[#232321] mb-2">Sumber Kain</span>
            <div class="grid sm:grid-cols-2 gap-3">
              <label
                class="flex items-start gap-2.5 p-3 rounded-md border cursor-pointer transition-colors"
                :class="form.fabricSource === 'mitra' ? 'bg-[#2F4A44]/10 border-[#2F4A44]' : 'bg-[#F2ECE0] border-[#DFD7C6]'"
              >
                <input v-model="form.fabricSource" type="radio" value="mitra" class="mt-0.5 accent-[#2F4A44]" />
                <span class="text-xs leading-relaxed">
                  <strong class="block text-sm text-[#232321]">Kain dari Penjahit Mitra</strong>
                  Termasuk estimasi kain standar (+Rp85.000/pcs)
                </span>
              </label>
              <label
                class="flex items-start gap-2.5 p-3 rounded-md border cursor-pointer transition-colors"
                :class="form.fabricSource === 'sendiri' ? 'bg-[#2F4A44]/10 border-[#2F4A44]' : 'bg-[#F2ECE0] border-[#DFD7C6]'"
              >
                <input v-model="form.fabricSource" type="radio" value="sendiri" class="mt-0.5 accent-[#2F4A44]" />
                <span class="text-xs leading-relaxed">
                  <strong class="block text-sm text-[#232321]">Kirim Kain Sendiri</strong>
                  Hanya ongkos jahit, kirim kain ke alamat mitra
                </span>
              </label>
            </div>
          </div>

          <!-- Ukuran Tubuh + Panduan Ukur Mandiri -->
          <div class="bg-[#F2ECE0] border border-[#DFD7C6] rounded-lg p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-sm font-bold text-[#232321]">Ukuran Tubuh Anda (cm)</span>
              <button
                type="button"
                @click="showMeasureGuide = !showMeasureGuide"
                class="text-xs font-semibold text-[#2F4A44] underline decoration-dashed underline-offset-4 cursor-pointer"
              >
                {{ showMeasureGuide ? 'Sembunyikan Panduan Ukur' : 'Lihat Panduan Ukur Mandiri' }}
              </button>
            </div>

            <div
              v-if="showMeasureGuide"
              class="bg-[#FAF6EE] border border-dashed border-[#D4A24C] rounded-md p-3.5 text-xs text-[#232321]/85 space-y-1.5"
            >
              <p><strong>1. Lingkar Dada:</strong> Lingkarkan pita ukur tepat di bagian dada paling penuh secara mendatar.</p>
              <p><strong>2. Lingkar Pinggang:</strong> Ukur bagian pinggang terkecil (sekitar 2–3 cm di atas pusar), jangan terlalu ketat.</p>
              <p><strong>3. Panjang Baju:</strong> Ukur lurus dari pangkal bahu samping leher hingga batas panjang baju yang diinginkan.</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label for="order-chest" class="block text-xs font-medium text-[#232321] mb-1">Lingkar Dada (cm)</label>
                <input
                  id="order-chest"
                  v-model="form.chest"
                  type="number"
                  @blur="touched.chest = true"
                  class="w-full px-3 py-2 rounded bg-[#FAF6EE] border text-sm"
                  :class="touched.chest && errors.chest ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
                />
                <p v-if="touched.chest && errors.chest" class="mt-1 text-[11px] text-[#B5473A]">{{ errors.chest }}</p>
              </div>

              <div>
                <label for="order-waist" class="block text-xs font-medium text-[#232321] mb-1">Lingkar Pinggang (cm)</label>
                <input
                  id="order-waist"
                  v-model="form.waist"
                  type="number"
                  @blur="touched.waist = true"
                  class="w-full px-3 py-2 rounded bg-[#FAF6EE] border text-sm"
                  :class="touched.waist && errors.waist ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
                />
                <p v-if="touched.waist && errors.waist" class="mt-1 text-[11px] text-[#B5473A]">{{ errors.waist }}</p>
              </div>

              <div>
                <label for="order-length" class="block text-xs font-medium text-[#232321] mb-1">Panjang Baju (cm)</label>
                <input
                  id="order-length"
                  v-model="form.length"
                  type="number"
                  @blur="touched.length = true"
                  class="w-full px-3 py-2 rounded bg-[#FAF6EE] border text-sm"
                  :class="touched.length && errors.length ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
                />
                <p v-if="touched.length && errors.length" class="mt-1 text-[11px] text-[#B5473A]">{{ errors.length }}</p>
              </div>
            </div>
          </div>

          <!-- Data Pemesan -->
          <div class="grid sm:grid-cols-3 gap-3.5">
            <div>
              <label for="order-name" class="block text-xs font-semibold text-[#232321] mb-1">Nama Lengkap</label>
              <input
                id="order-name"
                v-model="form.customerName"
                type="text"
                placeholder="Mis. Nadia Kusuma"
                @blur="touched.customerName = true"
                class="w-full px-3 py-2.5 rounded-md bg-[#F2ECE0] border text-sm"
                :class="touched.customerName && errors.customerName ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
              />
              <p v-if="touched.customerName && errors.customerName" class="mt-1 text-[11px] text-[#B5473A]">
                {{ errors.customerName }}
              </p>
            </div>

            <div>
              <label for="order-wa" class="block text-xs font-semibold text-[#232321] mb-1">Nomor WhatsApp</label>
              <input
                id="order-wa"
                v-model="form.whatsapp"
                type="tel"
                placeholder="081234567890"
                @blur="touched.whatsapp = true"
                class="w-full px-3 py-2.5 rounded-md bg-[#F2ECE0] border text-sm"
                :class="touched.whatsapp && errors.whatsapp ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
              />
              <p v-if="touched.whatsapp && errors.whatsapp" class="mt-1 text-[11px] text-[#B5473A]">
                {{ errors.whatsapp }}
              </p>
            </div>

            <div>
              <label for="order-city" class="block text-xs font-semibold text-[#232321] mb-1">Kota Tujuan</label>
              <input
                id="order-city"
                v-model="form.city"
                type="text"
                placeholder="Mis. Bandung"
                @blur="touched.city = true"
                class="w-full px-3 py-2.5 rounded-md bg-[#F2ECE0] border text-sm"
                :class="touched.city && errors.city ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
              />
              <p v-if="touched.city && errors.city" class="mt-1 text-[11px] text-[#B5473A]">
                {{ errors.city }}
              </p>
            </div>
          </div>

          <!-- Ringkasan Estimasi Harga Transparan -->
          <div class="bg-[#2F4A44] text-[#FAF6EE] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="text-xs space-y-1">
              <p class="text-[#FAF6EE]/80">
                Subtotal: {{ formatRupiah(estimatedTotal.subtotal) }} · Potongan Pesanan Pertama: -{{ formatRupiah(estimatedTotal.discount) }}
              </p>
              <p class="font-heading text-lg font-bold text-[#D4A24C]">
                Estimasi Total: {{ formatRupiah(estimatedTotal.final) }}
              </p>
            </div>

            <button
              type="submit"
              class="px-6 py-3 rounded-md bg-[#D4A24C] hover:bg-[#B68632] text-[#232321] font-semibold text-sm transition-colors cursor-pointer shrink-0"
            >
              Konfirmasi Pesanan
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
