# 🌐 SkyLink - Prepaid Wi-Fi Management & Monitoring System

<p align="center">
  <img src="frontend/public/Skylink_logo_nb.png" alt="SkyLink Logo" width="180px" />
</p>

<p align="center">
  <strong>Solusi Manajemen Hotspot Wi-Fi Prabayar dan Pemantauan Jaringan Terpusat</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

---

## 📝 Tentang SkyLink

**SkyLink** adalah aplikasi manajemen layanan internet prabayar (hotspot Wi-Fi) dan pemantauan titik akses jaringan yang dikembangkan untuk mengotomatisasi proses pembelian paket internet oleh pelanggan hingga pengaktifan hak akses jaringan secara langsung di router Mikrotik. Aplikasi ini juga menyediakan dasbor pemantauan komprehensif bagi administrator jaringan.

Sistem ini dirancang dengan pendekatan arsitektur terdesentralisasi (**Client-Server Separation**) yang memisahkan **Frontend (React + Vite)** dan **Backend (Java Spring Boot)** demi performa, skalabilitas, dan keamanan yang optimal.

---

## ✨ Fitur Utama

### 🧑‍💻 Fitur Pelanggan (Client Side)
* **Portal Pembelian Paket**: Antarmuka interaktif untuk melihat daftar paket internet Wi-Fi yang tersedia.
* **Simulasi Pembayaran QRIS**: Proses transaksi pembayaran aman dengan standar integritas database ACID.
* **Aktivasi Voucher Otomatis**: Kode voucher langsung aktif di router Mikrotik sesaat setelah pembayaran sukses.
* **Speedtest Terintegrasi**: Pengujian kecepatan jaringan dengan animasi spidometer interaktif (Framer Motion).
* **Riwayat & Cetak Struk PDF**: Cetak bukti pembelian voucher langsung ke format PDF.
* **Pusat Bantuan & Laporan**: Form interaktif untuk melaporkan gangguan jaringan ke administrator.

### 🛡️ Fitur Administrator (Dashboard Side)
* **Dasbor Monitoring**: Memantau sesi aktif pengguna secara real-time dan statistik jaringan.
* **Manajemen Akun & Voucher**: Aktivasi, deaktivasi, serta pembatasan akses akun pengguna.
* **Manajemen Perangkat Mikrotik**: Integrasi API asinkron untuk mengontrol status jaringan dan memutus sesi pengguna tertentu secara instan.

---

## 📐 Arsitektur Sistem

SkyLink memisahkan beban kerja antarmuka klien dan logika bisnis server menggunakan standar keamanan **JSON Web Token (JWT)** stateless:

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

## 🛠️ Stack Teknologi

| Komponen | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Frontend** | React (Vite), Tailwind CSS, Framer Motion | Kecepatan hot-reload tinggi, desain responsif, dan animasi transisi halus. |
| **Backend** | Java Spring Boot 3.2.x (JDK 17) | API berkinerja tinggi, arsitektur rapi (Controller-Service-Repository). |
| **Keamanan** | Spring Security & JJWT | Autentikasi stateless dengan token JWT berbasis hak akses (Role-based access). |
| **Database** | PostgreSQL | Penyimpanan relasional yang stabil dengan jaminan transaksi penuh (ACID). |
| **Infrastruktur** | Docker Compose | Standarisasi database PostgreSQL dalam kontainer terisolasi. |
| **Integrasi Jaringan**| Mikrotik RouterOS CHR | Simulasi kontrol router hotspot via REST API secara asinkron. |

---

## 📂 Struktur Repositori

```text
SKYLINK/
├── README.md                      # Dokumentasi pengantar repositori (File ini)
├── Markdown/                      # Panduan lengkap serah terima proyek
│   ├── skylink.md                 # Penjelasan detail arsitektur dan sistem
│   ├── windows.md                 # Panduan instalasi dan setup di OS Windows
│   ├── testing.md                 # Skenario pengujian & UAT
│   └── github.md                  # Panduan kolaborasi repositori
├── frontend/                      # Aplikasi Web (React + Vite + Tailwind CSS)
└── backend/                       # Layanan API (Spring Boot + PostgreSQL + Docker)
```

---

## 🚀 Panduan Memulai (Getting Started)

Petunjuk lengkap mengenai cara konfigurasi basis data, menjalankan server Spring Boot, dan menyalakan antarmuka React dapat dibaca pada berkas dokumentasi berikut:

* **📖 [Panduan Instalasi & Menjalankan Aplikasi (Windows)](Markdown/windows.md)**
* **📖 [Detail Penjelasan Arsitektur Sistem](Markdown/skylink.md)**
* **📖 [Panduan Pengujian Sistem & UAT](Markdown/testing.md)**

---

## 👥 Kelompok 5 - Tim Pengembang
* **Risdika Wiliam Wang** - *Frontend & Integrasi*
* **Fikri Ahmad Zaelani**
* **Ichwan Susilo Nugroho**
* **Muhammad Fadlan Kusuma**
* **Ripqy Putra Hidayah**
