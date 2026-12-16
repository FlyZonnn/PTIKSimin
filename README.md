# SIMIN – Sistem Informasi Manajemen Inventaris

<p align="center">
  <strong>Sistem Informasi Manajemen Inventaris PTIK</strong><br>
  Universitas Negeri Manado
</p>

<p align="center">
  Dikembangkan oleh Komunitas Rekayasa Perangkat Lunak (RPL)
</p>

---

## 📌 Tentang SIMIN

**SIMIN (Sistem Informasi Manajemen Inventaris)** merupakan sistem informasi berbasis web yang dikembangkan untuk membantu pengelolaan inventaris dan administrasi peminjaman barang di lingkungan Program Studi Pendidikan Teknologi Informasi dan Komunikasi (PTIK), Universitas Negeri Manado.

Sistem ini dirancang untuk mempermudah proses pendataan barang, pengajuan peminjaman, pemantauan status transaksi, hingga pencatatan pengembalian barang. SIMIN juga menyediakan riwayat aktivitas peminjaman sehingga proses penggunaan inventaris dapat dipantau secara lebih terstruktur dan transparan.

SIMIN dikembangkan oleh **Komunitas Rekayasa Perangkat Lunak (RPL) PTIK UNIMA** sebagai upaya mendukung digitalisasi pengelolaan inventaris di lingkungan jurusan.

## 🎯 Latar Belakang

Pengelolaan peminjaman inventaris yang masih dilakukan secara manual memiliki beberapa kendala, terutama dalam hal pencatatan dan penelusuran riwayat penggunaan barang.

Salah satu permasalahan yang melatarbelakangi pengembangan sistem ini adalah adanya barang inventaris yang hilang atau mengalami kerusakan, sementara informasi mengenai pihak yang terakhir meminjam atau menggunakan barang tersebut terkadang sulit diketahui. Selain itu, pencatatan manual juga menyulitkan proses pemeriksaan dan validasi data peminjaman.

Berdasarkan permasalahan tersebut, SIMIN dikembangkan sebagai solusi digital untuk membantu menciptakan sistem pengelolaan inventaris yang lebih tertata, transparan, dan mudah dipantau.

## 🎯 Tujuan Pengembangan

1. Mempermudah pengelolaan dan pendataan inventaris barang PTIK.
2. Mendigitalisasi proses administrasi peminjaman dan pengembalian barang.
3. Meningkatkan transparansi informasi terkait aktivitas peminjaman.
4. Mempermudah pemantauan status dan riwayat transaksi.
5. Membantu Admin dalam melakukan pengawasan terhadap penggunaan inventaris.
6. Meminimalkan risiko kehilangan barang melalui pencatatan aktivitas peminjaman yang lebih terstruktur.

## ✨ Fitur Sistem

SIMIN memiliki dua jenis akses pengguna, yaitu Admin dan Peminjam.

### 1. Fitur Admin

| Fitur | Deskripsi |
|---|---|
| Dashboard Admin | Menampilkan ringkasan informasi inventaris dan aktivitas peminjaman. |
| Manajemen Inventaris | Mengelola informasi, kategori, lokasi, kondisi, dan status barang. |
| Manajemen Peminjaman | Memantau dan memproses pengajuan peminjaman barang. |
| Verifikasi Pengembalian | Memeriksa pengajuan pengembalian serta kondisi barang. |
| Riwayat Transaksi | Menampilkan catatan aktivitas peminjaman dan pengembalian. |
| Manajemen Pengguna | Menampilkan dan mengelola informasi pengguna. |
| Import Data Pengguna | Menyediakan fasilitas pemilihan file Excel untuk kebutuhan import data. |
| Laporan Inventaris | Menampilkan informasi dan ringkasan pengelolaan inventaris. |
| Notifikasi | Menampilkan pemberitahuan terkait aktivitas sistem. |
| Profil Admin | Menampilkan informasi profil pengguna Admin. |

### 2. Fitur Peminjam

