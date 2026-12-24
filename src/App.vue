<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { ArrowRight, Check, ChevronDown, ChevronRight, Clock3, Instagram, Menu, MessageCircle, Minus, Plus, X } from 'lucide-vue-next'

const isMenuOpen = ref(false)
const isDrawerOpen = ref(false)
const activeFaqIndex = ref(null)
const activeService = ref('Jahit Baru')
const selectedClothing = ref('Kemeja')
const selectedFabric = ref('Saya kirim kain sendiri')
const selectedMeasure = ref('Panduan ukur mandiri')
const orderForm = ref({ name: '', phone: '', notes: '' })

const serviceOptions = ['Jahit Baru', 'Permak / Alterasi', 'Seragam / Bridesmaid']
const clothingOptions = ['Kemeja', 'Celana Bahan', 'Gamis / Dress', 'Kebaya', 'Jas / Blazer']
const fabricOptions = ['Saya kirim kain sendiri', 'Pilih kain dari katalog Nala Atelier']
const measureOptions = ['Kirim baju contoh terpas', 'Panduan ukur mandiri', 'Kurir/Penjahit datang ke rumah']

const faqs = [
  ['Bagaimana cara memastikan ukuran saya pas tanpa ketemu langsung?', 'Paling mudah, kirim satu baju favorit yang paling pas di badan. Tim kami akan mengukur detailnya dan mengonfirmasi ulang sebelum pola dibuat. Kamu juga bisa memilih panduan ukur mandiri atau jadwal pengukuran ke rumah.'],
  ['Apakah saya boleh mengirim kain yang sudah saya beli sendiri?', 'Tentu. Kirim kainmu ke studio kami dan kami akan memeriksa kecukupan kain, karakter bahan, serta menyarankan furing bila diperlukan sebelum pengerjaan dimulai.'],
  ['Berapa lama proses jahit untuk kebaya atau seragam bridesmaid?', 'Untuk kebaya dan seragam, estimasi pengerjaan 10–14 hari kerja setelah ukuran dan detail model disepakati. Untuk pesanan grup, kami akan membuat timeline khusus.'],
  ['Bagaimana prosedur jika baju yang datang kekecilan atau kebesaran?', 'Hubungi kami dalam 7 hari setelah pesanan diterima. Kirim foto bagian yang kurang pas dan kami atur proses revisi gratis—bisa lewat kurir atau datang ke studio.'],
  ['Apakah bisa request model dari foto referensi sendiri?', 'Bisa. Kirim foto referensi dari Pinterest, Instagram, atau galeri kamu. Kami akan membantu menerjemahkan detailnya menjadi model yang realistis untuk bahan dan kebutuhanmu.'],
]

const priceTable = {
  'Jahit Baru': {
    'Kemeja': [185000, 240000, '5–7 Hari Kerja'],
    'Celana Bahan': [225000, 310000, '6–8 Hari Kerja'],
    'Gamis / Dress': [325000, 475000, '8–10 Hari Kerja'],
    'Kebaya': [450000, 750000, '10–14 Hari Kerja'],
    'Jas / Blazer': [650000, 950000, '12–16 Hari Kerja'],
  },
  'Permak / Alterasi': {
    'Kemeja': [65000, 120000, '2–4 Hari Kerja'],
    'Celana Bahan': [75000, 150000, '2–4 Hari Kerja'],
    'Gamis / Dress': [100000, 225000, '3–5 Hari Kerja'],
    'Kebaya': [125000, 275000, '4–6 Hari Kerja'],
    'Jas / Blazer': [150000, 300000, '4–7 Hari Kerja'],
  },
  'Seragam / Bridesmaid': {
    'Kemeja': [175000, 220000, '7–10 Hari Kerja'],
    'Celana Bahan': [200000, 275000, '7–10 Hari Kerja'],
    'Gamis / Dress': [300000, 450000, '10–14 Hari Kerja'],
    'Kebaya': [400000, 650000, '10–14 Hari Kerja'],
    'Jas / Blazer': [575000, 850000, '12–16 Hari Kerja'],
  },
}

