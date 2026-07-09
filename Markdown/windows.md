# PANDUAN INSTALASI 

---

## 1. Daftar Lengkap Perangkat Lunak & Dependensi yang Dibutuhkan

Sebelum mulai membuka kode program, pastikan laptop atau komputer kalian sudah terinstal aplikasi-aplikasi pendukung berikut. Kami menyarankan menggunakan versi yang tertera agar tidak terjadi ketidakcocokan versi (*version conflict*):

| Perangkat Lunak | Versi yang Disarankan | Fungsi & Kegunaan dalam Proyek | Tautan Unduhan Resmi (Web) |
| :--- | :--- | :--- | :--- |
| **Node.js** | Versi LTS (v18.x / v20.x) | Menjalankan server pengembang untuk antarmuka web (React + Vite) serta mengelola paket NPM. | https://nodejs.org/en/download |
| **Microsoft OpenJDK** | Versi 17 atau 21 | Mesin penghubung (JVM) dan kompiler untuk menjalankan kode backend Java Spring Boot. | https://learn.microsoft.com/en-us/java/openjdk/download |
| **Docker Desktop** | Versi 4.x (Terbaru) | Menjalankan database PostgreSQL di dalam kontainer yang terisolasi agar praktis dan bersih. | https://www.docker.com/products/docker-desktop/ |
| **Oracle VirtualBox** | Versi 7.x | Mesin virtualisasi untuk menyimulasikan router Mikrotik CHR sebagai node hotspot jaringan. | https://www.virtualbox.org/wiki/Downloads |
| **Visual Studio Code** | Versi Terbaru | Editor teks utama yang digunakan untuk penulisan kode, terminal terintegrasi, dan debugging. | https://code.visualstudio.com/Download |
| **Git for Windows** | Versi Terbaru | Alat pengontrol versi untuk mengunduh proyek dan mempublikasikan kode ke repositori GitHub. | https://git-scm.com/download/win |

---

### A. Cara Instalasi Praktis via Terminal Windows (Tanpa Buka Browser)
Selain mengunduh manual melalui tautan web di atas, kalian juga bisa menginstal seluruh perangkat lunak secara otomatis dan cepat langsung dari terminal menggunakan **Windows Package Manager (`winget`)** bawaan Windows 10/11, atau menggunakan **Chocolatey (`choco`)**.

Buka **Windows PowerShell sebagai Administrator**, lalu pilih salah satu metode penginstalan di bawah ini:

#### Metode 1: Menggunakan `winget` (Bawaan Resmi Windows 10/11)
Ketik atau salin perintah berikut ke PowerShell untuk menginstal seluruh aplikasi sekaligus:

```powershell
# Instalasi Node.js LTS
winget install -e --id OpenJS.NodeJS.LTS

# Instalasi Microsoft OpenJDK 17
winget install -e --id Microsoft.OpenJDK.17

# Instalasi Docker Desktop
winget install -e --id Docker.DockerDesktop

# Instalasi Oracle VirtualBox
winget install -e --id Oracle.VirtualBox

# Instalasi Visual Studio Code
winget install -e --id Microsoft.VisualStudioCode

# Instalasi Git for Windows
winget install -e --id Git.Git
```
*(Catatan: Setelah proses instalasi selesai, tutup dan buka kembali terminal PowerShell kalian agar perintah seperti `node`, `java`, `docker`, dan `git` bisa dikenali oleh sistem).*

#### Metode 2: Menggunakan Chocolatey (`choco` - Alternatif)
Jika kalian adalah pengguna setia Chocolatey Package Manager, kalian bisa menginstalnya cukup dalam satu baris perintah:

```powershell
choco install nodejs-lts microsoft-openjdk17 docker-desktop virtualbox vscode git -y
```

---

### B. Ekstensi Wajib di Visual Studio Code (Instalasi via Terminal & GUI)
Agar penulisan kode lebih rapi dan kesalahan sintaks mudah ditemukan, kita wajib memasang 5 ekstensi pendukung di VS Code. Kalian bisa memasangnya secara cepat **langsung melalui terminal** menggunakan perintah `code --install-extension`:

