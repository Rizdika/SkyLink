# PANDUAN RILIS REPOSITORI KE GITHUB

Panduan ini dibuat untuk membantu tim Kelompok 5 saat mengunggah (push) seluruh kode proyek SkyLink ke repositori GitHub secara aman dan lancar. Sebelum melakukan rilis, ada beberapa hal penting terkait keamanan data dan ukuran file yang wajib kita perhatikan bersama.

---

## 1. Memastikan Keamanan Data Sebelum Upload
Sebelum mengunggah kode ke GitHub, kita harus memastikan bahwa berkas dokumentasi internal kelompok (seperti folder [Markdown/](./)) dan file konfigurasi yang berisi data sensitif (seperti `.env` atau kata sandi database) **tidak ikut ter-upload ke publik**. 

Kami sudah mengatur file [.gitignore](../.gitignore) di folder utama proyek untuk memblokir file-file sensitif tersebut secara otomatis. Jadi, saat kalian melakukan `git push`, file rahasia dan folder dokumentasi presentasi kita akan aman dan tetap berada di laptop masing-masing.

---

## 2. Cara 1: Mengunggah via Terminal (Git Bash / PowerShell)
Buka terminal di folder utama proyek (`SKYLINK`), lalu jalankan perintah berurutan berikut untuk menginisialisasi Git dan mengunggah kode ke GitHub:

```bash
git init
git add .
git commit -m "Initial Release: SkyLink Kelompok 5"
git branch -M main
git remote add origin https://github.com/<username-anda>/<nama-repo>.git
git push -u origin main
```
*(Catatan: Jangan lupa ganti `<username-anda>` dan `<nama-repo>` dengan alamat repositori GitHub yang sudah kalian buat).*

---

## 3. Cara 2: Mengunggah via Visual Studio Code (GUI)
Jika kalian lebih nyaman menggunakan antarmuka grafis di Visual Studio Code, silakan ikuti langkah-langkah praktis berikut:
1. Buka folder proyek SkyLink di dalam Visual Studio Code.
2. Klik ikon **Source Control** di menu samping kiri (atau tekan kombinasi tombol `Ctrl+Shift+G`).
3. Klik tombol **Initialize Repository**.
4. Di kolom pesan komit (*Message*), ketik teks pengantar: `Initial Release: SkyLink Kelompok 5`.
5. Klik ikon tanda centang (**Commit**) di bagian atas untuk menyimpan rekam jejak kode.
6. Klik tombol biru bertuliskan **Publish Branch**.
7. Pilih opsi **Publish to GitHub private repository** (atau *public repository*, tergantung instruksi pengumpulan dari dosen).
8. Jika VS Code meminta izin akses ke akun GitHub kalian, ikuti proses login di browser. Setelah itu, VS Code akan otomatis mengunggah seluruh kode proyek dengan aman.

---

## 4. Solusi Mengatasi Kendala Saat Upload ke GitHub

### A. Mengatasi Error File Terlalu Besar (Batas 100MB GitHub)
GitHub memiliki aturan batas ukuran maksimal 100MB per berkas. Jika proses upload gagal dengan pesan error `GH001: Large files detected`, biasanya penyebabnya adalah folder `node_modules`, folder `target`, atau file disk virtual Mikrotik (`.vdi`/`.iso`) sempat terikut.

Cara mengatasinya:
1. Pastikan folder `node_modules/`, `target/`, dan file `.vdi` sudah tertulis di dalam file [.gitignore](../.gitignore).
2. Jika file besar tersebut sudah terlanjur masuk ke dalam rekam jejak Git sebelumnya, bersihkan cache indeks Git dengan perintah berikut:
   ```bash
   git rm -r --cached .
   git add .
   git commit -m "Fix: Membersihkan cache file build dan VDI dari indeks Git"
   ```
3. **Menggunakan Git LFS (Opsional):** Jika dosen memang meminta kalian mengunggah file disk Mikrotik CHR (`.vdi`) ke GitHub, gunakan alat bantu Git LFS (*Large File Storage*):
   ```bash
   git lfs install
   git lfs track "*.vdi"
   git add .gitattributes
   git commit -m "Chore: Menambahkan konfigurasi Git LFS untuk file Mikrotik"
   ```

### B. Mengatasi Error Izin Akses (Permission Denied / 403)
Jika terminal menolak proses push karena masalah autentikasi:
* Pastikan kalian login menggunakan **Personal Access Token (PAT)** dari GitHub, bukan menggunakan password akun biasa (karena GitHub sudah tidak menerima autentikasi password biasa di terminal).
* Cara paling praktis adalah menggunakan GitHub CLI. Cukup ketik perintah berikut di terminal dan ikuti petunjuk loginnya:
  ```bash
  gh auth login
  ```

---

## 5. Pemeriksaan Akhir Kesiapan Repositori
Sebelum dikumpulkan, sistem SkyLink telah melewati pemeriksaan akhir dengan hasil sebagai berikut:
1. **Keamanan Kredensial:** Seluruh file rahasia (`.env`) sudah terblokir oleh [.gitignore](../.gitignore). Tidak ada kata sandi database atau token sensitif yang tertanam secara terbuka di dalam kode sumber.
2. **Ukuran File Sangat Ringan:** Karena folder dependensi (`node_modules/` dan `target/`) sudah dikecualikan, ukuran total proyek murni yang akan di-upload ke GitHub sangat kecil (di bawah 15 MB), sehingga proses upload akan berjalan cepat dan lancar tanpa hambatan jaringan.
3. **Privasi Dokumentasi:** Folder [Markdown/](./) yang berisi strategi presentasi kelompok tidak akan ikut ter-upload ke repositori publik, sehingga bahan presentasi dan jawaban pembelaan kode kalian tetap aman di dalam kelompok.
