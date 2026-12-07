# Personal Portfolio Website — UMAEDI

Website portofolio pribadi profesional untuk membangun personal branding di hadapan HRD perusahaan. Dibangun menggunakan **HTML5 semantik**, **CSS3 modern**, dan **Vanilla JavaScript** tanpa framework eksternal sehingga ringan, cepat, dan mudah dipublikasikan ke GitHub Pages atau Vercel.

## Struktur Folder

```text
portofolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── certificates/
│   │   ├── sertifikat-pkl.pdf             # Sertifikat PKL Pemerintah Desa Nambo Udik
│   │   ├── sertifikat-juz-30.pdf          # Sertifikat Khatam Juz 30 (MTs Nurel Khoir)
│   │   ├── penghargaan-peringkat-1.pdf    # Piagam Peringkat 1 Kelas 12 (SMK Miftahussa'adah)
│   │   └── sertifikat-richs.pdf           # Certificate of Participation Rich's Better Our Communities
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       └── profile.jpg                    # Tambahkan foto profil resmi Anda di sini
└── README.md
```

## Cara Melengkapi Data Sebelum Dipublikasikan

1. **Foto Profil (`assets/images/profile.jpg`)**
   - Simpan foto formal/profesional Anda ke `assets/images/profile.jpg`.
   - Jika belum tersedia, website otomatis menampilkan placeholder monogram yang rapi tanpa ikon gambar rusak, dan menyediakan tombol *Preview Foto Lokal* untuk uji coba di browser.

2. **Dokumen Sertifikat PDF (`assets/certificates/`)**
   - Simpan 4 file sertifikat berformat `.pdf` Anda ke folder `assets/certificates/` dengan nama:
     - `sertifikat-pkl.pdf`
     - `sertifikat-juz-30.pdf`
     - `penghargaan-peringkat-1.pdf`
     - `sertifikat-richs.pdf`
   - Klik **View Certificate** pada kartu untuk membuka PDF viewer di dalam modal, membuka di tab baru, mengunduh PDF, atau menguji file PDF lokal dari perangkat Anda.

3. **Tanggal Kerja Industri (Pabrik Mayora)**
   - Cari bagian `[Tanggal Kerja: Dapat Diedit]` di `index.html` lalu ganti dengan periode kerja Anda yang sebenarnya.

4. **Informasi Kontak & CV**
   - Email (`umaediskyz6@gmail.com`) dan WhatsApp (`083818115136`) sudah terpasang. Perbarui `[@username_instagram]` pada bagian `#contact` di `index.html` jika ingin menambahkan akun Instagram profesional.

## Menjalankan Secara Lokal

- **VS Code Live Server:** Buka folder proyek di VS Code, klik kanan `index.html`, lalu pilih **Open with Live Server**.
- **Browser Langsung:** Buka `index.html` langsung di browser modern (Chrome, Edge, Firefox, atau Safari).

## Deploy Online

- **GitHub Pages:** Push seluruh isi folder ini ke repository GitHub, lalu aktifkan **Settings → Pages → Deploy from branch (`main` / root)**.
- **Vercel:** Hubungkan repository ke Vercel atau drag-and-drop folder proyek sebagai static site tanpa konfigurasi build tambahan.