```powershell
# 1. Extension Pack for Java (Navigasi kode Java, IntelliSense, & Spring Boot)
code --install-extension vscjava.vscode-java-pack

# 2. ESLint (Memeriksa kerapian dan standar penulisan JavaScript/React)
code --install-extension dbaeumer.vscode-eslint

# 3. Tailwind CSS IntelliSense (Rekomendasi kelas warna & tata letak Tailwind)
code --install-extension bradlc.vscode-tailwindcss

# 4. Prettier - Code formatter (Merapikan susunan kode otomatis saat disimpan)
code --install-extension esbenp.prettier-vscode

# 5. Docker (Memantau status kontainer database langsung dari VS Code)
code --install-extension ms-azuretools.vscode-docker
```

*(Alternatif via GUI: Buka VS Code, tekan `Ctrl+Shift+X`, lalu cari ID ekstensi di atas pada kolom pencarian dan klik **Install**).*

---

## 2. Pemahaman Penggunaan Docker Desktop di Proyek Ini

Mungkin ada yang bertanya: *"Mengapa kita pakai Docker? Kenapa tidak instal aplikasi database PostgreSQL langsung di Windows?"*

### Alasan Menggunakan Docker
Menginstal database secara langsung di Windows sering kali menimbulkan masalah pada tim. Contohnya: perbedaan versi PostgreSQL antar anggota, konflik port dengan aplikasi lain (seperti XAMPP atau pgAdmin kuno), hingga proses pembuatan *user* dan *password* database yang harus dilakukan manual satu per satu.

Dengan Docker, kita membungkus database PostgreSQL ke dalam sebuah **kontainer**. Kontainer ini ibarat kotak tersendiri yang sudah berisi database siap pakai dengan pengaturan yang seragam untuk seluruh anggota kelompok. Ketika perintah Docker dijalankan, database langsung hidup dengan nama database `skylink`, username `postgres`, dan password `postgres` tanpa perlu pengaturan manual lagi.

### Apa Saja yang Bisa Dilakukan di Aplikasi Docker Desktop?
Setelah menginstal Docker Desktop, kalian tidak hanya bisa menjalankannya lewat terminal, tapi juga bisa memanfaatkan antarmuka grafis (GUI) Docker Desktop untuk melakukan hal-hal berikut:
1. **Melihat Status Database:** Di tab **Containers**, kalian bisa melihat kontainer bernama `skylink-postgres`. Jika ikonnya berwarna hijau (*Running*), berarti database sehat dan siap menerima koneksi dari Spring Boot.
2. **Melihat Log secara Real-Time:** Klik nama kontainer tersebut, lalu pilih tab **Logs**. Di sana kalian bisa melihat catatan koneksi masuk, query yang sedang berjalan, atau mengecek apakah ada error pada database.
3. **Me-restart Database dengan Satu Klik:** Jika database terasa lambat atau mengalami gangguan koneksi, kalian cukup menekan tombol **Restart** (ikon panah melingkar) di Docker Desktop tanpa perlu mengetik perintah panjang di terminal.
4. **Mengelola Data (Volumes):** Di tab **Volumes**, terdapat volume bernama `postgres_data`. Volume ini berfungsi menyimpan data riwayat dan akun agar tidak hilang meski komputer dimatikan. Jika kalian ingin mereset database ke kondisi bersih awal, kalian bisa menghapus volume ini dari Docker Desktop.

---

## 3. Pemahaman & Panduan Lengkap Mikrotik RouterOS (VirtualBox)

Proyek SkyLink bukan sekadar aplikasi web biasa; sistem ini terintegrasi dengan jaringan hotspot nyata. Untuk menyimulasikan router hotspot tersebut tanpa perlu membeli perangkat keras Mikrotik fisik, kita menggunakan **Mikrotik Cloud Hosted Router (CHR)** yang dijalankan di dalam **Oracle VirtualBox**.

### Penjelasan
Saat pertama kali menyalakan mesin virtual Mikrotik CHR, kalian akan diminta memasukkan login. Username bawaannya adalah `admin`, dan ketika diminta password, **cukup langsung menekan tombol Enter (password kosong/blank)**.

**PENTING UNTUK DIKETAHUI:** Ini **bukan error atau ketidaksengajaan**, dan **bukan berarti sistem kita tidak aman**. Dalam standar resmi Mikrotik, setiap instalasi sistem operasi RouterOS yang baru memang diatur dengan username `admin` tanpa sandi. Ini adalah perilaku standar dari pabrikan Mikrotik untuk memudahkan konfigurasi awal. Dalam lingkungan simulasi dan presentasi lokal kita di VirtualBox, membiarkan sandinya tetap kosong sangat disarankan agar koneksi dari Spring Boot dapat terhubung dengan mudah dan konsisten.

