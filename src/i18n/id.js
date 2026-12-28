export default {
  locale: "id-ID",
  titles: {
    "/": "Generator Kelompok Acak dan Roda Undian",
    "/admin": "Kelola Peserta",
    "/riwayat": "Riwayat Pengacakan"
  },
  description: "Bagi kelompok secara acak dan seimbang, pilih ketua, putar roda undian, susun duel 1 vs 1, dan acak urutan. Impor peserta dan unduh hasil tanpa akun.",

  skip: "Langsung ke konten",
  navigation: "Navigasi utama",
  language: "Bahasa",
  generator: "Generator",
  participants: "Peserta",
  history: "Riwayat",
  guide: "Panduan",
  privacy: "Privasi",
  light: "Mode terang",
  dark: "Mode gelap",
  ad: "Iklan",
  storageError: "Penyimpanan browser bermasalah. Unduh salinan data penting sebelum menutup halaman.",
  dismiss: "Tutup pesan",
  close: "Tutup",
  cancel: "Batal",
  save: "Simpan",
  remove: "Hapus",
  edit: "Edit",

  guideContent: [
    [
      "1. Siapkan daftar peserta",
      "Ketik satu nama per baris, tempel satu kolom dari spreadsheet, atau impor file TXT atau CSV. Untuk CSV, gunakan judul kolom “Nama” atau letakkan nama di kolom pertama."
    ],
    [
      "2. Pilih alat",
      "Bagi Kelompok membagi peserta secara merata. Roda Undian memilih pemenang. Duel memasangkan lawan secara acak. Acak Urutan cocok untuk giliran presentasi."
    ],
    [
      "3. Simpan dan bagikan",
      "Salin hasil ke chat, unduh gambar atau CSV, atau cetak. Buka Riwayat untuk melihat 20 hasil terakhir di browser ini."
    ],
    [
      "Sering memakai kelompok yang sama?",
      "Di halaman Peserta, simpan salinan daftar dengan nama kelas atau tim. Matikan peserta yang absen untuk mengecualikannya dari pengacakan."
    ]
  ],

  privacyContent: [
    [
      "Data di browser",
      "AcakTim memproses daftar peserta dan hasil pengacakan di perangkat ini. Daftar kerja, salinan daftar, riwayat, bahasa, dan tema disimpan di penyimpanan lokal browser. Tidak ada sinkronisasi antarperangkat."
    ],
    [
      "Perangkat bersama",
      "Pengguna lain di profil browser yang sama dapat melihat data tersebut. Hapus daftar kerja dan salinannya di Peserta, lalu kosongkan Riwayat setelah selesai. Menghapus data situs di browser juga menghapus semuanya."
    ]
  ],
  adsHeading: "Iklan",
  adsNote: "Jika iklan diaktifkan, penyedia iklan dapat menggunakan cookie dan memproses informasi perangkat untuk penayangan serta pengukuran. Lihat ",
  google: "keterangan Google",

  hero: "Generator",
  heroAccent: "Acak",
  tagline: "Bagi kelompok, undi nama, dan acak urutan dalam sekali klik.",
  chooseMode: "Pilih alat",
  modes: {
    "teams": "Bagi Kelompok",
    "picker": "Roda Undian",
    "versus": "Duel 1 vs 1",
    "order": "Acak Urutan"
  },
  missingOne: "Masukkan setidaknya satu nama.",
  missingTwo: "Masukkan setidaknya dua nama.",
  emptyTitle: "Hasil pengacakan",
  emptyHint: "Hasil akan muncul di sini setelah kamu mengacak.",

  faqTitle: "Pertanyaan umum",
  faq: [
    [
      "Bagaimana cara membagi kelompok secara merata?",
      "Pilih jumlah kelompok atau batas anggota per grup. AcakTim mengacak semua nama lalu membaginya bergiliran. Misalnya, 14 peserta dalam 4 kelompok akan terbagi menjadi 4, 4, 3, dan 3 orang. Jika pilihan ketua aktif, anggota pertama setiap kelompok menjadi ketua."
    ],
    [
      "Bisakah saya menggunakan daftar dari Excel?",
      "Salin satu kolom nama tanpa judul dan tempel ke Daftar Peserta. Kamu juga bisa menyimpan spreadsheet sebagai CSV lalu memilih Impor file. Gunakan judul kolom “Nama” agar kolom yang tepat terbaca."
    ],
    [
      "Bagaimana kalau ada peserta yang absen?",
      "Buka Peserta dan nonaktifkan nama yang absen. Mereka tidak akan ikut diacak sampai kamu mengaktifkannya kembali. Simpan salinan daftar jika kamu sering berganti kelas."
    ],
    [
      "Apakah hasil bisa dibagikan?",
      "Gunakan Salin untuk membagikan teks melalui chat, PNG untuk gambar, atau CSV untuk spreadsheet. Pilih Cetak jika ingin menyimpan sebagai PDF melalui browser. Hasil juga tersedia di Riwayat pada browser ini."
    ]
  ],

  listTitle: "Daftar Peserta",
  sample: "Isi contoh",
  sampleConfirm: "Gunakan nama contoh?",
  clearConfirm: "Hapus peserta aktif?",
  clear: "Hapus",
  clearActive: "Hapus peserta aktif",
  sampleMessage: (n, total) => `${n} nama aktif akan diganti dengan ${total} nama contoh.`,
  clearMessage: n => `${n} nama aktif akan dihapus dari daftar kerja.`,
  namesLabel: "Nama peserta, satu per baris",
  namesPlaceholder: "Ketik atau tempel nama, satu per baris…",
  duplicates: n => `${n} nama berulang`,
  removeDuplicates: "Hapus duplikat",
  inactiveLink: n => `${n} peserta tidak aktif · Kelola di Peserta`,

  settings: "Pengaturan",
  splitBy: "Bagi berdasarkan",
  groupCount: "Jumlah kelompok",
  groupSize: "Anggota per grup",
  maxSize: "Maks. anggota per grup",
  minus: "Kurangi",
  plus: "Tambah",
  selectLeaders: "Pilih ketua otomatis",
  summary: (count, low, high) => `${count} kelompok · ${low === high ? low : low + "–" + high} orang per kelompok`,
  invalidCount: "Jumlah kelompok tidak valid.",
  pairHeading: "Pasangkan lawan",
  orderHeading: "Tentukan giliran",
  pairHint: "Setiap peserta mendapat satu lawan. Jika jumlahnya ganjil, satu orang lolos tanpa lawan.",
  orderHint: "Susun semua nama secara acak dari pertama sampai terakhir. Cocok untuk giliran presentasi dan antrean.",
  pairs: (n, odd) => `${n} duel${odd ? " · 1 lolos tanpa lawan" : ""}`,
  turns: n => `${n} giliran`,
  makeTeams: "Acak Kelompok",
  makePairs: "Acak Duel",
  shuffle: "Acak Urutan",

  restart: "Mulai ulang",
  spinning: "Sedang berputar…",
  winner: "Terpilih",
  ready: n => `${n} peserta siap diundi`,
  wheelEmpty: "Masukkan nama lalu putar roda",
  noRepeat: "Tanpa pengulangan",
  drawAgain: "Ulangi Undian",
  spin: "Putar Roda",
  spinBusy: "Memutar…",

  chooseFile: "Pilih file CSV atau TXT",
  fileType: "Pilih file CSV atau TXT.",
  fileSize: "Ukuran file melebihi 2 MB.",
  fileQuotes: "Tanda kutip di file CSV tidak berpasangan.",
  emptyFile: "File tidak berisi nama peserta.",
  readError: "File tidak dapat dibaca.",
  imported: n => `${n} nama ditambahkan.`,
  importHint: "Tambahkan nama dari CSV atau TXT",
  importBusy: "Mengimpor…",
  importFile: "Impor file",

  myLists: "Daftar saya",
  openList: "Buka daftar",
  saveList: "Simpan daftar",
  saved: "Daftar disimpan di browser ini.",
  listName: "Nama daftar",
  listExample: "Misalnya Kelas XI IPA 1",
  nameTaken: "Nama ini sudah dipakai. Masukkan nama lain.",
  copyHint: n => `Salinan berisi ${n} peserta, termasuk yang tidak aktif. Perubahan berikutnya hanya berlaku pada daftar kerja.`,
  opened: title => `Daftar “${title}” dibuka.`,
  openConfirm: title => `Buka “${title}”?`,
  openMessage: "Daftar kerja saat ini akan diganti. Salinan tersimpan tetap tersedia.",
  deleteList: "Hapus salinan?",
  deleteListMessage: title => `Salinan “${title}” akan dihapus. Daftar kerja tidak berubah.`,
  savedLists: "Daftar tersimpan",
  noLists: "Belum ada salinan. Isi nama peserta lalu simpan daftar di halaman Peserta.",
  count: n => `${n} peserta`,

  manage: "Kelola",
  manageHint: "Atur kehadiran dan simpan daftar untuk dipakai lagi.",
  toGenerator: "Ke generator",
  addParticipants: "Tambah peserta",
  added: n => `${n} peserta ditambahkan.`,
  newNames: "Nama peserta baru",
  add: "Tambah",
  listHint: "Simpan salinan daftar kerja agar bisa berganti kelas atau tim di browser ini.",
  currentList: "Daftar kerja",
  activeCount: (n, total) => `${n} / ${total} aktif`,
  searchParticipants: "Cari peserta",
  search: "Cari…",
  status: "Status peserta",
  all: "Semua",
  active: "Aktif",
  inactive: "Tidak aktif",
  dupHint: n => `Ada ${n} nama berulang. Edit nama jika perlu dibedakan.`,
  attendance: "Kehadiran",
  noMatch: "Tidak ada yang cocok",
  noParticipants: "Belum ada peserta",
  resetSearch: "Reset pencarian",
  addHint: "Tambahkan nama atau impor file CSV atau TXT.",
  deactivate: "Nonaktifkan semua",
  activate: "Aktifkan semua",
  clearAll: "Hapus semua",
  editName: "Edit nama peserta",
  participantName: "Nama peserta",
  deleteParticipant: "Hapus peserta?",
  clearWorking: "Kosongkan daftar kerja?",
  removeMessage: name => `“${name}” akan dihapus dari daftar kerja.`,
  clearWorkingMessage: n => `Semua ${n} peserta akan dihapus. Salinan tersimpan dan riwayat tetap tersedia.`,
  rosterHeaders: [
    "Nama",
    "Status"
  ],
  rosterFile: "peserta-acaktim.csv",

  historyHeading: [
    "Riwayat",
    "Pengacakan"
  ],
  historyHint: "20 hasil terakhir tersimpan di browser ini.",
  clearHistory: "Kosongkan riwayat",
  clearHistoryConfirm: "Kosongkan riwayat?",
  deleteResult: "Hapus hasil?",
  deleteResultMessage: "Hasil ini akan dihapus dari riwayat.",
  clearHistoryMessage: "Seluruh hasil di browser ini akan dihapus. Daftar peserta tetap tersimpan.",
  emptyHistory: "Belum ada riwayat",
  historyHelp: "Setelah kamu menggunakan generator, hasilnya akan muncul di sini.",
  openGenerator: "Buka generator",
  selected: n => `${n} terpilih`,
  deleteEntry: mode => `Hapus hasil ${mode}`,

  groupTitle: n => `Kelompok ${n}`,
  matchTitle: n => `Duel ${n}`,
  bye: "Lolos tanpa lawan",
  winners: () => "Pemenang",
  order: "Urutan",
  people: n => `${n} orang`,
  leader: "Ketua",
  noName: "Nama tidak ditemukan.",
  presentation: "Mode presentasi",
  searchResults: "Cari nama di hasil",
  searchName: "Cari nama…",
  smaller: "Perkecil teks",
  bigger: "Perbesar teks",
  copied: "Hasil disalin.",
  imageError: "Gambar tidak dapat dibuat. Gunakan CSV atau Cetak untuk daftar panjang.",
  results: "Hasil Pengacakan",
  drawResults: "Hasil Undian",
  again: "Acak lagi",
  copy: "Salin",
  processing: "Memproses…",
  print: "Cetak",
  copyTitle: "Salin hasil",
  copyHintManual: "Salin teks berikut secara manual karena browser membatasi akses papan klip.",
  resultText: "Teks hasil",
  resultHeaders: [
    "Bagian",
    "Nomor",
    "Nama",
    "Peran"
  ],
  resultFile: "hasil-acaktim",
};
