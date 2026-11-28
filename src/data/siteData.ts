export const CONTACT_INFO = {
  whatsappNumber: '6282240165120',
  whatsappDisplay: '0822-4016-5120',
  email: 'afterhours.studiobdg@gmail.com',
  instagramUrl: 'https://instagram.com',
  getWhatsappUrl: (message?: string) => {
    const text =
      message ??
      'Halo tim Afterhours, saya ingin konsultasi tentang pembuatan website atau aplikasi.';
    return `https://wa.me/6282240165120?text=${encodeURIComponent(text)}`;
  },
};

export const TEAM_INITIALS = ['SY', 'IC', 'AK', 'RE'];

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  details: string[];
  icon: 'palette' | 'globe' | 'smartphone' | 'sparkles' | 'rocket';
  tag: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  client: string;
  name: string;
  category: string;
  year: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  image: string;
  gallery?: { label: string; src: string }[];
  logo?: string;
}

export interface PricelistTier {
  name: string;
  subtitle: string;
  price: string;
  popular?: boolean;
  features: string[];
}

export interface PricelistCategory {
  id: string;
  label: string;
  description: string;
  note?: string;
  tiers: PricelistTier[];
}

export const HERO_STATS = [
  { value: '20+', label: 'Proyek & Modul Dirilis' },
  { value: '99.9%', label: 'Target Uptime Sistem' },
  { value: '2x', label: 'Lebih Cepat Go-Live' },
  { value: '24/7', label: 'Dukungan Teknis Tim' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-app',
    title: 'Website & Aplikasi Web',
    shortDesc:
      'Company profile, sistem booking, aplikasi kasir (POS), hingga dashboard operasional kustom yang cepat dan responsif.',
    details: [
      'Arsitektur web modern yang ringan & cepat',
      'SEO-friendly dan nyaman di desktop maupun ponsel',
      'Integrasi database, API, dan payment gateway',
    ],
    icon: 'globe',
    tag: 'Paling Diminati',
  },
  {
    id: 'ui-ux',
    title: 'Desain UI/UX & Prototipe',
    shortDesc:
      'Rancangan antarmuka intuitif, design system konsisten, serta prototipe interaktif sebelum tahap pengkodean.',
    details: [
      'Riset alur pengguna (user flow) yang terukur',
      'Design system siap pakai untuk tim pengembang',
      'Visual bersih, modern, dan ramah di semua layar',
    ],
    icon: 'palette',
    tag: 'Design First',
  },
  {
    id: 'mobile-app',
    title: 'Aplikasi Mobile & PWA',
    shortDesc:
      'Pengalaman mobile yang ringan dan mulus untuk pelanggan maupun tim lapangan Anda di iOS dan Android.',
    details: [
      'Progressive Web App (PWA) & aplikasi hybrid',
      'Fitur QR scan, notifikasi, dan mode responsif',
      'Sinkronisasi data real-time lintas perangkat',
    ],
    icon: 'smartphone',
    tag: 'Mobile Ready',
  },
  {
    id: 'ai-automation',
    title: 'Otomasi AI & Workflow',
    shortDesc:
      'Penerapan otomasi alur kerja, analitik AI, dan asisten virtual untuk memangkas pekerjaan repetitif.',
    details: [
      'Integrasi AI untuk insight penjualan & laporan otomatis',
      'Sinkronisasi spreadsheet, database, dan notifikasi',
      'Efisiensi operasional tim hingga puluhan jam/minggu',
    ],
    icon: 'sparkles',
    tag: 'AI Powered',
  },
  {
    id: 'turnkey',
    title: 'Website Siap Pakai',
    shortDesc:
      'Solusi cepat bagi bisnis yang ingin segera tampil profesional online lengkap dengan domain, hosting, dan maintenance.',
    details: [
      'Peluncuran cepat dengan penyesuaian identitas brand',
      'Setup domain, SSL, cloud hosting, dan analitik',
      'Panduan pengelolaan konten & perawatan berkala',
    ],
    icon: 'rocket',
    tag: 'Cepat Go-Live',
  },
];

export const WORK_PROCESS = [
  {
    step: '01',
    title: 'Diskusi & Discovery',
    desc: 'Memetakan kebutuhan bisnis, target pengguna, serta ruang lingkup fitur agar solusi tepat sasaran.',
  },
  {
    step: '02',
    title: 'Desain UI/UX & Alur',
    desc: 'Menyusun wireframe, sistem desain, dan prototipe interaktif yang selaras dengan karakter brand Anda.',
  },
  {
    step: '03',
    title: 'Pengembangan & Uji Coba',
    desc: 'Menulis kode bersih, terstruktur, dan melakukan pengujian performa serta keamanan secara menyeluruh.',
  },
  {
    step: '04',
    title: 'Peluncuran & Dukungan',
    desc: 'Deploy ke cloud production, serah terima dokumentasi, serta pendampingan perawatan pasca-rilis.',
  },
];