### Langkah demi Langkah Konfigurasi Mikrotik di VirtualBox
1. Unduh berkas disk virtual Mikrotik (CHR berformat `.vdi`) dari situs resmi: https://mikrotik.com/download (Pilih tab *Cloud Hosted Router* > *VDI image* > pilih versi Stable terbaru).
2. Buka aplikasi **Oracle VM VirtualBox Manager**, lalu klik tombol **New** (Baru).
3. Beri nama mesin virtual: `SkyLink-Radius-Node`, pilih Type: **Linux**, dan Version: **Other Linux (64-bit)**. Klik **Next**.
4. Atur memori RAM sebesar **512 MB** atau **1024 MB** (sangat cukup dan ringan untuk router Mikrotik). Klik **Next**.
5. Pilih opsi **"Use an existing virtual hard disk file"**, klik ikon folder, klik **Add**, dan pilih file `chr-x.xx.vdi` yang sudah kalian unduh tadi. Klik **Choose**, lalu klik **Create**.
6. Klik kanan pada mesin virtual `SkyLink-Radius-Node` yang baru dibuat, pilih **Settings** > masuk ke tab **Network** (Jaringan).
7. Pada bagian **Adapter 1**, pastikan centang *Enable Network Adapter* aktif, lalu pada kolom *Attached to* pilih: **Host-Only Adapter**.
   *(Catatan: Pengaturan Host-Only Adapter ini sangat krusial! Pengaturan ini membuat jaringan lokal khusus antara Windows kalian dengan router virtual, sehingga program Spring Boot bisa berbicara langsung dengan Mikrotik).*
8. Klik **OK**, lalu klik tombol hijau **Start** untuk menyalakan router Mikrotik.
9. Setelah proses *booting* selesai dan muncul tulisan `MikroTik Login:`, ketik `admin` lalu tekan **Enter**. Pada bagian `Password:`, langsung tekan **Enter** lagi (jangan ketik apa pun). Jika ditanya *"Do you want to see the software license?"*, ketik `n` (No).

### Perintah Wajib di Dalam Terminal Mikrotik
Setelah berhasil masuk ke terminal Mikrotik, ketik dua perintah berikut untuk memberi alamat IP statis dan membuka layanan API agar bisa dihubungi oleh Spring Boot:

```text
/ip address add address=192.168.56.10/24 interface=ether1
/ip service enable api
```

### Cara Mengecek & Memverifikasi Apakah Mikrotik Sudah Siap
Agar tidak ragu apakah Mikrotik sudah benar-benar siap bekerja, kalian bisa mengeceknya dengan perintah-perintah verifikasi berikut di terminal Mikrotik:
1. **Mengecek Alamat IP:** Ketik `/ip address print`. Pastikan muncul baris yang menunjukkan alamat `192.168.56.10/24` terpasang pada `ether1`.
2. **Mengecek Status Layanan API:** Ketik `/ip service print`. Lihat baris bertuliskan `api` (port 8728). Pastikan tidak ada tanda huruf `X` di sebelahnya. Jika ada huruf `X`, berarti layanan masih mati; aktifkan dengan perintah `/ip service enable api`.
3. **Mengecek Koneksi ke Windows:** Ketik `/ping 192.168.56.1`. Jika muncul balasan waktu milisekon (contoh: `16 bytes from 192.168.56.1: ttl=128 time=1ms`), berarti Mikrotik dan Windows kalian sudah terhubung sempurna! Tekan `Ctrl+C` untuk menghentikan ping.
4. **Memantau Pengguna Hotspot (Saat Presentasi):** Saat demonstrasi nanti, kalian bisa mengetik `/ip hotspot active print` untuk melihat daftar pelanggan yang sesi internetnya sedang diaktifkan oleh sistem SkyLink.

---

## 4. Konfigurasi Backend & Basis Data

Sistem backend dibangun menggunakan Spring Boot dan tersambung otomatis dengan database PostgreSQL serta router Mikrotik.
* **Pengaturan Koneksi ([application.yml](../backend/src/main/resources/application.yml)):** Kalian bisa melihat pengaturan parameter sistem di berkas [application.yml](../backend/src/main/resources/application.yml). Di sana tertera alamat database lokal (port 5432) dan pengaturan Mikrotik (IP `192.168.56.10`, port `8728`, username `admin`, dan password kosong `""`).
* **Data Awal Otomatis ([data.sql](../backend/src/main/resources/data.sql)):** Kalian tidak perlu membuat tabel atau memasukkan data pengguna secara manual. Ketika Spring Boot dijalankan, sistem akan membaca berkas [data.sql](../backend/src/main/resources/data.sql) dan otomatis mengisi database dengan daftar paket internet, akun pengguna contoh, riwayat transaksi, dan akun administrator default (`superuser` / `admin@skylink.com` dengan sandi `admin123`).

