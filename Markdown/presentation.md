# SKYLINK SISTEM & DESAIN

## 1. Spesifikasi Dokumen Rekayasa Sistem (PRD & SRS)

### Product Requirement Document (PRD)
* **Tujuan Produk:** Membangun aplikasi manajemen penagihan internet prabayar (hotspot Wi-Fi) dan pengendalian titik akses jaringan yang mampu memproses pembelian voucher internet dan mengaktifkan jaringan pelanggan secara cepat dan akurat.
* **Target Pengguna:** Ada dua jenis pengguna dalam sistem ini:
  1. *Pelanggan (End-User):* Pengguna yang mendaftar, memilih paket internet, melakukan pembayaran, dan menggunakan voucher akses Wi-Fi.
  2. *Administrator Jaringan:* Pengelola yang bertugas memantau status sesi aktif pengguna, memutus koneksi jika diperlukan, dan menonaktifkan akun yang bermasalah.
* **Indikator Keberhasilan:** Sistem mampu memproses pembayaran dan membuka akses jaringan tanpa keterlambatan, serta mencatat riwayat pembelian secara tepat tanpa ada selisih data atau kegagalan transaksi.

### Software Requirements Specification (SRS)
* **Kebutuhan Fungsional:**
  1. Sistem wajib memverifikasi identitas pengguna menggunakan token JWT (*JSON Web Token*) saat mengakses fitur-fitur penting seperti riwayat pembelian dan pengaturan profil.
  2. Sistem wajib memisahkan hak akses halaman dan endpoint API antara pengguna biasa dengan administrator menggunakan mekanisme *Role-Based Access Control* (RBAC).
  3. Sistem wajib mengirimkan perintah aktivasi jaringan secara asinkron ke router Mikrotik setelah pembayaran paket internet dikonfirmasi oleh sistem.
* **Kebutuhan Non-Fungsional:**
  1. Waktu tanggap server (*response time*) dalam melayani permintaan perpindahan halaman dan pemanggilan data harus cepat dan tidak membebani memori browser.
  2. Tampilan antarmuka harus responsif dan menyesuaikan dengan lancar baik saat dibuka melalui layar laptop maupun perangkat seluler.

### Kredensial Akses Administrator (Data Awal / Seed)
Sistem sudah menyediakan akun superuser default yang otomatis dimasukkan ke database melalui file [data.sql](../backend/src/main/resources/data.sql):

| Parameter | Nilai Kredensial | Keterangan & Hak Akses |
| :--- | :--- | :--- |
| **Username** | `superuser` | Akun utama administrator sistem |
| **Email** | `admin@skylink.com` | Email resmi untuk login admin |
| **Password** | `admin123` | Sandi awal (disimpan dalam bentuk hash di database) |
| **Role Akses** | `ADMIN` | Memiliki akses penuh ke Cockpit Monitoring & pemutusan sesi |

---

## 2. Penjelasan & Visualisasi Diagram Rekayasa Sistem

### A. Usecase Diagram (Interaksi Pengguna dengan Sistem)

```mermaid
graph LR
    subgraph Aktor
        U[Pengguna Reguler]
        A[Admin Superuser]
    end

    subgraph Portal SkyLink ISP
        UC1(Registrasi & Login Akun)
        UC2(Melihat Katalog & Membeli Paket)
        UC3(Melakukan Pembayaran QRIS)
        UC4(Mencetak Struk PDF Riwayat)
        UC5(Melakukan Uji Speedtest Jaringan)
        UC6(Memantau Live Sesi & Node Radius)
        UC7(Memutus Paksa Koneksi Sesi Wi-Fi)
        UC8(Menonaktifkan / Suspen Akun Anggota)
    end

    U --> UC1
    U --> UC2
    U --> UC3
    U --> UC4
    U --> UC5

    A --> UC1
    A --> UC6
    A --> UC7
    A --> UC8
```

*"Pada Usecase Diagram ini, sistem membagi wewenang menjadi dua aktor utama: Pengguna Reguler dan Admin Superuser. Pengguna reguler fokus pada alur pembelian paket, pembayaran, pengujian kecepatan jaringan, dan pencetakan riwayat transaksi. Sedangkan Admin Superuser memiliki fungsi pengawasan khusus, yaitu memantau sesi internet yang sedang aktif, memutus paksa koneksi pengguna jika terjadi masalah jaringan, dan menonaktifkan akun anggota yang melanggar aturan pemakaian."*

