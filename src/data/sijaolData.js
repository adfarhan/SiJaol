export const TRUST_STATS = [
  { value: '142', label: 'Penjahit Mitra Terverifikasi', detail: 'Tersebar di 18 kota besar' },
  { value: '4.850+', label: 'Pesanan Selesai Tepat Waktu', detail: 'Kemeja, kebaya, jas & seragam' },
  { value: '4,9 / 5', label: 'Rating Rata-Rata Pelanggan', detail: 'Dari 2.100+ ulasan terverifikasi' },
]

export const ADVANTAGES = [
  {
    id: 'penjahit',
    icon: 'shield-stitch',
    title: 'Pilih Penjahit Terverifikasi',
    description: 'Bandingkan portofolio, spesialisasi jahitan, dan ulasan nyata sebelum menentukan penjahit mitra Anda.',
  },
  {
    id: 'ukuran',
    icon: 'tape',
    title: 'Ukur Tubuh Mandiri yang Presisi',
    description: 'Masukkan ukuran tubuh Anda dengan panduan visual langkah demi langkah agar potongan pas di badan.',
  },
  {
    id: 'tracking',
    icon: 'needle',
    title: 'Pantau Jahitan Secara Real-Time',
    description: 'Ikuti setiap tahap pengerjaan mulai dari pemotongan pola, penjahitan, hingga paket siap dikirim.',
  },
  {
    id: 'harga',
    icon: 'spool',
    title: 'Estimasi Harga Transparan',
    description: 'Lihat rincian ongkos jahit, pilihan kain, dan estimasi waktu selesai sebelum Anda mengonfirmasi pesanan.',
  },
]

export const PROCESS_STEPS = [
  {
    step: 1,
    icon: 'pattern',
    title: 'Pilih Jenis Pakaian & Kirim Ukuran',
    description: 'Tentukan model pakaian yang diinginkan lalu isi ukuran tubuh Anda mengikuti panduan ukur mandiri.',
  },
  {
    step: 2,
    icon: 'scissors',
    title: 'Pilih Penjahit & Jenis Kain',
    description: 'Cocokkan kebutuhan Anda dengan penjahit spesialis, lalu pilih kain dari katalog mitra atau kirim kain sendiri.',
  },
  {
    step: 3,
    icon: 'needle',
    title: 'Proses Jahit Dipantau via Dashboard',
    description: 'Penjahit mulai memotong pola dan menjahit, sementara Anda memantau progresnya kapan saja lewat kode pesanan.',
  },
  {
    step: 4,
    icon: 'spool',
    title: 'Baju Selesai & Dikirim ke Alamat',
    description: 'Setelah lolos pemeriksaan jahitan dan setrika uap, baju dikemas rapi dan dikirim langsung ke rumah Anda.',
  },
]

export const CATALOG_CATEGORIES = ['Semua', 'Formal', 'Kasual', 'Tradisional']