---

## 5. Solusi & Pemecahan Masalah (Windows Troubleshooting Pitfalls)

Dalam proses instalasi di Windows, ada beberapa kendala umum (*pitfalls*) yang sering dialami developer. Berikut adalah daftar kemungkinan masalah beserta solusi lengkapnya:

### Masalah 1: Error `Set-ExecutionPolicy` Saat Menjalankan NPM atau Vite
* **Gejala:** Saat mengetik perintah `npm install`, `npm run dev`, atau menjalankan skrip apa pun di PowerShell, muncul teks merah dengan pesan: *"npm.ps1 cannot be loaded because running scripts is disabled on this system"*.
* **Penyebab:** Windows PowerShell memiliki fitur keamanan bawaan yang memblokir eksekusi skrip dari luar untuk mencegah virus/malware.
* **Solusi:** Buka PowerShell sebagai Administrator (*Right-click > Run as Administrator*), lalu ketik perintah berikut untuk mengizinkan eksekusi skrip developer:
  ```powershell
  Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
  ```
  Ketika muncul pertanyaan konfirmasi, ketik huruf **Y** lalu tekan **Enter**. Setelah itu, coba jalankan kembali perintah NPM kalian.

### Masalah 2: Instalasi WSL 2 Macet atau Butuh Aktivas Fitur DISM
* **Gejala:** Docker Desktop tidak mau terbuka atau muncul error *"WSL 2 installation is incomplete"*. Saat mencoba perintah `wsl --install`, prosesnya macet atau gagal.
* **Penyebab:** Fitur virtualisasi Linux belum diaktifkan di dalam inti sistem operasi Windows kalian.
* **Solusi:** Kita aktifkan fiturnya secara manual menggunakan alat DISM bawaan Windows. Buka PowerShell (Admin), lalu jalankan dua perintah ini berurutan:
  ```powershell
  dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
  dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
  ```
  **SANGAT PENTING:** Setelah menjalankan kedua perintah di atas, **kalian wajib merestart (mulai ulang) komputer/laptop kalian**. Setelah nyala kembali, buka PowerShell dan jadikan WSL 2 sebagai versi standar dengan perintah: `wsl --set-default-version 2`.

### Masalah 3: Virtualisasi Ditolak oleh BIOS (VT-x / AMD-V Disabled)
* **Gejala:** Saat membuka VirtualBox atau Docker, muncul pesan error *"ERR_CPU_VM_EXTENSIONS_DISABLED"* atau *"Hardware acceleration is not available"*.
* **Penyebab:** Fitur virtualisasi prosesor (Intel VT-x atau AMD-V) masih dalam kondisi mati (*Disabled*) di pengaturan BIOS laptop kalian.
* **Solusi:** Restart laptop kalian. Saat layar baru menyala, tekan tombol BIOS berulang kali (biasanya tombol **F2**, **F10**, **Del**, atau **Esc** tergantung merk laptop). Di dalam menu BIOS, cari menu **Configuration**, **Advanced**, atau **Security**, lalu cari opsi bernama **Intel Virtualization Technology**, **SVM Mode**, atau **VT-x**. Ubah statusnya menjadi **Enabled**. Simpan pengaturan (*Save & Exit / F10*) dan biarkan laptop menyala kembali ke Windows.

### Masalah 4: Perintah `docker-compose` Gagal Dijalankan
* **Gejala:** Saat mengetik `docker-compose up -d`, terminal menyatakan perintah tidak dikenali atau error.
* **Penyebab:** Pada Docker Desktop versi terbaru (V2), penulisan perintah sudah diperbarui dan tanda hubung (`-`) dihilangkan. Selain itu, perintah akan gagal jika aplikasi Docker Desktop belum terbuka di latar belakang.
* **Solusi:** Pastikan aplikasi **Docker Desktop** sudah kalian buka terlebih dahulu dan tunggu sampai ikon di pojok bawah layar (system tray) menunjukkan status *Running*. Setelah itu, di terminal VS Code, ketik perintah **tanpa tanda hubung**:
  ```powershell
  docker compose up -d
  ```