---

### B. Entity Relationship Diagram (ERD Relasi Basis Data 3NF)

```mermaid
erDiagram
    USERS ||--o{ TRANSACTIONS : melakukan
    USERS ||--o{ VOUCHERS : memiliki
    PACKAGES ||--o{ TRANSACTIONS : dipesan_dalam
    TRANSACTIONS ||--|| VOUCHERS : menerbitkan

    USERS {
        bigint id PK
        string username
        string email
        string password_hash
        string role
        string status
    }
    PACKAGES {
        bigint id PK
        string nama
        decimal harga
        integer durasi_jam
        string kecepatan
    }
    TRANSACTIONS {
        bigint id PK
        string kode_transaksi
        bigint user_id FK
        bigint package_id FK
        decimal total_bayar
        string status_pembayaran
    }
    VOUCHERS {
        bigint id PK
        string kode_voucher
        bigint user_id FK
        bigint transaction_id FK
        timestamp waktu_aktif
        timestamp waktu_berakhir
        string status_akses
    }
```

**Konsep 3NF:**
*"3NF atau Bentuk Normal Ketiga adalah standar perancangan database agar tidak ada data yang berulang (duplikasi/redundansi) dan tidak ada ketergantungan antar-kolom yang tidak relevan. Dalam proyek SkyLink, jika kita menggabungkan nama pengguna, harga paket, dan kode voucher ke dalam satu tabel raksasa, maka saat harga paket berubah kita harus mengubah ribuan baris data transaksi lama. Dengan memecahnya menjadi tabel terpisah (USERS, PACKAGES, TRANSACTIONS, dan VOUCHERS) yang dihubungkan oleh ID kunci asing (Foreign Key), database kita menjadi sangat hemat memori, cepat diakses, dan tidak akan mengalami selisih atau kerusakan data saat di-update."*

*"Struktur database kami telah dinormalisasi hingga tahap 3NF (Third Normal Form) untuk menghindari duplikasi data. Tabel USERS terhubung dengan relasi one-to-many ke tabel TRANSACTIONS dan VOUCHERS. Ketika pengguna membeli paket internet dari tabel PACKAGES, sistem merekamnya di tabel TRANSACTIONS. Setelah transaksi dinyatakan berhasil, sistem menerbitkan satu baris data unik di tabel VOUCHERS yang berisi kode akses dan durasi waktu aktif."*

---

### C. System Flowchart (Alur Pembelian hingga Aktivasi Wi-Fi)

```mermaid
flowchart TD
    Mulai([Pengguna Masuk Portal]) --> Pilih[Pilih Paket Internet Wi-Fi]
    Pilih --> Draft[Buat Draft Transaksi & Tagihan]
    Draft --> Bayar{Pembayaran QRIS?}
    Bayar -->|Gagal / Batal| Batal[Status Transaksi Dibatalkan] --> Selesai([Selesai])
    Bayar -->|Sukses Verifikasi| ACID[Simpan Transaksi ACID PostgreSQL]
    ACID --> Terbit[Terbitkan Kode Voucher Akses]
    Terbit --> Event[Trigger Async Spring Event]
    Event --> Radius[Kirim Perintah ke Mikrotik RouterOS]
    Radius --> Aktif[Sesi Internet Pengguna Aktif] --> Selesai
```

*"Flowchart ini memperlihatkan alur dari proses pemilihan paket hingga internet terbuka di perangkat pengguna. Poin penting dalam alur ini terletak setelah pembayaran sukses diverifikasi. Sistem menyimpan transaksi di PostgreSQL dengan standar ACID agar data keuangan aman. Setelah itu, sistem memicu event asinkron yang mengirimkan perintah ke Mikrotik RouterOS. Karena dilakukan secara asinkron, browser pengguna tetap responsif dan tidak macet menunggu balasan dari router."*

---

### D. UML Sequence Diagram (Pemeriksaan Keamanan JWT & RBAC)