export const CATALOG_ITEMS = [
  {
    id: 'kemeja-custom',
    name: 'Kemeja Custom',
    category: 'Formal',
    priceRange: 'Rp165.000 – Rp285.000',
    basePrice: 185000,
    duration: '5–7 hari kerja',
    fabrics: ['Katun Poplin', 'Linen Rami', 'Batik Tulis/Cap'],
    description: 'Potongan kerah, manset, dan siluet badan disesuaikan agar rapi dipakai bekerja maupun acara resmi.',
  },
  {
    id: 'dress-kasual',
    name: 'Dress & Gaun Kasual',
    category: 'Kasual',
    priceRange: 'Rp220.000 – Rp390.000',
    basePrice: 245000,
    duration: '7–10 hari kerja',
    fabrics: ['Linen Blend', 'Katun Jepang', 'Rayon Twill'],
    description: 'Jahitan lipit, saku tersembunyi, dan panjang rok menyesuaikan proporsi tubuh Anda.',
  },
  {
    id: 'seragam-tim',
    name: 'Seragam Tim & Kantor',
    category: 'Formal',
    priceRange: 'Rp145.000 – Rp240.000 / pcs',
    basePrice: 155000,
    duration: '10–14 hari kerja',
    fabrics: ['American Drill', 'Oxford', 'Katun Batik'],
    description: 'Pemesanan satuan hingga puluhan potong dengan ukuran tiap anggota tim tetap dicatat terpisah.',
  },
  {
    id: 'kebaya-modern',
    name: 'Kebaya Modern & Klasik',
    category: 'Tradisional',
    priceRange: 'Rp350.000 – Rp680.000',
    basePrice: 380000,
    duration: '10–14 hari kerja',
    fabrics: ['Brokat Prancis', 'Tile Akar', 'Sifon Silk + Furing'],
    description: 'Pemasangan furing lembut, payet tangan opsional, dan kupnat presisi untuk siluet yang nyaman.',
  },
  {
    id: 'jas-blazer',
    name: 'Jas & Blazer Bespoke',
    category: 'Formal',
    priceRange: 'Rp590.000 – Rp1.150.000',
    basePrice: 650000,
    duration: '14–18 hari kerja',
    fabrics: ['Semi Wool', 'High Twist', 'Linen Suiting'],
    description: 'Konstruksi bahu tegap, kanvas dada rapi, dan furing penuh untuk acara pernikahan atau eksekutif.',
  },
  {
    id: 'tunik-kurung',
    name: 'Tunik & Baju Kurung',
    category: 'Tradisional',
    priceRange: 'Rp210.000 – Rp360.000',
    basePrice: 230000,
    duration: '6–9 hari kerja',
    fabrics: ['Silk Cotton', 'Tenun Ikat', 'Katun Toyobo'],
    description: 'Potongan sopan dengan detail opnaisel atau list kain yang rapi dan nyaman dipakai seharian.',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'g-kemeja',
    src: '/images/galeri-kemeja.jpg',
    alt: 'Kemeja linen lengan panjang warna hijau petrol dengan jahitan kerah presisi di manekin kayu',
    title: 'Kemeja Linen Lengan Panjang',
    tailor: 'Atelier Mas Hendra',
    city: 'Bandung',
    fabric: 'Linen Rami & Katun',
    duration: '6 hari kerja',
  },
  {
    id: 'g-kebaya',
    src: '/images/galeri-kebaya.jpg',
    alt: 'Kebaya modern brokat krem dengan detail sulaman kuningan halus pada manekin jahit',
    title: 'Kebaya Modern Brokat Krem',
    tailor: 'Rumah Jahit Ibu Ratna',
    city: 'Yogyakarta',
    fabric: 'Brokat Halus & Furing Sutra',
    duration: '12 hari kerja',
  },
  {
    id: 'g-jas',
    src: '/images/galeri-jas.jpg',
    alt: 'Jas bespoke wol gelap dengan jahitan lapel tajam dan pita ukur di sampingnya',
    title: 'Jas Bespoke Lapel Runcing',
    tailor: 'Penjahit Pak Darmaji',
    city: 'Jakarta Selatan',
    fabric: 'Semi Wool Italia',
    duration: '15 hari kerja',
  },
  {
    id: 'g-dress',
    src: '/images/galeri-dress.jpg',
    alt: 'Dress midi model A-line berbahan linen merah bata dengan kelim rapi di studio jahit',
    title: 'Dress Midi A-Line Linen',
    tailor: 'Jahit Nirmala Studio',
    city: 'Surabaya',
    fabric: 'Linen Eropa 100%',
    duration: '8 hari kerja',
  },
  {
    id: 'g-seragam',
    src: '/images/galeri-seragam.jpg',
    alt: 'Lipatan seragam kantor hijau petrol beraksen batik beserta contoh kain dan gunting kuningan',
    title: 'Seragam Kantor Aksen Batik',
    tailor: 'Konveksi Halus Nusantara',
    city: 'Solo',
    fabric: 'Katun Oxford & Batik Cap',
    duration: '11 hari kerja',
  },
  {
    id: 'g-tunik',
    src: '/images/galeri-tunik.jpg',
    alt: 'Setelan baju kurung tunik hijau sage-petrol berbahan katun sutra dengan detail lipit vertikal',
    title: 'Baju Kurung Detail Pintuck',
    tailor: 'Atelier Sekar Sari',
    city: 'Semarang',
    fabric: 'Silk Cotton Blend',
    duration: '7 hari kerja',
  },
]

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Nadia Kusuma',
    city: 'Jakarta Barat',
    garment: 'Kebaya Modern Brokat Krem',
    initials: 'NK',
    rating: 5,
    quote:
      'Awalnya ragu ukur badan sendiri dari rumah, tapi panduan ukur SiJaol jelas sekali. Kebayanya pas di bahu dan pinggang tanpa perlu permak lagi saat tiba.',
  },
  {
    id: 't2',
    name: 'Dimas Prasetyo',
    city: 'Tangerang Selatan',
    garment: 'Jas Bespoke Lapel Runcing',
    initials: 'DP',
    rating: 5,
    quote:
      'Saya suka fitur pantau progresnya. Setiap tahap dari potong pola sampai quality control tercatat jelas, dan hasil jahitan Pak Darmaji sangat rapi.',
  },
  {
    id: 't3',
    name: 'Rina Wulandari',
    city: 'Bandung',
    garment: 'Seragam Kantor Aksen Batik (14 pcs)',
    initials: 'RW',
    rating: 5,
    quote:
      'Untuk seragam tim studio kami, tiap orang bisa kirim ukuran masing-masing dalam satu pesanan. Estimasi harganya transparan dari awal.',
  },
  {
    id: 't4',
    name: 'Farhan Hidayat',
    city: 'Surabaya',
    garment: 'Kemeja Linen Lengan Panjang',
    initials: 'FH',
    rating: 5,
    quote:
      'Saya kirim kain linen milik sendiri dan tinggal tunggu di rumah. Kancing, jahitan samping, dan panjang lengannya pas sesuai catatan.',
  },
]

