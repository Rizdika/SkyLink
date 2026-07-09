# DOKUMENTASI SKYLINK

## 1. Latar Belakang Sistem
SkyLink adalah aplikasi manajemen layanan internet prabayar (hotspot Wi-Fi) dan pemantauan titik akses jaringan yang dikembangkan oleh Kelompok 5. Tujuan utama sistem ini adalah mengotomatisasi proses pembelian paket internet oleh pelanggan hingga pengaktifan hak akses jaringan secara langsung di router mikrotik, sekaligus menyediakan dasbor pemantauan bagi administrator.

Dalam pengembangan aplikasi modern, kami menghindari pendekatan monolitik tradisional (di mana antarmuka dan logika backend dicampur dalam satu server). Sebagai gantinya, SkyLink menerapkan arsitektur terdesentralisasi yang memisahkan **Frontend (Client Layer)** dan **Backend (API Service Layer)**.

Ada tiga alasan teknis utama mengapa pendekatan ini dipilih:
1. **Pemisahan Beban Kerja (Separation of Concerns):** Tim pengembang dapat memodifikasi tampilan antarmuka (React) tanpa berisiko mengganggu logika bisnis atau keamanan transaksi keuangan di backend (Spring Boot).
2. **Keamanan Stateless dengan JWT:** Komunikasi antara browser dan server menggunakan *JSON Web Token* (JWT). Server tidak perlu menyimpan sesi login di memori (*stateless*), sehingga sistem lebih ringan dan tidak mudah mengalami kehabisan memori (*memory leak*) ketika jumlah pengguna meningkat.
3. **Komunikasi Asinkron ke Perangkat Jaringan:** Pemrosesan pembayaran dan pengaktifan internet di router Mikrotik dilakukan secara asinkron menggunakan *Event Listener*. Jika router mengalami keterlambatan respons atau sedang *reboot*, transaksi pembelian di database tetap tercatat dengan aman tanpa membuat browser pelanggan *freeze* atau *timeout*.

---

## 2. Diagram Arsitektur Sistem

```mermaid
graph TD
    subgraph Klien [Lapisan Antarmuka / Frontend]
        A[Portal Web Pelanggan] -->|HTTP REST API / Bearer Token| B(Spring Boot API Gateway)
        C[Dasbor Monitoring Admin] -->|HTTP REST API / Bearer Token| B
    end

    subgraph Server [Lapisan Layanan / Backend Spring Boot]
        B --> D[Modul Autentikasi & Keamanan JWT]
        B --> E[Modul Transaksi & Billing]
        B --> F[Modul Penghubung Jaringan Asinkron]
    end

    subgraph Infrastruktur [Lapisan Data & Perangkat Keras]
        E -->|JDBC / Hibernate ORM| G[(Database PostgreSQL)]
        F -->|REST API / Async Event| H[Mikrotik RouterOS / Radius Node]
    end
```

---

## 3. Rincian Stack Teknologi & Alasan Pemilihan

Poin-poin di tabel ini menjelaskan mengapa teknologi tertentu digunakan dalam proyek SkyLink:

