# Afterhours — Website Layanan Digital & Blog

Website profil layanan jasa pembuatan website/aplikasi dan blog tim **Afterhours**, dibangun menggunakan **React + TypeScript + Vite + Tailwind CSS + Framer Motion** dengan gaya visual **Clean SaaS Modern (Design 1)**.

## Fitur Utama

- **Landing Page Modern**: Hero dengan ilustrasi 3D kaca berlapis, angka statistik, pendekatan kerja, 5 layanan utama (Website & Aplikasi Web, UI/UX & Prototipe, Aplikasi Mobile & PWA, Otomasi AI, Website Siap Pakai), tech stack, alur kerja, FAQ interaktif, dan CTA banner.
- **Portofolio Klien Interaktif**:
  - **Mannangapa Riverside Camp & Villas (Glamping)** — Website & Booking Engine wisata alam terpadu.
  - **M-Crew Organization Platform** — Dashboard manajemen organisasi all-in-one (KPI, QR absensi, finance, LMS, RBAC).
- **Blog Pribadi / Catatan Tim**: Daftar artikel dengan filter kategori & pencarian (`/blog`) serta halaman detail artikel yang nyaman dibaca (`/blog/:slug`).

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
```

## Koneksi FigCraft MCP

Konfigurasi MCP untuk FigCraft sudah disiapkan di file `.mcp.json`:

```json
{
  "mcpServers": {
    "figcraft": {
      "command": "figcraft-cli",
      "args": ["mcp"]
    }
  }
}
```

### Cara Aktivasi:
1. Pastikan **FigCraft** (`figcraft-cli`) sudah terpasang dan tersedia di `PATH` sistem Anda.
2. Untuk mode **live attach** ke aplikasi desktop FigCraft yang sedang berjalan, ubah `args` menjadi `["mcp", "--attach", "7979"]` (sesuaikan port aktif FigCraft).
3. Muat ulang IDE/MCP client Anda agar server `figcraft` otomatis terhubung.