const estimate = computed(() => priceTable[activeService.value][selectedClothing.value])
const formattedEstimate = computed(() => `Rp ${estimate.value[0].toLocaleString('id-ID')} – Rp ${estimate.value[1].toLocaleString('id-ID')}`)
const whatsappHref = computed(() => {
  const text = `Halo Nala Atelier, saya ${orderForm.value.name || '[Nama]'}. Saya ingin memesan ${activeService.value.toLowerCase()} untuk ${selectedClothing.value}.\n\nKonfigurasi:\n• Sumber kain: ${selectedFabric.value}\n• Metode ukur: ${selectedMeasure.value}\n• Estimasi: ${formattedEstimate.value}\n\nCatatan: ${orderForm.value.notes || '-'}\n\nNomor WhatsApp: ${orderForm.value.phone || '-'}`
  return `https://wa.me/6281288882040?text=${encodeURIComponent(text)}`
})

function openOrder() {
  isMenuOpen.value = false
  isDrawerOpen.value = true
  nextTick(() => document.body.classList.add('drawer-lock'))
}
function closeOrder() {
  isDrawerOpen.value = false
  document.body.classList.remove('drawer-lock')
}
function scrollTo(id) {
  isMenuOpen.value = false
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}
function toggleFaq(index) {
  activeFaqIndex.value = activeFaqIndex.value === index ? null : index
}
function formatEstimate(value) {
  return `Rp ${value.toLocaleString('id-ID')}`
}

onBeforeUnmount(() => document.body.classList.remove('drawer-lock'))
</script>