export const CLIENT_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'glamping',
    slug: 'glamping-booking-platform',
    client: 'Glamping',
    name: 'Website & Booking Engine Glamping',
    category: 'Hospitality & Booking Web App',
    year: '2026',
    tagline:
      'Platform reservasi wisata alam terpadu untuk area camping ground tepi sungai dan private villas.',
    summary:
      'Website interaktif lengkap dengan alur pemesanan unit secara mandiri—mulai dari pencarian tanggal, eksplorasi paket camping & villa, pengisian data tamu, pembayaran, hingga konfirmasi reservasi instan.',
    challenge:
      'Sebelumnya pemesanan unit camping dan villa masih dilakukan manual lewat chat, sehingga calon tamu sulit melihat ketersediaan unit, rincian fasilitas, dan perbandingan paket secara cepat.',
    solution:
      'Afterhours merancang dan membangun website modern dengan Booking Bar interaktif, halaman pencarian unit, katalog paket (Camping Ceria, Camping Keluarga, Camping Mandiri, dan Event Packages), serta alur checkout ringkas di desktop maupun ponsel.',
    highlights: [
      'Booking Bar & pencarian ketersediaan unit berdasarkan tanggal dan jumlah tamu',
      'Katalog lengkap paket Camping Ceria, Camping Keluarga, Camping Mandiri & Event',
      'Alur reservasi end-to-end: Detail Unit → Data Tamu → Pembayaran → Konfirmasi',
      'Tampilan visual menenangkan yang menonjolkan suasana alam sungai & fasilitas modern',
    ],
    metrics: [
      { label: 'Alur Reservasi', value: '4 Langkah' },
      { label: 'Kategori Paket', value: '4+ Tipe' },
      { label: 'Skor Responsif', value: '100% Mobile' },
    ],
    image: '/assets/projects/proyek_glamping.png',
    gallery: [
      { label: 'Camping Ceria', src: '/assets/projects/glamping-ceria.png' },
      { label: 'Camping Mandiri', src: '/assets/projects/glamping-mandiri.png' },
      { label: 'Event Packages', src: '/assets/projects/glamping-event.png' },
    ],
  },
  {
    id: 'mcrew',
    slug: 'm-crew-organization-platform',
    client: 'M-Crew Organization',
    name: 'M-Crew Dashboard & Management System',
    category: 'Organization & Internal Platform',
    year: '2026',
    tagline:
      'Platform manajemen organisasi all-in-one: KPI, absensi QR, keuangan kas, LMS, hingga kontrol akses multi-peran.',
    summary:
      'Aplikasi web operasional terpusat yang menyatukan pencatatan KPI anggota, scan QR kehadiran event, manajemen uang kas & finance, Learning Management System (LMS), mentoring, pengajuan surat, hingga backup spreadsheet otomatis.',
    challenge:
      'Data operasional organisasi tersebar di banyak spreadsheet terpisah—mulai dari rekap KPI bulanan, absensi acara, pembayaran kas, hingga validasi jobdesc antar departemen.',
    solution:
      'Afterhours membangun sistem terintegrasi dengan autentikasi berbasis peran (Direktur, Manager, Secretary, Admin Panel), grafik analitik real-time, pemindai QR langsung dari browser, serta ekspor laporan otomatis ke Excel/CSV.',
    highlights: [
      'Dashboard analitik KPI & pemantauan performa tiap departemen secara real-time',
      'Modul scan QR absensi event langsung dari kamera perangkat',
      'Manajemen keuangan, pembayaran uang kas, pengajuan surat & validasi jobdesc',
      'LMS internal, kalender kegiatan, rekrutmen, serta backup data Excel otomatis',
    ],
    metrics: [
      { label: 'Modul Terintegrasi', value: '15+ Modul' },
      { label: 'Role Akses', value: 'Multi-RBAC' },
      { label: 'Ekspor Laporan', value: 'Otomatis' },
    ],
    image: '/assets/projects/proyek_mcrew.png',
    logo: '/assets/projects/mcrew-logo.svg',
  },
  {
    id: 'nexera',
    slug: 'nexera-pos-system',
    client: 'Nexera POS (Culinary & Retail)',
    name: 'Nexera Point of Sales & AI Analytics',
    category: 'POS & Business Operations App',
    year: '2026',
    tagline:
      'Sistem kasir modern (Point of Sales) lengkap dengan manajemen laci kas, open bill, QRIS, pengeluaran, dan analitik AI.',
    summary:
      'Aplikasi kasir multi-entitas yang mempercepat transaksi harian outlet kuliner & ritel, mencatat arus kas (cash drawer) dan pengeluaran operasional, hingga merangkum performa penjualan dengan bantuan analitik AI.',
    challenge:
      'Pencatatan transaksi harian, pesanan tertunda (open bill), selisih laci kas antar shift, dan rekap pengeluaran sering kali tidak sinkron saat masih dilakukan secara manual.',
    solution:
      'Afterhours membangun Nexera POS dengan antarmuka kasir yang cepat, fitur pending orders, manajemen produk & kategori, pengaturan struk cetak, pencatatan pengeluaran & cash drawer, hak akses karyawan, serta modul analitik & insight AI.',
    highlights: [
      'Transaksi kasir cepat lengkap dengan pending orders (open bill) & pembayaran QRIS',
      'Manajemen laci kas (cash drawer), pencatatan pengeluaran & kustomisasi struk',
      'Dashboard analitik penjualan, ekspor Excel & asisten insight berbasis AI',
      'Mendukung multi-cabang/entitas serta pengaturan izin akses per peran karyawan',
    ],
    metrics: [
      { label: 'Modul Kasir', value: '10+ Fitur' },
      { label: 'Pembayaran', value: 'Tunai & QRIS' },
      { label: 'Analitik', value: 'AI Insights' },
    ],
    image: '/assets/projects/proyek_POS.png',
    logo: '/assets/projects/nexera-logo.jpeg',
  },
];

