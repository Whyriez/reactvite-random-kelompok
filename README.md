# AcakTim

AcakTim menyediakan delapan alat untuk kelas, acara, dan tim. Seluruh pengacakan berlangsung di browser. Pengunjung tidak memerlukan akun.

## Menjalankan proyek

Gunakan Node.js 22.12+ atau 24 dan npm. Dari direktori proyek jalankan

```sh
npm ci
npm run dev
```

Untuk memeriksa dan membangun situs jalankan

```sh
npm test
npm run lint
npm run build
npm run preview
```

Publikasikan isi `dist/` di root domain. Atur hosting agar permintaan langsung ke `/admin` dan `/riwayat` mengembalikan `/index.html` dengan status 200. Jalankan situs publik melalui HTTPS agar akses papan klip berfungsi di browser yang mendukungnya.

## Alur penggunaan

- Pilih **ID** atau **EN** di bagian atas halaman. Bahasa awalnya Indonesia. Pilihan tersimpan di browser melalui `acakTim.language` dan berlaku juga untuk hasil terdahulu, teks yang disalin, serta ekspor. Nama peserta dan nama daftar tetap sesuai masukan pengguna.
- Generator di `/` menerima satu nama per baris, satu kolom spreadsheet, atau file TXT dan CSV UTF-8 hingga 2 MB. Untuk CSV, gunakan judul kolom `Nama`, `Nama Lengkap`, atau `Name`. Jika judul tidak dikenali, kolom pertama dibaca sebagai nama mulai dari baris pertama.
- Nama berulang tetap menjadi entri terpisah sampai pengguna memilih Hapus duplikat. Tambahkan inisial untuk membedakan peserta bernama sama. Roda memakai entri peserta untuk menentukan siapa yang sudah terpilih.
- Setelah roda berhenti, nama pemenang muncul dalam jendela besar. Pilih **Putar lagi** untuk melanjutkan atau tekan **Esc** untuk menutupnya. Klik nama terakhir di bawah roda untuk menampilkan pengumuman kembali tanpa mengubah hasil.
- Bagi Kelompok menggunakan pengacakan Fisher–Yates lalu membagikan peserta bergiliran. Jika ada 13 orang dan batasnya 4 orang per kelompok, hasilnya 4, 3, 3, dan 3. Opsi ketua menandai anggota pertama setiap kelompok.
- **Duel 1 vs 1** memasangkan lawan. Jika jumlah peserta ganjil, satu orang lolos tanpa lawan. **Acak Urutan** memberi setiap peserta nomor giliran.
- **Undi Hadiah** memilih pemenang dan cadangan sekaligus. Satu entri hanya bisa terpilih sekali dalam satu pengundian. Mengundi lagi memulai pengundian baru dari semua peserta aktif.
- **Bagi Tugas** menerima satu tugas per baris dan membagi peserta secara merata. Jika tugas lebih banyak, semua peserta mendapat tugas sebelum ada yang mendapat tugas kedua.
- **Acak Kursi** menyusun denah dengan 1–12 kursi per baris. Kursi kosong dapat diacak atau diletakkan di akhir. Pada layar kecil, geser denah ke samping atau cari nama di mode presentasi. PNG memuat seluruh denah.
- **Acak Angka** menghasilkan 1–1.000 bilangan bulat per pengacakan tanpa daftar peserta. Batas bawah dan batas atas ikut diundi. Pengguna bisa mengizinkan angka berulang dan mengurutkan hasil.
- Animasi mengikuti pengaturan pengurangan gerakan di perangkat. Pengguna bisa langsung menyalin atau mengekspor hasil saat animasi berlangsung.
- Di halaman Peserta (`/admin`), perubahan langsung memperbarui daftar kerja. Gunakan Simpan untuk membuat salinan terpisah, termasuk status kehadiran. Impor CSV hanya mengambil nama dan mengaktifkan semua peserta yang diimpor.
- Klik ikon layar presentasi di hasil untuk mencari peserta atau mengatur ukuran huruf. Hasil juga dapat disalin, disimpan sebagai PNG atau CSV, dan dicetak. Untuk daftar yang terlalu panjang untuk gambar, gunakan CSV atau Cetak.
- Halaman Riwayat di `/riwayat` menampilkan hingga 20 hasil terbaru. Setiap putaran roda mencatat susunan pemenang hingga putaran tersebut.

## Data lokal

Halaman Peserta terbuka untuk semua pengunjung dan hanya mengelola data di browser masing-masing. Tidak ada panel pengelola situs, basis data terpusat, atau sinkronisasi perangkat. Aplikasi mempertahankan kunci lama `dataAnggota` berisi entri `{ id, name, status }`. Salinan daftar, riwayat, dan tema memakai `acakTim.lists`, `acakTim.history`, dan `acakTim.theme`.

Di komputer bersama, hapus daftar kerja, salinan daftar, dan riwayat setelah selesai. Penghapusan daftar kerja saja tidak menghapus hasil terdahulu. Jika penyimpanan lokal diblokir atau penuh, unduh data sebelum meninggalkan halaman.

## Memasang iklan

Salin `.env.example` menjadi `.env.local` untuk pengembangan atau atur variabel di layanan build. Semua variabel `VITE_*` menjadi bagian publik dari aplikasi. Jangan sertakan kata sandi, token, atau kunci privat. Setelah mengubah variabel, mulai ulang server lokal atau build dan publikasikan ulang situs.

Satu slot berlabel **Iklan** muncul di bawah hasil generator, sebelum pertanyaan umum. Tanpa konfigurasi yang lengkap, slot tidak tampil dan skrip iklan tidak dimuat. Konfigurasi AdSense yang valid diprioritaskan bila kedua opsi terisi.

### Opsi 1 — Google AdSense

Gunakan [unit iklan display responsif](https://support.google.com/adsense/answer/9274025) dari akun penerbit. Isi dua variabel berikut dengan nilai dari kode unit.

| Variabel | Nilai |
| --- | --- |
| `VITE_ADSENSE_CLIENT` | Nilai `data-ad-client`, berupa `ca-pub-` diikuti 16 digit |
| `VITE_ADSENSE_SLOT` | ID angka dari `data-ad-slot` |

Komponen `src/components/AdSlot.jsx` meminta format horizontal. Lihat [panduan parameter responsif](https://support.google.com/adsense/answer/9183460) untuk format lain. Kode ini tidak mendaftarkan situs atau menjamin penayangan. Selesaikan konfigurasi akun, verifikasi situs, pengaturan privasi dan persetujuan pengunjung yang sesuai dengan penggunaan situs. Jika akun menyediakan file `ads.txt`, letakkan file milik penerbit di `public/ads.txt` sebelum build.

### Opsi 2 — Banner sponsor langsung

Letakkan gambar sponsor di `public/`. Contoh konfigurasi di bawah memakai nama dan alamat ilustratif. Ganti semuanya dengan materi sponsor sendiri.

```dotenv
VITE_SPONSOR_IMAGE=/sponsor.webp
VITE_SPONSOR_URL=https://example.org/
VITE_SPONSOR_NAME="Nama sponsor dan keterangan singkat"
```

Gambar menyesuaikan lebar layar dan membuka tautan HTTPS di tab baru. Klik tidak dilacak oleh aplikasi.