<template>
  <div class="site-shell">
    <header class="navbar">
      <a class="wordmark" href="#top" @click.prevent="scrollTo('#top')">Nala <em>Atelier</em></a>
      <nav class="desktop-nav" aria-label="Navigasi utama">
        <a href="#layanan">Layanan</a><a href="#cara-kerja">Cara Kerja</a><a href="#estimasi">Estimasi Harga</a><a href="#faq">FAQ</a>
      </nav>
      <div class="nav-actions">
        <a class="status-link" href="https://wa.me/6281288882040" target="_blank" rel="noreferrer">Cek Status Jahitan</a>
        <button class="button button-dark nav-cta" @click="openOrder">Pesan Jahitan <ArrowRight :size="15" /></button>
        <button class="mobile-menu-button" aria-label="Buka menu" @click="isMenuOpen = !isMenuOpen"><X v-if="isMenuOpen" :size="21" /><Menu v-else :size="21" /></button>
      </div>
      <Transition name="mobile-menu">
        <nav v-if="isMenuOpen" class="mobile-nav">
          <a href="#layanan" @click="scrollTo('#layanan')">Layanan</a><a href="#cara-kerja" @click="scrollTo('#cara-kerja')">Cara Kerja</a><a href="#estimasi" @click="scrollTo('#estimasi')">Estimasi Harga</a><a href="#faq" @click="scrollTo('#faq')">FAQ</a>
          <button class="button button-dark" @click="openOrder">Pesan Jahitan <ArrowRight :size="15" /></button>
        </nav>
      </Transition>
    </header>

    <main id="top">
      <section class="hero section-pad">
        <div class="hero-copy reveal">
          <p class="eyebrow">Jahit custom & permak presisi <span>—</span> Jabodetabek</p>
          <h1>Baju pas badan,<br /><i>tanpa</i> repot bolak-balik<br />ke penjahit.</h1>
          <p class="hero-description">Jahit custom dengan layanan jemput-antar, panduan ukur yang mudah, dan pantauan progres yang transparan—dari pola sampai baju siap dipakai.</p>
          <div class="hero-actions"><button class="button button-dark" @click="openOrder">Mulai Pesan Jahitan <ArrowRight :size="16" /></button><button class="text-button" @click="scrollTo('#estimasi')">Hitung Estimasi Biaya <ChevronRight :size="16" /></button></div>
          <div class="trust-strip"><span>Garansi Revisi Ukuran</span><span>Kain Sendiri atau Katalog</span><span>Tracking Progres</span></div>
        </div>
        <div class="hero-visual reveal reveal-delay-1">
          <div class="hero-image"><img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85" alt="Kemeja linen putih yang dibuat dengan potongan presisi" /></div>
          <div class="image-caption"><span>KEMEJA LINEN CUSTOM</span><strong>PENGERJAAN 5 HARI</strong></div>
          <div class="hero-stamp"><span>01</span><span>BUAT</span><span>SESUAI</span></div>
        </div>
      </section>

      <section id="estimasi" class="estimator-wrap section-pad">
        <div class="section-heading"><div><p class="eyebrow">Mulai dari kebutuhanmu</p><h2>Simulasi & Estimasi Jahit</h2></div><p class="section-note">Atur pilihan di bawah untuk mendapatkan<br class="desktop-only" /> kisaran harga dan waktu pengerjaan.</p></div>
        <div class="estimator-card">
          <div class="estimator-controls">
            <div class="control-block"><div class="control-label"><span class="step-number">01</span><span>Jenis layanan</span></div><div class="service-tabs"><button v-for="option in serviceOptions" :key="option" :class="{ active: activeService === option }" @click="activeService = option">{{ option }}</button></div></div>
            <div class="control-block"><div class="control-label"><span class="step-number">02</span><span>Jenis pakaian</span></div><div class="clothing-grid"><button v-for="option in clothingOptions" :key="option" :class="{ active: selectedClothing === option }" @click="selectedClothing = option"><span>{{ option }}</span><Check v-if="selectedClothing === option" :size="14" /></button></div></div>
            <div class="control-block"><div class="control-label"><span class="step-number">03</span><span>Sumber kain</span></div><div class="radio-list"><label v-for="option in fabricOptions" :key="option" :class="{ active: selectedFabric === option }"><input v-model="selectedFabric" type="radio" name="fabric" :value="option" /><span class="radio-dot"></span>{{ option }}</label></div></div>
            <div class="control-block"><div class="control-label"><span class="step-number">04</span><span>Metode ukur</span></div><div class="select-wrap"><select v-model="selectedMeasure"><option v-for="option in measureOptions" :key="option">{{ option }}</option></select><ChevronDown :size="16" /></div></div>
          </div>
          <aside class="estimate-output"><p class="eyebrow">Estimasi untukmu</p><div class="estimate-price">{{ formattedEstimate }}</div><div class="estimate-time"><Clock3 :size="16" /><span>Estimasi pengerjaan<br /><strong>{{ estimate[2] }}</strong></span></div><div class="summary-lines"><div><span>Layanan</span><strong>{{ activeService }}</strong></div><div><span>Pakaian</span><strong>{{ selectedClothing }}</strong></div><div><span>Sumber kain</span><strong>{{ selectedFabric.replace('Saya kirim kain sendiri', 'Kain sendiri').replace('Pilih kain dari katalog Nala Atelier', 'Katalog Nala') }}</strong></div><div><span>Metode ukur</span><strong>{{ selectedMeasure.replace('Panduan ukur mandiri', 'Ukur mandiri').replace('Kirim baju contoh terpas', 'Baju contoh').replace('Kurir/Penjahit datang ke rumah', 'Kunjungan rumah') }}</strong></div></div><button class="button button-accent output-cta" @click="openOrder">Lanjut Pesan dengan Konfigurasi Ini <ArrowRight :size="15" /></button><p class="output-footnote">Harga final dikonfirmasi setelah konsultasi model & bahan.</p></aside>
        </div>
      </section>

      <section id="cara-kerja" class="process-section section-pad">
        <div class="section-heading process-heading"><div><p class="eyebrow">Alur sederhana, hasil terukur</p><h2>Jahit tanpa ribet.</h2></div><p class="section-note">Dari ide yang masih tersimpan di galeri<br class="desktop-only" /> sampai jadi baju yang kamu andalkan.</p></div>
        <div class="process-grid"><article v-for="(item, index) in [['Konsultasi Model & Kain','Kirim referensi foto dari Pinterest/Instagram atau pilih katalog dasar kami.'],['Penentuan Ukuran Akurat','Pilih cara paling nyaman: kirim baju favorit, ukur mandiri dipandu, atau jadwalkan pengukuran di lokasi.'],['Proses Jahit & Pantau Status','Jahitan dikerjakan penjahit terkurasi. Dapatkan update tahapan: Pola → Potong → Jahit → Finishing.'],['Pengiriman & Garansi Pas','Baju dikirim rapi siap pakai. Kurang pas di bahu atau pinggang? Klaim revisi gratis dalam 7 hari.'] ]" :key="item[0]" class="process-item"><span class="process-number">0{{ index + 1 }}</span><h3>{{ item[0] }}</h3><p>{{ item[1] }}</p><ArrowRight :size="17" /></article></div>
      </section>

      <section id="layanan" class="services-section section-pad"><div class="section-heading"><div><p class="eyebrow">Atelier menu</p><h2>Layanan yang jelas,<br /><i>harga yang jujur.</i></h2></div><p class="section-note">Semua pesanan sudah termasuk konsultasi model,<br class="desktop-only" /> obras rapi, dan setrika uap sebelum dikirim.</p></div><div class="service-ledger"><article><div class="ledger-top"><span class="ledger-index">01</span><span class="ledger-tag">Untuk baju favoritmu</span></div><h3>Permak Presisi</h3><p>Potong panjang, kecilkan pinggang, ganti resleting tersembunyi.</p><strong>Mulai {{ formatEstimate(65000) }}</strong><ul><li><Check :size="14" /> Konsultasi proporsi</li><li><Check :size="14" /> Jahitan penguat</li><li><Check :size="14" /> Finishing setrika uap</li></ul></article><article class="ledger-featured"><div class="ledger-top"><span class="ledger-index">02</span><span class="ledger-tag">Paling sering dipesan</span></div><h3>Busana Harian & Kantor</h3><p>Kemeja, celana chino/bahan, blouse, dan rok untuk rutinitas yang rapi.</p><strong>Mulai {{ formatEstimate(185000) }}</strong><ul><li><Check :size="14" /> Konsultasi model</li><li><Check :size="14" /> Obras rapi standar butik</li><li><Check :size="14" /> Furing opsional</li></ul></article><article><div class="ledger-top"><span class="ledger-index">03</span><span class="ledger-tag">Untuk momen spesial</span></div><h3>Busana Acara & Spesial</h3><p>Kebaya modern, gamis pesta, bridesmaid, blazer, dan jas.</p><strong>Mulai {{ formatEstimate(325000) }}</strong><ul><li><Check :size="14" /> Konsultasi detail model</li><li><Check :size="14" /> Fitting terjadwal</li><li><Check :size="14" /> Kontrol kualitas berlapis</li></ul></article></div></section>

      <section class="guarantee-section section-pad"><div class="guarantee-image"><img src="https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=1000&q=85" alt="Detail jahitan dan tekstur kain atelier" /><span class="image-index mono">DETAIL / 03</span></div><div class="guarantee-copy"><p class="eyebrow">Bukan cuma soal terlihat bagus</p><h2>Kalau hasilnya<br /><i>nggak pas?</i></h2><p class="guarantee-intro">Kami merancang setiap langkah supaya kamu tetap merasa aman, meski prosesnya dilakukan dari jauh.</p><div class="guarantee-list"><div><span class="guarantee-number mono">01</span><div><h3>Garansi Revisi 7 Hari</h3><p>Penyesuaian ukuran gratis jika baju belum pas saat dicoba.</p></div></div><div><span class="guarantee-number mono">02</span><div><h3>Standar Jahitan Butik</h3><p>Kampuh rapi, jahitan lurus rapat, dan kontrol kualitas sebelum dikirim.</p></div></div><div><span class="guarantee-number mono">03</span><div><h3>Transparansi Sisa Kain</h3><p>Sisa potongan kain milikmu akan dikembalikan bersama baju jadi.</p></div></div></div></div></section>

      <section id="faq" class="faq-section section-pad"><div class="faq-heading"><p class="eyebrow">Pertanyaan yang sering muncul</p><h2>Masih penasaran?</h2><p>Kami jawab hal-hal yang biasanya membuat orang ragu memesan jahitan online.</p><button class="text-button" @click="openOrder">Tanya langsung via WhatsApp <ArrowRight :size="16" /></button></div><div class="faq-list"><div v-for="(faq, index) in faqs" :key="faq[0]" class="faq-item" :class="{ open: activeFaqIndex === index }"><button class="faq-question" @click="toggleFaq(index)"><span>{{ faq[0] }}</span><span class="faq-icon"><Plus v-if="activeFaqIndex !== index" :size="16" /><Minus v-else :size="16" /></span></button><div class="faq-answer"><div><p>{{ faq[1] }}</p></div></div></div></div></section>

      <section class="final-cta section-pad"><div><p class="eyebrow">Mulai dari satu baju</p><h2>Punya kain menganggur di lemari<br class="desktop-only" /> atau referensi model impian?</h2><p>Ceritakan ke kami. Konsultasi model dan estimasi awal selalu gratis.</p></div><div class="final-actions"><button class="button button-cream" @click="openOrder">Mulai Konsultasi Gratis <ArrowRight :size="16" /></button><button class="button button-outline-light" @click="scrollTo('#estimasi')">Buka Simulasi Harga <ChevronRight :size="16" /></button></div></section>
    </main>

    <footer class="footer"><div class="footer-brand"><a class="wordmark" href="#top">Nala <em>Atelier</em></a><p>Jahit custom dan permak presisi, dengan pengalaman yang terasa personal dari awal sampai akhir.</p><span class="footer-location">Jakarta Selatan · Melayani Jabodetabek</span></div><div class="footer-column"><p class="footer-label">Jelajahi</p><a href="#layanan">Layanan</a><a href="#cara-kerja">Cara Kerja</a><a href="#estimasi">Estimasi Harga</a><a href="#faq">FAQ</a></div><div class="footer-column"><p class="footer-label">Hubungi</p><a href="https://wa.me/6281288882040" target="_blank" rel="noreferrer"><MessageCircle :size="15" /> WhatsApp</a><a href="#" @click.prevent=""><Instagram :size="15" /> Instagram</a><span class="footer-hours">Senin–Sabtu<br />09.00–18.00 WIB</span></div><div class="footer-bottom"><span>© 2024 Nala Atelier. Dibuat dengan teliti.</span><span>Jahit yang baik dimulai dari mendengar.</span></div></footer>

    <Transition name="fade"><div v-if="isDrawerOpen" class="drawer-backdrop" @click="closeOrder"></div></Transition>
    <Transition name="drawer"><aside v-if="isDrawerOpen" class="order-drawer" role="dialog" aria-modal="true" aria-label="Pesan jahitan"><div class="drawer-header"><div><p class="eyebrow">Langkah terakhir</p><h2>Pesan jahitan</h2></div><button class="close-button" aria-label="Tutup" @click="closeOrder"><X :size="19" /></button></div><div class="drawer-body"><p class="drawer-intro">Isi kontakmu. Kami akan menghubungi untuk mengonfirmasi model, bahan, dan harga final.</p><div class="drawer-config"><div><span>Layanan</span><strong>{{ activeService }} · {{ selectedClothing }}</strong></div><div><span>Estimasi awal</span><strong>{{ formattedEstimate }}</strong></div></div><label class="field-label">Nama lengkap<input v-model="orderForm.name" type="text" placeholder="Nama kamu" /></label><label class="field-label">Nomor WhatsApp<input v-model="orderForm.phone" type="tel" placeholder="08xx xxxx xxxx" /></label><label class="field-label">Catatan model <span>(opsional)</span><textarea v-model="orderForm.notes" rows="4" placeholder="Ceritakan model, warna, atau detail khusus..."></textarea></label><a class="button button-accent drawer-submit" :href="whatsappHref" target="_blank" rel="noreferrer" @click="closeOrder">Kirim ke WhatsApp <ArrowRight :size="16" /></a><p class="drawer-disclaimer">Dengan melanjutkan, kamu akan diarahkan ke WhatsApp Nala Atelier.</p></div></aside></Transition>
  </div>
</template>
