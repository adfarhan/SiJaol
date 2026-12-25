<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue'
import SewingIcons from './SewingIcons.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
})

const emit = defineEmits(['close'])

const isSubmitted = ref(false)

const form = reactive({
  studioName: '',
  city: '',
  whatsapp: '',
  specialty: 'Kemeja & Seragam',
  experienceYears: '3',
})

const touched = reactive({
  studioName: false,
  city: false,
  whatsapp: false,
  experienceYears: false,
})

watch(
  () => props.isOpen,
  (open) => {
    if (open) isSubmitted.value = false
  },
)

const errors = computed(() => {
  const err = {}
  if (!form.studioName.trim() || form.studioName.trim().length < 3) {
    err.studioName = 'Nama penjahit atau rumah jahit minimal 3 huruf.'
  }
  if (!form.city.trim() || form.city.trim().length < 3) {
    err.city = 'Tuliskan kota lokasi studio jahit Anda.'
  }
  const waClean = form.whatsapp.replace(/[\s-]/g, '')
  if (!/^(08|\+628|628)\d{8,12}$/.test(waClean)) {
    err.whatsapp = 'Nomor WhatsApp harus diawali 08 atau +62 (10–14 digit).'
  }
  const exp = Number(form.experienceYears)
  if (form.experienceYears === '' || Number.isNaN(exp) || exp < 1 || exp > 60) {
    err.experienceYears = 'Pengalaman menjahit minimal 1 tahun.'
  }
  return err
})

function handleSubmit() {
  Object.keys(touched).forEach((k) => {
    touched[k] = true
  })
  if (Object.keys(errors.value).length > 0) return
  isSubmitted.value = true
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.isOpen) emit('close')
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div
    v-if="isOpen"
    role="dialog"
    aria-modal="true"
    aria-label="Pendaftaran Penjahit Mitra SiJaol"
    class="fixed inset-0 z-50 bg-[#232321]/75 flex items-center justify-center p-4"
    @click.self="emit('close')"
  >
    <div class="bg-[#FAF6EE] text-[#232321] rounded-lg max-w-lg w-full border-2 border-dashed border-[#D4A24C] overflow-hidden">
      <div class="bg-[#2F4A44] text-[#FAF6EE] px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="w-9 h-9 rounded-md bg-[#233833] border border-[#D4A24C]/60 text-[#D4A24C] flex items-center justify-center">
            <SewingIcons name="scissors" size-class="w-5 h-5" />
          </span>
          <div>
            <h2 class="font-heading text-lg font-bold">Gabung Penjahit Mitra</h2>
            <p class="text-xs text-[#FAF6EE]/80">Terima order jahit custom dari pelanggan seluruh Indonesia</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Tutup pendaftaran mitra"
          @click="emit('close')"
          class="w-8 h-8 rounded border border-[#FAF6EE]/25 flex items-center justify-center hover:border-[#D4A24C] cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div class="p-6">
        <div v-if="isSubmitted" class="text-center py-4 space-y-4">
          <div class="w-12 h-12 rounded-full bg-[#2F4A44] text-[#D4A24C] mx-auto flex items-center justify-center">
            <SewingIcons name="shield-stitch" size-class="w-6 h-6" />
          </div>
          <h3 class="font-heading text-xl font-bold text-[#232321]">Pendaftaran Mitra Terkirim</h3>
          <p class="text-sm text-[#232321]/85 leading-relaxed">
            Tim kurasi SiJaol akan menghubungi <strong>{{ form.studioName }}</strong> melalui WhatsApp
            <strong>{{ form.whatsapp }}</strong> untuk jadwal verifikasi portofolio jahitan.
          </p>
          <button
            type="button"
            @click="emit('close')"
            class="px-5 py-2.5 rounded-md bg-[#2F4A44] text-[#FAF6EE] font-semibold text-sm cursor-pointer"
          >
            Tutup Jendela
          </button>
        </div>

        <form v-else @submit.prevent="handleSubmit" class="space-y-4" novalidate>
          <div>
            <label for="partner-studio" class="block text-xs font-semibold text-[#232321] mb-1">
              Nama Penjahit / Studio Jahit
            </label>
            <input
              id="partner-studio"
              v-model="form.studioName"
              type="text"
              placeholder="Mis. Rumah Jahit Ibu Sari"
              @blur="touched.studioName = true"
              class="w-full px-3.5 py-2.5 rounded-md bg-[#F2ECE0] border text-sm"
              :class="touched.studioName && errors.studioName ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
            />
            <p v-if="touched.studioName && errors.studioName" class="mt-1 text-xs text-[#B5473A]">
              {{ errors.studioName }}
            </p>
          </div>

          <div class="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label for="partner-city" class="block text-xs font-semibold text-[#232321] mb-1">Kota Studio</label>
              <input
                id="partner-city"
                v-model="form.city"
                type="text"
                placeholder="Mis. Yogyakarta"
                @blur="touched.city = true"
                class="w-full px-3.5 py-2.5 rounded-md bg-[#F2ECE0] border text-sm"
                :class="touched.city && errors.city ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
              />
              <p v-if="touched.city && errors.city" class="mt-1 text-xs text-[#B5473A]">{{ errors.city }}</p>
            </div>

            <div>
              <label for="partner-wa" class="block text-xs font-semibold text-[#232321] mb-1">Nomor WhatsApp</label>
              <input
                id="partner-wa"
                v-model="form.whatsapp"
                type="tel"
                placeholder="081234567890"
                @blur="touched.whatsapp = true"
                class="w-full px-3.5 py-2.5 rounded-md bg-[#F2ECE0] border text-sm"
                :class="touched.whatsapp && errors.whatsapp ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
              />
              <p v-if="touched.whatsapp && errors.whatsapp" class="mt-1 text-xs text-[#B5473A]">{{ errors.whatsapp }}</p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label for="partner-specialty" class="block text-xs font-semibold text-[#232321] mb-1">
                Spesialisasi Utama
              </label>
              <select
                id="partner-specialty"
                v-model="form.specialty"
                class="w-full px-3.5 py-2.5 rounded-md bg-[#F2ECE0] border border-[#DFD7C6] text-sm"
              >
                <option>Kemeja &amp; Seragam</option>
                <option>Kebaya &amp; Busana Tradisional</option>
                <option>Jas &amp; Blazer Bespoke</option>
                <option>Dress, Gaun &amp; Tunik</option>
              </select>
            </div>

            <div>
              <label for="partner-exp" class="block text-xs font-semibold text-[#232321] mb-1">
                Pengalaman (Tahun)
              </label>
              <input
                id="partner-exp"
                v-model="form.experienceYears"
                type="number"
                min="1"
                max="60"
                @blur="touched.experienceYears = true"
                class="w-full px-3.5 py-2.5 rounded-md bg-[#F2ECE0] border text-sm"
                :class="touched.experienceYears && errors.experienceYears ? 'border-[#B5473A]' : 'border-[#DFD7C6]'"
              />
              <p v-if="touched.experienceYears && errors.experienceYears" class="mt-1 text-xs text-[#B5473A]">
                {{ errors.experienceYears }}
              </p>
            </div>
          </div>

          <button
            type="submit"
            class="w-full py-3 rounded-md bg-[#D4A24C] hover:bg-[#B68632] text-[#232321] font-semibold text-sm transition-colors cursor-pointer"
          >
            Kirim Pendaftaran Mitra
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