| Komponen | Teknologi yang Digunakan | Versi | Alasan Pemilihan & Fungsinya dalam Proyek |
| :--- | :--- | :--- | :--- |
| **Antarmuka (Frontend)** | React.js dengan Vite | 18.x / 5.x | React memudahkan pembuatan antarmuka interaktif model *Single Page Application* (SPA). Vite dipilih sebagai alat *build* karena proses *server start* dan *hot-reload* jauh lebih cepat dibandingkan Create React App konvensional. |
| **Desain Tampilan (Styling)** | Tailwind CSS & Framer Motion | 3.x / 11.x | Tailwind memungkinkan penataan tata letak (*layout*) yang responsif untuk layar HP maupun laptop secara konsisten. Framer Motion digunakan untuk memberikan transisi halus pada elemen interaktif seperti modal dan jarum spidometer. |
| **Layanan Utama (Backend)** | Java Spring Boot | 3.2.x (JDK 17+) | Spring Boot merupakan standar industri untuk backend yang membutuhkan keandalan tinggi. Kerangka kerja ini menyediakan arsitektur yang rapi (*Controller-Service-Repository*) serta penanganan transaksi database yang kokoh. |
| **Keamanan (Security)** | Spring Security & JJWT | 6.x / 0.12.x | Digunakan untuk mengunci rute API. Hanya pengguna dengan token JWT yang sah yang dapat mengakses data profil, dan hanya akun berstatus `ADMIN` yang dapat membuka menu pemantauan dasbor. |
| **Basis Data (Database)** | PostgreSQL via Docker | 15.x | PostgreSQL adalah database relasional yang sangat stabil dan mendukung integritas data ACID. Dijalankan via Docker agar seluruh anggota kelompok memiliki lingkungan database yang identik tanpa perlu instalasi manual yang rumit di OS masing-masing. |
| **Simulasi Jaringan** | Mikrotik RouterOS CHR | v6.x / v7.x | *Cloud Hosted Router* (CHR) dijalankan di dalam Oracle VirtualBox untuk menyimulasikan router hotspot nyata yang menerima perintah pembukaan akses internet dari sistem Spring Boot via REST API. |

---

## 4. Struktur Direktori Lengkap & Penjelasan Modul

Berikut adalah struktur folder dan berkas utama dalam repositori SkyLink beserta penjelasan fungsinya.

### A. Visualisasi Struktur Pohon Direktori (Directory Tree)

Berikut adalah pemetaan visual struktur pohon lengkap keseluruhan folder dan berkas di dalam repositori SkyLink tanpa ada yang dipotong:

```text
SKYLINK/
├── .gitignore                     # Mencegah file sensitif (.env, node_modules, target) ter-upload
├── README.md                      # Dokumentasi pengantar singkat di halaman utama repositori
├── Markdown/                      # Kumpulan dokumentasi lengkap panduan proyek dan serah terima tim
│   ├── skylink.md                 # Penjelasan arsitektur dan teknologi sistem (file ini)
│   ├── windows.md                 # Panduan instalasi dan pemecahan masalah di OS Windows
│   ├── presentation.md            # Bahan presentasi, diagram rekayasa, dan pembahasan kode
│   ├── testing.md                 # Panduan pengujian sistem dan skenario UAT
│   └── github.md                  # Aturan dan cara aman melakukan push ke GitHub
├── frontend/                      # Aplikasi Web Antarmuka (React.js + Vite + Tailwind CSS)
│   ├── index.html                 # File utama HTML, tempat aplikasi React disuntikkan
│   ├── package.json               # Daftar pustaka (library) JavaScript yang dibutuhkan
│   ├── vite.config.js             # Pengaturan server pengembang Vite
│   ├── tailwind.config.js         # Aturan warna, font, dan animasi Tailwind CSS
│   └── src/                       # Folder kode sumber utama Frontend
│       ├── main.jsx               # Titik awal jalan aplikasi (Entry Point)
│       ├── App.jsx                # Pengatur rute halaman (Router) & pembatas akses login/admin
│       ├── index.css              # Pengaturan gaya CSS global
│       ├── components/            # Komponen tampilan yang dipakai berulang
│       │   ├── CommandPalette.jsx # Fitur pencarian cepat menggunakan tombol Cmd/Ctrl + K
│       │   └── TataLetakWeb.jsx   # Kerangka tata letak navigasi (Menu Kiri / Menu Bawah)
│       ├── context/               # Penyimpan data global aplikasi
│       │   └── AppContext.jsx     # Mengatur status login, keranjang paket, & sinkronisasi tab
│       └── pages/                 # Halaman-halaman utama aplikasi
│           ├── Login.jsx          # Halaman masuk untuk pengguna biasa dan admin
│           ├── Register.jsx       # Halaman pendaftaran akun pelanggan baru
│           ├── Home.jsx           # Halaman utama setelah login (Beranda)
│           ├── Paket.jsx          # Daftar pilihan paket internet Wi-Fi
│           ├── Pembayaran.jsx     # Simulasi pembayaran QRIS & verifikasi transaksi
│           ├── Speedtest.jsx      # Uji kecepatan jaringan dengan animasi spidometer
│           ├── Riwayat.jsx        # Catatan pembelian & fitur cetak struk PDF
│           ├── Profil.jsx         # Pengaturan sandi, FAQ, & form lapor kendala jaringan
│           ├── AdminDashboard.jsx # Dasbor admin untuk memantau sesi aktif & putus koneksi
│           ├── AdminUsers.jsx     # Halaman admin untuk menonaktifkan/mengaktifkan akun
│           └── AdminProfile.jsx   # Pengaturan akun administrator
└── backend/                       # Layanan API Server (Java Spring Boot 3 + PostgreSQL)
    ├── pom.xml                    # Daftar dependensi Maven & konfigurasi kompilasi Java
    ├── docker-compose.yml         # Pengaturan otomatisasi kontainer database PostgreSQL
    └── src/main/                  # Folder struktur utama Spring Boot
        ├── resources/             # File konfigurasi dan data awal
        │   ├── application.yml    # Konfigurasi database, port server, dan koneksi Mikrotik
        │   └── data.sql           # Data awal (seed) seperti akun admin default & paket internet
        └── java/com/skylink/api/  # Folder kode sumber Java
            ├── SkylinkApplication.java # File utama untuk menyalakan Spring Boot
            ├── config/            # Pengaturan infrastruktur Spring
            │   └── SecurityConfig.java # Mengatur CORS, rute keamanan, & hak akses login/admin
            ├── security/          # Pengolahan autentikasi & keamanan
            │   ├── CustomUserDetailsService.java # Mengambil data login dari database
            │   ├── JwtAuthenticationFilter.java  # Memeriksa keabsahan token JWT
            │   └── JwtTokenProvider.java         # Membuat dan memverifikasi token JWT
            ├── exception/         # Penanganan kesalahan (error handling)
            │   ├── GlobalExceptionHandler.java   # Mengubah error sistem menjadi format JSON rapi
            │   └── ResourceNotFoundException.java # Error khusus saat data tidak ditemukan
            ├── common/dto/        # Objek pembungkus data (Data Transfer Object)
            │   └── ApiResponse.java              # Format standar respons API
            └── modules/           # Pembagian modul sesuai fungsi bisnis
                ├── user/          # Mengelola data profil pengguna & manajemen status akun
                ├── packages/      # Mengelola katalog paket internet & harga
                ├── transaction/   # Memproses transaksi pembelian paket dengan standar ACID
                ├── voucher/       # Menghasilkan kode voucher setelah pembayaran selesai
                ├── network/       # Menghubungkan Spring Boot dengan Mikrotik RouterOS
                └── report/        # Mengelola laporan masalah jaringan dari pengguna ke admin
```

### B. Daftar Berkas & Tautan Langsung (Clickable Links)

Seluruh nama berkas di bawah ini merupakan **tautan aktif yang dapat diklik** untuk membuka file tersebut langsung di Visual Studio Code atau GitHub:

- 📁 `SKYLINK/`
  - 📄 [.gitignore](../.gitignore) – Daftar folder dan file sensitif yang tidak ikut di-upload ke GitHub
  - 📄 [README.md](../README.md) – Dokumentasi pengantar singkat di halaman utama repositori
  - 📁 `Markdown/` – Dokumentasi lengkap panduan proyek dan serah terima tim
    - 📄 [skylink.md](./skylink.md) – Penjelasan arsitektur dan teknologi sistem (file ini)
    - 📄 [windows.md](./windows.md) – Panduan instalasi dan pemecahan masalah di OS Windows
    - 📄 [presentation.md](./presentation.md) – Bahan presentasi, diagram rekayasa, dan pembahasan kode
    - 📄 [testing.md](./testing.md) – Panduan pengujian sistem dan skenario UAT
    - 📄 [github.md](./github.md) – Aturan dan cara aman melakukan push ke GitHub
  - 📁 `frontend/` – Aplikasi antarmuka web (React / Vite)
    - 📄 [index.html](../frontend/index.html) – File utama HTML, tempat aplikasi React disuntikkan
    - 📄 [package.json](../frontend/package.json) – Daftar pustaka (library) JavaScript yang dibutuhkan
    - 📄 [vite.config.js](../frontend/vite.config.js) – Pengaturan server pengembang Vite
    - 📄 [tailwind.config.js](../frontend/tailwind.config.js) – Aturan warna, font, dan animasi Tailwind CSS
    - 📁 `src/` – Folder kode sumber utama Frontend
      - 📄 [main.jsx](../frontend/src/main.jsx) – Titik awal jalan aplikasi (Entry Point)
      - 📄 [App.jsx](../frontend/src/App.jsx) – Pengatur rute halaman (Router) & pembatas akses login/admin
      - 📄 [index.css](../frontend/src/index.css) – Pengaturan gaya CSS global
      - 📁 `components/` – Komponen tampilan yang dipakai berulang
        - 📄 [CommandPalette.jsx](../frontend/src/components/CommandPalette.jsx) – Fitur pencarian cepat menggunakan tombol Cmd/Ctrl + K
        - 📄 [TataLetakWeb.jsx](../frontend/src/components/TataLetakWeb.jsx) – Kerangka tata letak navigasi (Menu Kiri / Menu Bawah)
      - 📁 `context/` – Penyimpan data global aplikasi
        - 📄 [AppContext.jsx](../frontend/src/context/AppContext.jsx) – Mengatur status login, keranjang paket, & sinkronisasi antar-tab
      - 📁 `pages/` – Halaman-halaman utama aplikasi
        - 📄 [Login.jsx](../frontend/src/pages/Login.jsx) – Halaman masuk untuk pengguna biasa dan admin
        - 📄 [Register.jsx](../frontend/src/pages/Register.jsx) – Halaman pendaftaran akun pelanggan baru
        - 📄 [Home.jsx](../frontend/src/pages/Home.jsx) – Halaman utama / Beranda setelah login (menampilkan status voucher)
        - 📄 [Paket.jsx](../frontend/src/pages/Paket.jsx) – Daftar pilihan paket internet Wi-Fi
        - 📄 [Pembayaran.jsx](../frontend/src/pages/Pembayaran.jsx) – Simulasi pembayaran QRIS & verifikasi transaksi
        - 📄 [Speedtest.jsx](../frontend/src/pages/Speedtest.jsx) – Uji kecepatan jaringan dengan animasi spidometer
        - 📄 [Riwayat.jsx](../frontend/src/pages/Riwayat.jsx) – Catatan pembelian & fitur cetak struk PDF
        - 📄 [Profil.jsx](../frontend/src/pages/Profil.jsx) – Pengaturan sandi, FAQ, & form lapor kendala jaringan
        - 📄 [AdminDashboard.jsx](../frontend/src/pages/AdminDashboard.jsx) – Dasbor admin untuk memantau sesi aktif & putus koneksi
        - 📄 [AdminUsers.jsx](../frontend/src/pages/AdminUsers.jsx) – Halaman admin untuk menonaktifkan/mengaktifkan akun
        - 📄 [AdminProfile.jsx](../frontend/src/pages/AdminProfile.jsx) – Pengaturan akun administrator
  - 📁 `backend/` – Layanan API (Java Spring Boot)
    - 📄 [pom.xml](../backend/pom.xml) – Daftar dependensi Maven & konfigurasi kompilasi Java
    - 📄 [docker-compose.yml](../backend/docker-compose.yml) – Pengaturan otomatisasi kontainer database PostgreSQL
    - 📁 `src/main/`
      - 📁 `resources/` – File konfigurasi dan data awal
        - 📄 [application.yml](../backend/src/main/resources/application.yml) – Konfigurasi database, port server, dan koneksi Mikrotik
        - 📄 [data.sql](../backend/src/main/resources/data.sql) – Data awal (seed) seperti akun admin default & paket internet
      - 📁 `java/com/skylink/api/` – Folder kode sumber Java
        - 📄 [SkylinkApplication.java](../backend/src/main/java/com/skylink/api/SkylinkApplication.java) – File utama untuk menyalakan Spring Boot
        - 📁 `config/` – Pengaturan infrastruktur Spring
          - 📄 [SecurityConfig.java](../backend/src/main/java/com/skylink/api/config/SecurityConfig.java) – Mengatur CORS, rute keamanan, & hak akses login/admin
        - 📁 `security/` – Pengolahan autentikasi
          - 📄 [CustomUserDetailsService.java](../backend/src/main/java/com/skylink/api/security/CustomUserDetailsService.java) – Mengambil data login pengguna dari database
          - 📄 [JwtAuthenticationFilter.java](../backend/src/main/java/com/skylink/api/security/JwtAuthenticationFilter.java) – Memeriksa keabsahan token JWT di setiap request
          - 📄 [JwtTokenProvider.java](../backend/src/main/java/com/skylink/api/security/JwtTokenProvider.java) – Membuat dan memverifikasi token JWT
        - 📁 `exception/` – Penanganan kesalahan (error handling)
          - 📄 [GlobalExceptionHandler.java](../backend/src/main/java/com/skylink/api/exception/GlobalExceptionHandler.java) – Mengubah error sistem menjadi format JSON rapi
          - 📄 [ResourceNotFoundException.java](../backend/src/main/java/com/skylink/api/exception/ResourceNotFoundException.java) – Error khusus saat data tidak ditemukan
        - 📁 `common/dto/` – Objek pembungkus data (Data Transfer Object)
          - 📄 [ApiResponse.java](../backend/src/main/java/com/skylink/api/common/dto/ApiResponse.java) – Format standar respons API (sukses/gagal, pesan, data)
        - 📁 `modules/` – Pembagian modul sesuai fungsi bisnis
          - 📁 `user/` – Mengelola data profil pengguna & manajemen status akun
          - 📁 `packages/` – Mengelola katalog paket internet & harga
          - 📁 `transaction/` – Memproses transaksi pembelian paket dengan standar ACID
          - 📁 `voucher/` – Menghasilkan kode voucher setelah pembayaran selesai
          - 📁 `network/` – Menghubungkan Spring Boot dengan Mikrotik RouterOS
          - 📁 `report/` – Mengelola laporan masalah jaringan dari pengguna ke admin

