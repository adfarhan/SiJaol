<script setup>
import { ref } from 'vue'
import SewingIcons from './SewingIcons.vue'

const emit = defineEmits(['open-partner'])

const policyModal = ref(null) // 'privasi' | 'syarat' | null

const socialLinks = [
  { name: 'Instagram', icon: 'instagram', href: 'https://instagram.com' },
  { name: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/6281234567890' },
  { name: 'TikTok', icon: 'tiktok', href: 'https://tiktok.com' },
  { name: 'Email', icon: 'mail', href: 'mailto:halo@sijaol.id' },
]
</script>

<template>
  <!-- Section 11: Footer -->
  <footer id="kontak" class="bg-[#233833] text-[#FAF6EE] border-t-2 border-dashed border-[#D4A24C]/45">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Brand -->
        <div class="space-y-3">
          <div class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-md border border-[#D4A24C]/60 bg-[#2F4A44] flex items-center justify-center text-[#D4A24C]">
              <SewingIcons name="needle" size-class="w-5 h-5" />
            </span>
            <span class="font-heading text-xl font-bold text-[#FAF6EE]">SiJaol</span>
          </div>
          <p class="text-sm text-[#FAF6EE]/80 leading-relaxed">
            Sistem Jahit Online yang menghubungkan Anda dengan penjahit mitra terverifikasi di berbagai kota di Indonesia.
          </p>
        </div>

        <!-- Kontak & Jam Layanan -->
        <div class="space-y-2.5 text-sm">
          <h3 class="font-heading text-base font-bold text-[#D4A24C]">Kontak &amp; Jam Layanan</h3>
          <p class="text-[#FAF6EE]/85">WhatsApp: +62 812-3456-7890</p>
          <p class="text-[#FAF6EE]/85">Email: halo@sijaol.id</p>
          <p class="text-[#FAF6EE]/75">Senin–Sabtu: 08.30 – 19.00 WIB</p>
          <p class="text-[#FAF6EE]/75">Minggu &amp; Libur: Tutup</p>
        </div>

        <!-- Tautan Cepat -->
        <div class="space-y-2.5 text-sm">
          <h3 class="font-heading text-base font-bold text-[#D4A24C]">Navigasi</h3>
          <ul class="space-y-1.5">
            <li><a href="#layanan" class="text-[#FAF6EE]/85 hover:text-[#D4A24C] transition-colors">Keunggulan Layanan</a></li>
            <li><a href="#cara-kerja" class="text-[#FAF6EE]/85 hover:text-[#D4A24C] transition-colors">Cara Kerja &amp; Lacak</a></li>
            <li><a href="#katalog" class="text-[#FAF6EE]/85 hover:text-[#D4A24C] transition-colors">Katalog Pakaian</a></li>
            <li>
              <button
                type="button"
                @click="emit('open-partner')"
                class="text-[#FAF6EE]/85 hover:text-[#D4A24C] transition-colors cursor-pointer"
              >
                Gabung Penjahit Mitra
              </button>
            </li>
          </ul>
        </div>

        <!-- Sosial Media & Kebijakan -->
        <div class="space-y-3 text-sm">
          <h3 class="font-heading text-base font-bold text-[#D4A24C]">Ikuti SiJaol</h3>
          <div class="flex items-center gap-3">
            <a
              v-for="sos in socialLinks"
              :key="sos.name"
              :href="sos.href"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="sos.name"
              class="w-10 h-10 rounded-md border border-[#FAF6EE]/20 bg-[#2F4A44] flex items-center justify-center text-[#FAF6EE] hover:border-[#D4A24C] hover:text-[#D4A24C] transition-colors"
            >
              <SewingIcons :name="sos.icon" size-class="w-5 h-5" />
            </a>
          </div>
          <div class="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#FAF6EE]/75">
            <button
              type="button"
              @click="policyModal = 'privasi'"
              class="hover:text-[#D4A24C] underline underline-offset-4 cursor-pointer"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              @click="policyModal = 'syarat'"
              class="hover:text-[#D4A24C] underline underline-offset-4 cursor-pointer"
            >
              Syarat Layanan
            </button>
          </div>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-dashed border-[#FAF6EE]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF6EE]/70">
        <p>© 2026 SiJaol — Sistem Jahit Online. Seluruh hak cipta dilindungi.</p>
        <p>Dibangun untuk kenyamanan jahit custom di Indonesia.</p>
      </div>
    </div>
  </footer>

  <!-- Section 12: Floating Action Button (WhatsApp / Kontak Cepat) -->
  <a
    href="https://wa.me/6281234567890?text=Halo%20SiJaol,%20saya%20ingin%20konsultasi%20jahit%20custom."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Konsultasi cepat via WhatsApp SiJaol"
    class="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#2F4A44] hover:bg-[#233833] text-[#FAF6EE] border-2 border-[#D4A24C] shadow-md transition-colors"
  >
    <SewingIcons name="whatsapp" size-class="w-5 h-5 text-[#D4A24C]" />
    <span class="hidden sm:inline text-sm font-semibold">Tanya Penjahit</span>
  </a>

  <!-- Modal Ringkas Kebijakan Privasi & Syarat Layanan -->
  <div
    v-if="policyModal"
    role="dialog"
    aria-modal="true"
    :aria-label="policyModal === 'privasi' ? 'Kebijakan Privasi SiJaol' : 'Syarat Layanan SiJaol'"
    class="fixed inset-0 z-50 bg-[#232321]/70 flex items-center justify-center p-4"
    @click.self="policyModal = null"
  >
    <div class="bg-[#FAF6EE] text-[#232321] rounded-lg max-w-lg w-full p-6 border-2 border-dashed border-[#D4A24C] space-y-4">
      <div class="flex items-center justify-between border-b border-dashed border-[#DFD7C6] pb-3">
        <h3 class="font-heading text-xl font-bold">
          {{ policyModal === 'privasi' ? 'Kebijakan Privasi SiJaol' : 'Syarat Layanan SiJaol' }}
        </h3>
        <button
          type="button"
          aria-label="Tutup jendela kebijakan"
          @click="policyModal = null"
          class="w-8 h-8 rounded border border-[#DFD7C6] flex items-center justify-center hover:border-[#B5473A] cursor-pointer"
        >
          ✕
        </button>
      </div>
      <div class="text-sm text-[#232321]/85 leading-relaxed space-y-2.5">
        <template v-if="policyModal === 'privasi'">
          <p>
            Data ukuran tubuh, alamat pengiriman, dan kontak Anda hanya digunakan untuk keperluan pembuatan pola, penjahitan oleh mitra terpilih, serta pengiriman pesanan.
          </p>
          <p>
            SiJaol tidak membagikan atau menjual data pribadi pelanggan kepada pihak ketiga di luar mitra logistik dan penjahit yang menangani pesanan Anda.
          </p>
        </template>
        <template v-else>
          <p>
            Setiap pesanan yang telah masuk tahap pemotongan pola tidak dapat dibatalkan sepihak, namun dilindungi oleh Garansi Revisi Gratis selama 7 hari setelah paket diterima.
          </p>
          <p>
            Estimasi waktu pengerjaan dihitung dalam hari kerja sejak ukuran tubuh dan bahan kain terkonfirmasi lengkap.
          </p>
        </template>
      </div>
      <div class="pt-2 flex justify-end">
        <button
          type="button"
          @click="policyModal = null"
          class="px-5 py-2 rounded-md bg-[#2F4A44] text-[#FAF6EE] text-sm font-semibold cursor-pointer"
        >
          Saya Mengerti
        </button>
      </div>
    </div>
  </div>
</template>