### Masalah 5: Perintah `.\mvnw` Tidak Dikenali di PowerShell Windows
* **Gejala:** Saat mencoba menyalakan backend dengan perintah `./mvnw clean spring-boot:run`, muncul error *"is not recognized as the name of a cmdlet, function, script file..."*.
* **Penyebab:** Perintah `./mvnw` (tanpa ekstensi) adalah skrip khusus untuk lingkungan Linux dan macOS. Windows PowerShell memerlukan spesifikasi file batch/cmd.
* **Solusi:** Di lingkungan Windows, tambahkan ekstensi `.cmd` pada perintah tersebut:
  ```powershell
  .\mvnw.cmd clean spring-boot:run
  ```
  *(Alternatif: Jika kalian sudah menginstal Maven secara manual dan mendaftarkan `JAVA_HOME`, kalian bisa langsung mengetik: `mvn clean spring-boot:run`).*

### Masalah 6: Bentrok Port (Port 8080, 5432, atau 5173 Sudah Dipakai)
* **Gejala:** Saat menyalakan Docker atau Spring Boot, muncul pesan error *"Port 5432 is already in use"* atau *"Web server failed to start. Port 8080 was already in use"*.
* **Penyebab:** Ada aplikasi lain yang sedang berjalan di latar belakang menggunakan port yang sama. Contoh: port 5432 sering dipakai oleh PostgreSQL bawaan Windows, port 8080 sering dipakai oleh Apache/Tomcat/XAMPP, dan port 5173 dipakai oleh aplikasi Node.js lain.
* **Solusi:** Kalian bisa mematikan proses yang membandel tersebut melalui PowerShell (Admin):
  1. Cari tahu nomor PID (Process ID) yang memakai port tersebut (contoh port 8080):
     ```powershell
     netstat -ano | findstr :8080
     ```
  2. Lihat angka PID di kolom paling kanan (misal angkanya `12345`). Matikan proses tersebut dengan perintah:
     ```powershell
     taskkill /F /PID 12345
     ```
  *(Jika tidak ingin mematikan aplikasi lain, bisa mengubah nomor port SkyLink di file [application.yml](../backend/src/main/resources/application.yml) untuk backend, atau di file [vite.config.js](../frontend/vite.config.js) untuk frontend).*

---

## 6. Urutan Langkah Menjalankan Sistem (The Runbook)

Setelah semua persiapan di atas selesai, mari kita jalankan sistem SkyLink secara berurutan. Buka folder proyek `SKYLINK` di Visual Studio Code, lalu ikuti 4 langkah mudah ini:

### Langkah 1: Nyalakan Router Mikrotik (Opsional / Simulasi)
Buka aplikasi **Oracle VirtualBox**, pilih mesin virtual `SkyLink-Radius-Node`, dan klik **Start**. Biarkan berjalan di latar belakang. *(Jika kalian sedang tidak ingin menyalakan VirtualBox, cukup ubah nilai `enabled: true` menjadi `enabled: false` pada bagian mikrotik di file [application.yml](../backend/src/main/resources/application.yml). Sistem akan otomatis beralih ke mode simulasi log yang aman tanpa menghasilkan error).*

### Langkah 2: Nyalakan Database PostgreSQL (Terminal 1)
Buka terminal terintegrasi di VS Code (`Ctrl+``), masuk ke folder backend, dan nyalakan kontainer database:
```powershell
cd backend
docker compose up -d
```
*(Tunggu sekitar 5-10 detik sampai status kontainer `skylink-postgres` berjalan normal).*

### Langkah 3: Nyalakan Backend Spring Boot (Terminal 1)
Masih di dalam folder `backend` pada terminal yang sama, jalankan server API kita:
```powershell
.\mvnw.cmd clean spring-boot:run
```
*(Tunggu proses kompilasi selesai. Jika muncul tulisan **"Started SkylinkApplication in ... seconds"**, berarti server API kita sudah aktif dan siap melayani permintaan di alamat `http://localhost:8080/`).*

### Langkah 4: Nyalakan Frontend Web Antarmuka (Terminal 2)
Buka tab terminal baru di VS Code (klik ikon **+** di sudut kanan atas panel terminal), lalu masuk ke folder frontend dan nyalakan server tampilan web:
```powershell
cd frontend
npm install
npm run dev
```
*(Setelah muncul tautan lokal di terminal, buka browser dan akses alamat **`http://localhost:5173/`**)*