---

## 5. Ringkasan Alur Kerja Sistem
Alur kerja SkyLink dapat diringkas dalam 4 tahapan logis:
1. **Pendaftaran & Autentikasi:** Pengguna mendaftar akun di frontend. Saat login, backend memvalidasi data di PostgreSQL dan menerbitkan token JWT. Token ini disimpan di peramban dan disertakan setiap kali mengambil data.
2. **Transaksi & Atomisitas:** Pengguna memilih paket di menu Beli Paket. Ketika pembayaran dikonfirmasi, modul [TransactionService.java](../backend/src/main/java/com/skylink/api/modules/transaction/TransactionService.java) bekerja di bawah jaminan transaksi ACID. Jika database gagal menyimpan riwayat, maka pembuatan voucher dibatalkan otomatis agar tidak ada data gantung.
3. **Aktivasi Jaringan (Mikrotik Bridge):** Setelah transaksi sukses, Spring Boot memicu *event listener* yang bekerja di latar belakang. Modul [MikrotikRouterOsProvider.java](../backend/src/main/java/com/skylink/api/modules/network/MikrotikRouterOsProvider.java) mengirim perintah REST API ke router Mikrotik virtual untuk membuka akses jaringan bagi pengguna.
4. **Monitoring & Penindakan Admin:** Administrator yang login masuk ke rute khusus (`/admin`). Dari dasbor [AdminDashboard.jsx](../frontend/src/pages/AdminDashboard.jsx) ini, admin dapat melihat siapa saja yang sedang online, memutus sambungan Wi-Fi pengguna tertentu, atau menonaktifkan akun yang melanggar aturan penggunaan jaringan.