| Fitur | Deskripsi |
|---|---|
| Dashboard Peminjam | Menampilkan ringkasan aktivitas dan informasi peminjaman. |
| Katalog Inventaris | Menampilkan daftar barang beserta informasi dan status ketersediaannya. |
| Pencarian Barang | Mempermudah pencarian barang berdasarkan informasi yang tersedia. |
| Filter Barang | Membantu penyaringan katalog inventaris. |
| Pengajuan Peminjaman | Menyediakan formulir pengajuan peminjaman barang. |
| Dokumentasi Peminjaman | Mendukung penambahan foto sebagai dokumentasi pengajuan. |
| Status Peminjaman | Menampilkan perkembangan status transaksi peminjaman. |
| Pengajuan Pengembalian | Menyediakan proses pengajuan pengembalian beserta informasi kondisi barang. |
| Riwayat Proses | Menampilkan tahapan dan waktu aktivitas peminjaman. |
| Notifikasi | Memberikan informasi terkait perkembangan transaksi. |
| Profil Pengguna | Menampilkan informasi profil peminjam. |
| Pusat Bantuan | Menyediakan informasi dan panduan penggunaan sistem. |

## 🔄 Alur Peminjaman Barang

Berikut merupakan gambaran umum proses peminjaman barang melalui SIMIN:

1. Peminjam masuk ke dalam sistem melalui halaman login.
2. Peminjam membuka katalog inventaris untuk melihat barang yang tersedia.
3. Peminjam memilih barang yang ingin dipinjam.
4. Peminjam mengisi formulir pengajuan yang mencakup tanggal peminjaman, tanggal pengembalian, dan tujuan penggunaan.
5. Pengajuan dikirimkan kepada Admin untuk diperiksa.
6. Admin melakukan pemeriksaan dan memberikan persetujuan atau penolakan.
7. Jika disetujui, proses penyerahan barang dilakukan dan status peminjaman diperbarui.
8. Peminjam dapat memantau perkembangan transaksi melalui halaman status dan riwayat proses.
9. Setelah selesai digunakan, peminjam mengajukan pengembalian barang dengan menyertakan informasi kondisi serta dokumentasi.
10. Admin melakukan verifikasi pengembalian dan memperbarui status transaksi.
11. Setelah proses pengembalian selesai, transaksi ditandai selesai.

## 📊 Status Peminjaman dan Inventaris

SIMIN menyediakan beberapa status untuk membantu pengguna memahami kondisi barang dan perkembangan transaksi.

**Status Transaksi:**
- Menunggu Persetujuan
- Menunggu Penyerahan
- Sedang Dipinjam
- Menunggu Verifikasi Pengembalian
- Terlambat
- Selesai
- Ditolak

**Status Inventaris:**
- Tersedia
- Dipinjam
- Terlambat
- Rusak
- Hilang
- Dipesan

## 👥 Hak Akses Pengguna

### Admin

Admin memiliki akses untuk mengelola informasi inventaris, memantau pengajuan peminjaman, melakukan verifikasi pengembalian, mengelola informasi pengguna, serta melihat laporan dan riwayat transaksi.

### Peminjam

Peminjam memiliki akses untuk melihat katalog barang, mengajukan peminjaman, memantau status transaksi, mengajukan pengembalian, serta melihat riwayat aktivitas peminjaman.

## 🛠️ Teknologi yang Digunakan

SIMIN dikembangkan menggunakan teknologi berikut:

| Teknologi | Kegunaan |
|---|---|
| React 19 | Membangun antarmuka aplikasi berbasis komponen. |
| TypeScript | Menambahkan sistem tipe pada pengembangan aplikasi. |
| Vite | Menjalankan server pengembangan dan proses build aplikasi. |
| Tailwind CSS 4 | Mendukung pengaturan tampilan antarmuka. |
| CSS | Mengatur desain, tema, tata letak, dan responsivitas. |
| React Context API | Mengelola dan membagikan state antar komponen. |

## 📁 Struktur Proyek

Berikut merupakan struktur utama direktori project SIMIN:

```text
PTIKSimin/
│
├── public/
│   ├── images/
│   │   ├── ptik-login-hero.webp
│   │   └── ptik-logo.webp
│   └── favicon.svg
│
├── src/
│   ├── App.tsx
│   ├── AppNavigation.tsx
│   ├── DemoContext.tsx
│   ├── Portal.tsx
│   ├── LoginPage.tsx
│   ├── InventoryManager.tsx
│   ├── LoanApplication.tsx
│   ├── ProcessHistory.tsx
│   ├── NotificationCenter.tsx
│   ├── ImportPage.tsx
│   ├── FeatureSearch.tsx
│   ├── HelpCenter.tsx
│   ├── AccountProfile.tsx
│   ├── AdminProfile.tsx
│   ├── Pagination.tsx
│   ├── PrototypeUI.tsx
│   ├── loanTimeline.ts
│   ├── importTemplate.ts
│   ├── main.tsx
│   ├── index.css
│   ├── prototype.css
│   ├── portal.css
│   ├── responsive.css
│   └── ...
│
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Penjelasan Direktori Penting

- **public/** – Menyimpan aset statis seperti logo, gambar, dan favicon.
- **src/** – Menyimpan seluruh source code utama aplikasi.
- **App.tsx** – Mengatur bagian utama aplikasi Admin dan komponen pendukungnya.
- **Portal.tsx** – Mengatur halaman dan alur penggunaan portal Peminjam.
- **DemoContext.tsx** – Mengelola data demonstrasi dan state bersama aplikasi.
- **InventoryManager.tsx** – Komponen pengelolaan inventaris barang.
- **LoanApplication.tsx** – Komponen formulir pengajuan peminjaman.
- **ProcessHistory.tsx** – Menampilkan riwayat proses transaksi.
- **NotificationCenter.tsx** – Mengelola tampilan notifikasi.
- **ImportPage.tsx** – Menyediakan halaman import data pengguna.
- **main.tsx** – Titik masuk utama aplikasi React.

## ⚙️ Persyaratan Sistem

Untuk menjalankan SIMIN pada perangkat lokal, diperlukan:

- Node.js versi yang kompatibel dengan Vite 8.
- npm atau pnpm sebagai package manager.
- Visual Studio Code atau editor kode lainnya.
- Browser modern seperti Google Chrome, Microsoft Edge, atau Mozilla Firefox.

## 🚀 Instalasi dan Menjalankan Proyek

Ikuti langkah berikut untuk menjalankan SIMIN pada perangkat lokal.

### 1. Clone Repository

```bash
git clone https://github.com/FlyZonnn/PTIKSimin.git
```

### 2. Masuk ke Direktori Proyek

```bash
cd PTIKSimin
```

### 3. Instal Dependensi

Menggunakan npm:

```bash
npm install
```

Atau menggunakan pnpm:

```bash
pnpm install
```

### 4. Jalankan Aplikasi

Menggunakan npm:

```bash
npm run dev
```

Atau menggunakan pnpm:

```bash
pnpm dev
```

### 5. Buka Aplikasi

Setelah server pengembangan berjalan, buka alamat lokal yang ditampilkan pada terminal melalui browser.

Umumnya Vite menggunakan alamat:

```text
http://localhost:5173
```

### 6. Build Aplikasi

Untuk membuat hasil build:

```bash
npm run build
```

Untuk menjalankan pratinjau hasil build:

```bash
npm run preview
```

## 🔐 Akun Demonstrasi

SIMIN menyediakan akun demonstrasi untuk mencoba akses Admin dan Peminjam.

| Jenis Pengguna | Email | Password |
|---|---|---|
| Admin | admin@unima.ac.id | ptik123 |
| Peminjam | nadia.putri@unima.ac.id | ptik123 |

**Catatan:** Akun tersebut digunakan khusus untuk keperluan demonstrasi prototipe. Sistem login pada versi ini menggunakan pemeriksaan kredensial di sisi frontend dan belum terhubung dengan layanan autentikasi server.

## 📌 Informasi Pengembangan

SIMIN merupakan prototipe aplikasi web interaktif yang dikembangkan untuk mendemonstrasikan alur pengelolaan inventaris, peminjaman, dan pengembalian barang.

Pengelolaan data pada versi ini menggunakan state aplikasi React dan data demonstrasi. Oleh karena itu, perubahan data selama penggunaan tidak dijamin tersimpan secara permanen setelah halaman dimuat ulang.

Beberapa proses seperti autentikasi, import data, dan pengelolaan transaksi masih berjalan dalam lingkup simulasi frontend. Repository ini belum menggunakan backend API maupun database server.

Dokumentasi ini menjelaskan implementasi prototipe yang tersedia pada repository SIMIN.

## 👨‍💻 Pengembang

**Komunitas Rekayasa Perangkat Lunak (RPL)**

Program Studi Pendidikan Teknologi Informasi dan Komunikasi (PTIK)  
Universitas Negeri Manado (UNIMA)

Repository GitHub:  
https://github.com/FlyZonnn/PTIKSimin

---

<p align="center">
  <strong>SIMIN – Sistem Informasi Manajemen Inventaris</strong><br>
  Komunitas RPL PTIK UNIMA
</p>