```mermaid
sequenceDiagram
    autonumber
    actor Klien as Browser Pengguna
    participant Filter as JwtAuthenticationFilter
    participant Controller as AdminController
    participant Service as UserService
    participant DB as PostgreSQL

    Klien->>Filter: HTTP GET /api/v1/admin/users (Header Bearer JWT)
    Filter->>Filter: Ekstrak & Verifikasi Tanda Tangan Token
    alt Token Tidak Sah / Kedaluwarsa
    Filter-->>Klien: HTTP 403 Forbidden (Akses Ditolak)
    else Token Sah & Role == ADMIN
        Filter->>Controller: Diteruskan ke Endpoint Admin
        Controller->>Service: fetchAllActiveUsers()
        Service->>DB: SELECT * FROM users WHERE status = 'ACTIVE'
        DB-->>Service: Data Rows
        Service-->>Controller: List<UserDTO>
        Controller-->>Klien: HTTP 200 OK (JSON Data)
    end
```

*"Sequence Diagram ini menunjukkan bagaimana lapis keamanan Spring Security bekerja. Setiap permintaan yang masuk ke server tidak langsung menuju Controller, melainkan dicegat terlebih dahulu oleh `JwtAuthenticationFilter`. Filter ini memeriksa keabsahan tanda tangan token JWT di header HTTP. Jika token kedaluwarsa atau pengguna biasa mencoba mengakses rute admin, filter langsung memblokir permintaan dengan status 403 Forbidden tanpa membebani database."*

---

## 3. Peta Direktori & Fungsi File dalam Sistem

### A. Visualisasi Struktur Pohon Direktori (Directory Tree)

Pemetaan visual struktur folder dan berkas di dalam repositori SkyLink:

```text
SKYLINK/
├── .gitignore                     # Mencegah file sensitif (.env, node_modules, target) ter-upload
├── README.md                      # Dokumentasi pengantar singkat di halaman utama repositori
├── Markdown/                      # Kumpulan dokumentasi lengkap panduan proyek dan serah terima tim
│   ├── skylink.md                 # Penjelasan arsitektur dan teknologi sistem
│   ├── windows.md                 # Panduan instalasi dan pemecahan masalah di OS Windows
│   ├── presentation.md            # Bahan presentasi, diagram rekayasa, dan pembahasan kode (file ini)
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

### B. Daftar Berkas & Tautan Langsung

- 📁 `SKYLINK/`
  - 📄 [.gitignore](../.gitignore) – Daftar folder dan file sensitif yang tidak ikut di-upload ke GitHub
  - 📄 [README.md](../README.md) – Dokumentasi pengantar singkat di halaman utama repositori
  - 📁 `Markdown/` – Dokumentasi lengkap panduan proyek dan serah terima tim
    - 📄 [skylink.md](./skylink.md) – Penjelasan arsitektur dan teknologi sistem
    - 📄 [windows.md](./windows.md) – Panduan instalasi dan pemecahan masalah di OS Windows
    - 📄 [presentation.md](./presentation.md) – Bahan presentasi, diagram rekayasa, dan pembahasan kode (file ini)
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
        - 📄 [TataLetakWeb.jsx](../frontend/src/components/TataLetakWeb.jsx) – Kerangka tata letak navigasi
      - 📁 `context/` – Penyimpan data global aplikasi
        - 📄 [AppContext.jsx](../frontend/src/context/AppContext.jsx) – Mengatur status login, keranjang paket, & sinkronisasi antar-tab
      - 📁 `pages/` – Halaman-halaman utama aplikasi
        - 📄 [Login.jsx](../frontend/src/pages/Login.jsx) – Halaman masuk untuk pengguna biasa dan admin
        - 📄 [Register.jsx](../frontend/src/pages/Register.jsx) – Halaman pendaftaran akun pelanggan baru
        - 📄 [Home.jsx](../frontend/src/pages/Home.jsx) – Halaman utama / Beranda setelah login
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
          - 📄 [CustomUserDetailsService.java](../backend/src/main/java/com/skylink/api/security/CustomUserDetailsService.java) – Mengambil data login dari database
          - 📄 [JwtAuthenticationFilter.java](../backend/src/main/java/com/skylink/api/security/JwtAuthenticationFilter.java) – Memeriksa keabsahan token JWT
          - 📄 [JwtTokenProvider.java](../backend/src/main/java/com/skylink/api/security/JwtTokenProvider.java) – Membuat dan memverifikasi token JWT
        - 📁 `exception/` – Penanganan kesalahan (error handling)
          - 📄 [GlobalExceptionHandler.java](../backend/src/main/java/com/skylink/api/exception/GlobalExceptionHandler.java) – Mengubah error sistem menjadi format JSON rapi
          - 📄 [ResourceNotFoundException.java](../backend/src/main/java/com/skylink/api/exception/ResourceNotFoundException.java) – Error khusus saat data tidak ditemukan
        - 📁 `common/dto/` – Objek pembungkus data
          - 📄 [ApiResponse.java](../backend/src/main/java/com/skylink/api/common/dto/ApiResponse.java) – Format standar respons API
        - 📁 `modules/` – Pembagian modul sesuai fungsi bisnis
          - 📁 `user/` – Mengelola data profil pengguna & manajemen status akun
          - 📁 `packages/` – Mengelola katalog paket internet & harga
          - 📁 `transaction/` – Memproses transaksi pembelian paket dengan standar ACID
          - 📁 `voucher/` – Menghasilkan kode voucher setelah pembayaran selesai
          - 📁 `network/` – Menghubungkan Spring Boot dengan Mikrotik RouterOS
          - 📁 `report/` – Mengelola laporan masalah jaringan dari pengguna ke admin

---

## 4. Pembedahan Alur Kode Utama

### 1. Sinkronisasi Status Antar-Tab (Cross-Tab Synchronization)
* **Lokasi File:** [AppContext.jsx](../frontend/src/context/AppContext.jsx)
* "Kami menggunakan React Context API sebagai penyimpan status aplikasi. Agar pengalaman pengguna lancar, kami menanamkan pendengar event penjelajah (storage event listener). Jadi, ketika administrator memutus koneksi pengguna atau menonaktifkan akun dari dasbor admin, perubahan status tersebut langsung dikenali oleh browser pengguna di tab lain secara seketika, dan sistem langsung mengeluarkan sesi pengguna tersebut."

### 2. Simulasi Pengujian Kecepatan Jaringan (Speedtest)
* **Lokasi File:** [Speedtest.jsx](../frontend/src/pages/Speedtest.jsx)
* "Untuk memberikan visualisasi pengujian jaringan yang realistis, komponen ini menggunakan perhitungan matematika terukur (Math.random) yang menghasilkan fluktuasi angka ping, jitter, serta kecepatan unduh dan unggah. Angka-angka ini dihubungkan dengan animasi kurva halus dari Framer Motion sehingga jarum spidometer digital bergerak natural seperti pengujian jaringan asli."

### 3. Pencetakan Struk PDF Tanpa Pustaka Eksternal
* **Lokasi File:** [Riwayat.jsx](../frontend/src/pages/Riwayat.jsx)
* "Dalam fitur cetak bukti pembayaran, kami sengaja tidak menambahkan pustaka pembentuk PDF eksternal karena dapat membebani memori browser. Kami memanfaatkan fitur native peramban `window.print()` yang dikombinasikan dengan aturan CSS `@media print`. Dengan aturan ini, tombol navigasi dan menu samping otomatis disembunyikan saat dicetak, sehingga tabel riwayat transaksi langsung berubah menjadi format struk PDF yang rapi."

### 4. Pemfilteran Keamanan Token JWT
* **Lokasi File:** [JwtAuthenticationFilter.java](../backend/src/main/java/com/skylink/api/security/JwtAuthenticationFilter.java)
* "Kelas ini bertindak sebagai penjaga gerbang di Spring Security. Setiap permintaan HTTP yang masuk dicegat untuk dibaca header Authorization-nya. Jika tanda tangan token JWT sah, server mengizinkan permintaan diteruskan ke fungsi bisnis. Namun jika token salah atau tidak ada, server langsung menolak dengan status 403 Forbidden, sehingga database kita terlindungi dari akses ilegal."

### 5. Jaminan Integritas Transaksi Database (ACID)
* **Lokasi File:** [TransactionService.java](../backend/src/main/java/com/skylink/api/modules/transaction/TransactionService.java)
* "Pada fungsi pembelian paket internet, kami menambahkan anotasi `@Transactional` dari Spring. Anotasi ini menjamin prinsip atomisitas database (ACID). Jika terjadi gangguan di tengah proses—misalnya listrik mati atau koneksi ke Mikrotik terputus—maka seluruh pencatatan transaksi yang baru berjalan akan dibatalkan otomatis (rollback). Hal ini mencegah terjadinya selisih data atau uang pelanggan terpotong tanpa mendapatkan voucher internet."