export const FAQ_ITEMS = [
  {
    id: 'faq-ukuran',
    question: 'Bagaimana jika saya belum pernah mengukur tubuh sendiri? Apakah hasilnya akurat?',
    answer:
      'Di dalam formulir pemesanan tersedia panduan ukur mandiri bergambar untuk lingkar dada, lingkar pinggang, lebar bahu, dan panjang baju. Penjahit mitra juga akan memverifikasi proporsi ukuran Anda sebelum memotong kain—jika ada angka yang terlihat janggal, tim kami akan menghubungi Anda terlebih dahulu.',
  },
  {
    id: 'faq-revisi',
    question: 'Bagaimana jika baju yang datang terasa sedikit kebesaran atau kekecilan?',
    answer:
      'Setiap pesanan di SiJaol dilindungi Garansi Revisi Gratis dalam 7 hari setelah paket diterima. Anda cukup ajukan permohonan revisi lewat kode pesanan, dan biaya penyesuaian jahitan serta ongkos kirim balik ditanggung oleh SiJaol.',
  },
  {
    id: 'faq-bayar',
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer:
      'Anda dapat membayar melalui transfer virtual account bank (BCA, Mandiri, BNI, BRI), QRIS, atau dompet digital (GoPay, OVO, Dana). Dana Anda disimpan aman oleh SiJaol dan baru diteruskan ke penjahit setelah pesanan selesai dan Anda konfirmasi.',
  },
  {
    id: 'faq-kirim',
    question: 'Area pengiriman SiJaol mencakup kota mana saja?',
    answer:
      'SiJaol melayani pengiriman ke seluruh Indonesia menggunakan kurir terpercaya (JNE, SiCepat, J&T, dan Paxel untuk area Jabodetabek/Jawa). Penjahit mitra kami tersebar di 18 kota sehingga Anda bisa memilih lokasi penjahit terdekat.',
  },
  {
    id: 'faq-kain',
    question: 'Bisakah saya mengirim kain milik sendiri ke penjahit?',
    answer:
      'Bisa. Saat mengisi formulir pesanan, pilih opsi "Kirim Kain Sendiri". Setelah pesanan dikonfirmasi, Anda akan menerima alamat studio penjahit mitra beserta kode pesanan untuk ditempelkan pada paket kain Anda.',
  },
]

export const TRACKING_SAMPLES = {
  'SJL-2026-0418': {
    code: 'SJL-2026-0418',
    customer: 'Nadia Kusuma',
    garment: 'Kebaya Modern Brokat Krem',
    tailor: 'Rumah Jahit Ibu Ratna (Yogyakarta)',
    estimatedDone: '29 Desember 2026',
    currentStage: 3,
    stages: [
      { label: 'Pesanan & Ukuran Terverifikasi', time: '22 Des, 10:15', done: true },
      { label: 'Pemotongan Pola Kain', time: '23 Des, 14:30', done: true },
      { label: 'Proses Penjahitan & Payet', time: 'Sedang dikerjakan', active: true },
      { label: 'Pemeriksaan Kualitas & Setrika Uap', time: 'Menunggu', done: false },
      { label: 'Dikirim ke Alamat Anda', time: 'Estimasi 29 Des', done: false },
    ],
  },
  'SJL-2026-0392': {
    code: 'SJL-2026-0392',
    customer: 'Dimas Prasetyo',
    garment: 'Jas Bespoke Lapel Runcing',
    tailor: 'Penjahit Pak Darmaji (Jakarta Selatan)',
    estimatedDone: '26 Desember 2026',
    currentStage: 4,
    stages: [
      { label: 'Pesanan & Ukuran Terverifikasi', time: '14 Des, 09:00', done: true },
      { label: 'Pemotongan Pola Kain', time: '16 Des, 11:20', done: true },
      { label: 'Proses Penjahitan & Kanvas Dada', time: '22 Des, 16:45', done: true },
      { label: 'Pemeriksaan Kualitas & Setrika Uap', time: 'Sedang diperiksa', active: true },
      { label: 'Dikirim ke Alamat Anda', time: 'Estimasi 26 Des', done: false },
    ],
  },
  'SJL-2026-0511': {
    code: 'SJL-2026-0511',
    customer: 'Farhan Hidayat',
    garment: 'Kemeja Linen Lengan Panjang',
    tailor: 'Atelier Mas Hendra (Bandung)',
    estimatedDone: 'Terkirim',
    currentStage: 5,
    stages: [
      { label: 'Pesanan & Ukuran Terverifikasi', time: '15 Des, 13:10', done: true },
      { label: 'Pemotongan Pola Kain', time: '16 Des, 10:00', done: true },
      { label: 'Proses Penjahitan', time: '19 Des, 15:20', done: true },
      { label: 'Pemeriksaan Kualitas & Setrika Uap', time: '20 Des, 11:00', done: true },
      { label: 'Dikirim ke Alamat Anda (Resi: PX-882910)', time: '21 Des, 09:40', done: true },
    ],
  },
}