export const PRICELIST_CATEGORIES: PricelistCategory[] = [
  {
    id: 'hospitality',
    label: 'Hospitality (Villa / Glamping / Hotel)',
    description:
      'Estimasi paket investasi website & sistem reservasi yang dapat disesuaikan dengan skala properti Anda.',
    note: 'Harga yang tercantum di atas sudah termasuk domain gratis (.com / .co.id) dan cloud hosting untuk tahun pertama.',
    tiers: [
      {
        name: 'Paket Esensial',
        subtitle: 'Cocok untuk Private Villa / Glamping Skala Kecil',
        price: 'Rp 3.000.000',
        features: [
          'Desain responsif & modern (hingga 5 halaman utama)',
          'Galeri Foto & Fasilitas',
          'Tombol "Pesan Sekarang" terhubung ke WhatsApp/Email (Tanpa Booking Engine otomatis)',
          'Integrasi Google Maps & Media Sosial',
        ],
      },
      {
        name: 'Paket Profesional',
        subtitle: 'Cocok untuk Boutique Hotel / Resort / Glamping Menengah',
        price: 'Rp 5.000.000',
        popular: true,
        features: [
          'Semua fitur Paket Esensial + Halaman tak terbatas',
          'Direct Booking Engine (Sistem ketersediaan & reservasi kamar real-time)',
          'Integrasi Payment Gateway lokal/internasional',
          'Sistem Manajemen Promo/Diskon (Kode Voucher)',
          'Basic SEO Setup',
          'Basic Content Management System (CMS)',
        ],
      },
      {
        name: 'Paket Enterprise',
        subtitle: 'Cocok untuk Jaringan Hotel / Resort Mewah',
        price: 'Rp 20.000.000',
        features: [
          'Semua fitur Paket Profesional',
          'Desain UI/UX Custom Eksklusif (Non-Template)',
          'Integrasi dengan Channel Manager (Sinkronisasi OTA seperti Agoda/Traveloka agar tidak overbooking)',
          'Multi-Language (Bilingual/Trilingual)',
          'Advanced SEO & Analytics Dashboard',
        ],
      },
    ],
  },
  {
    id: 'web-statis',
    label: 'Web Statis, Portofolio & Company Profile',
    description:
      'Solusi cepat dan estetik untuk personal branding, portofolio kreator, UMKM, hingga profil perusahaan modern.',
    note: 'Sudah termasuk domain gratis (.com / .id) tahun pertama, SSL aman, dan optimasi kecepatan akses.',
    tiers: [
      {
        name: 'Paket Personal / Portofolio',
        subtitle: 'Cocok untuk Kreator, Freelancer, atau Link-in-Bio Premium',
        price: 'Rp 1.500.000',
        features: [
          '1–3 halaman modern & responsif (Mobile-First)',
          'Showcase karya / galeri proyek interaktif',
          'Integrasi WhatsApp, Email & Media Sosial',
          'Gratis setup domain & cloud hosting tahun pertama',
        ],
      },
      {
        name: 'Paket Company Profile',
        subtitle: 'Cocok untuk Bisnis, Agensi, UMKM & Startup',
        price: 'Rp 3.500.000',
        popular: true,
        features: [
          'Hingga 6 halaman lengkap (Beranda, Layanan, Portofolio, Pricelist, FAQ, Kontak)',
          'Desain eksklusif selaras identitas brand',
          'Animasi transisi halus & optimasi SEO dasar',
          'Formulir kontak / redirect WhatsApp otomatis',
          'Revisi desain terstruktur & garansi bug-fix',
        ],
      },
      {
        name: 'Paket Custom Brand + CMS',
        subtitle: 'Cocok untuk Perusahaan Berkembang & Katalog Produk',
        price: 'Rp 7.500.000',
        features: [
          'Semua fitur Company Profile + Halaman tak terbatas',
          'Dashboard CMS untuk edit konten, katalog & artikel sendiri',
          'Multi-bahasa (ID / EN) & integrasi analitik pengunjung',
          'Desain UI/UX full custom dari nol',
        ],
      },
    ],
  },
  {
    id: 'sistem-pos',
    label: 'Sistem Bisnis, POS & Dashboard',
    description:
      'Aplikasi web operasional yang dirancang khusus untuk mempercepat kasir, laporan keuangan, KPI tim, dan manajemen internal.',
    note: 'Estimasi dapat disesuaikan dengan jumlah modul, integrasi pihak ketiga, serta kebutuhan server khusus.',
    tiers: [
      {
        name: 'POS / Kasir Starter',
        subtitle: 'Cocok untuk Kafe, Resto, Pujasera & Toko Ritel',
        price: 'Rp 4.500.000',
        features: [
          'Antarmuka kasir cepat (Tunai & QRIS)',
          'Manajemen produk, kategori & cetak struk',
          'Laporan penjualan harian & ekspor Excel',
          'Manajemen laci kas (cash drawer) & pengeluaran',
        ],
      },
      {
        name: 'Dashboard Operasional & KPI',
        subtitle: 'Cocok untuk Organisasi, Tim Internal & Multi-Cabang',
        price: 'Rp 9.500.000',
        popular: true,
        features: [
          'Hak akses multi-peran (Admin, Manager, Staff / RBAC)',
          'Dashboard analitik grafik real-time & rekap KPI',
          'Modul absensi QR, keuangan/kas, atau manajemen tugas',
          'Database terpusat & backup data otomatis',
        ],
      },
      {
        name: 'Custom Enterprise App',
        subtitle: 'Cocok untuk Sistem Skala Besar & Otomasi AI',
        price: 'Mulai Rp 18.000.000',
        features: [
          'Arsitektur full custom sesuai SOP perusahaan',
          'Integrasi AI Analytics, WhatsApp Bot & API eksternal',
          'Aplikasi Web + PWA / Mobile friendly',
          'Dokumentasi lengkap, training tim & dukungan prioritas',
        ],
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Bagaimana biaya proyek ditentukan?',
    a: 'Biaya proyek dihitung secara transparan berdasarkan ruang lingkup fitur, kompleksitas desain, integrasi sistem, dan target jadwal. Anda juga bisa melihat acuan awal di halaman Pricelist, lalu kami sesuaikan dengan kebutuhan spesifik bisnis Anda.',
  },
  {
    q: 'Berapa lama pengerjaan proyek?',
    a: 'Website company profile atau landing page siap pakai rata-rata selesai dalam 1–2 minggu. Untuk aplikasi web kustom seperti booking engine, sistem POS, atau dashboard manajemen tim biasanya memakan waktu 3–8 minggu sesuai kompleksitas modul.',
  },
  {
    q: 'Bagaimana proses revisi dan perubahan kebutuhan?',
    a: 'Kami bekerja bertahap dengan checkpoint di setiap fase (wireframe, desain UI, hingga staging). Revisi minor dalam ruang lingkup disepakati sudah termasuk, sedangkan penambahan fitur baru di tengah jalan akan didiskusikan dampaknya ke timeline secara transparan.',
  },
  {
    q: 'Apa saja yang diterima saat serah terima?',
    a: 'Anda menerima seluruh source code penuh, file desain UI/UX, akses akun deployment/server, dokumentasi singkat penggunaan, serta sesi onboarding agar tim Anda siap mengelola sistem secara mandiri.',
  },
  {
    q: 'Apakah ada dukungan setelah proyek selesai?',
    a: 'Ya, setiap proyek mendapatkan masa garansi bug-fix pasca-rilis. Jika butuh pengembangan fitur lanjutan, pemantauan server, atau backup rutin, tersedia juga paket maintenance bulanan yang fleksibel.',
  },
  {
    q: 'Bisakah bekerja sama untuk desain UI/UX saja?',
    a: 'Tentu bisa. Anda dapat menggunakan jasa kami khusus untuk riset alur pengguna, pembuatan design system, desain antarmuka, dan prototipe interaktif yang siap langsung dieksekusi oleh tim developer internal Anda.',
  },
  {
    q: 'Jenis proyek apa yang dapat dibahas?',
    a: 'Mulai dari landing page, company profile, portofolio, sistem reservasi/booking hospitality (seperti Glamping), sistem kasir/POS (seperti Nexera POS), dashboard operasional & KPI organisasi (seperti M-Crew), aplikasi mobile/PWA, hingga otomasi AI.',
  },
];
