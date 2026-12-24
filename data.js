/* =====================================================================
   DATA SITUS SEKOLAH - hanya file ini yang perlu Anda ubah.
   Hati-hati: jangan hapus tanda kutip ("), koma (,) dan kurung { }.
   ===================================================================== */

const SEKOLAH = {
  nama: "UPT SMP Negeri Satap 5 Rumbia",
  lokasi: "Desa Bontomanai, Kecamatan Rumbia, Kabupaten Jeneponto",
  berdiri: "28 Oktober 2007",
  kepsek: "SUDIRMAN P, S.Pd.I., M.Pd.",
  fotoKepsek: "foto/kepsek.jpg",
  sambutan: `Assalamu’alaikum Warahmatullahi Wabarakatuh. Selamat datang di situs resmi UPT SMP Negeri Satap 5 Rumbia, Desa Bontomanai, Kecamatan Rumbia, Kabupaten Jeneponto.

Kehadiran portal digital ini merupakan langkah nyata kami dalam menghadirkan layanan pendidikan yang lebih terbuka, tertib, dan mudah diakses oleh seluruh warga sekolah. Sejak berdiri pada tahun 2007, sekolah ini terus berbenah agar kualitas pembelajaran dan tata kelola administrasi berjalan selaras dengan perkembangan zaman.

Kepada seluruh peserta didik, kami berharap kalian tidak pernah padam semangatnya dalam menuntut ilmu, menjaga kejujuran dan kerendahan hati, serta berani bermimpi besar untuk meraih masa depan yang membanggakan bagi keluarga dan daerah. Kepada Bapak dan Ibu guru, mari terus berinovasi, mengajar dengan ketulusan hati, dan menjadi teladan yang menginspirasi dalam setiap langkah pembelajaran.

Kami juga menaruh harapan besar kepada seluruh orang tua dan wali murid agar senantiasa mendampingi, mendoakan, serta menjalin komunikasi yang erat bersama pihak sekolah. Dengan sinergi yang kuat antara sekolah, siswa, guru, dan orang tua, kita dapat mewujudkan pendidikan yang bermutu dan melahirkan generasi penerus yang berilmu, berakhlak mulia, serta berdaya saing.`,
  // Kosongkan ("") jika belum ada; bagian yang kosong tidak ditampilkan.
  WA: "085242012103",
  instagram: "https://www.instagram.com/upt_smpn5rumbia",
  tiktok: "https://www.tiktok.com/@uptsmpn5rumbia?_r=1&_t=ZS-9C6VeDTGENO",
  email: "smpn.05.rumbia@gmail.com",
  alamat: "Desa Bontomanai, Kecamatan Rumbia, Kabupaten Jeneponto, Sulawesi Selatan",
  peta: "https://www.google.com/maps/search/?api=1&query=UPT+SMP+Negeri+Satap+5+Rumbia"
};

/* Layanan digital. Isi "url" dengan alamat aplikasi; jika kosong, tampil "tunggumi, sabarki". */
const LAYANAN = [
  { nama: "SILIMA", ket: "Sistem Informasi dan Administrasi: persuratan, presensi guru dan siswa, serta transkrip nilai.", url: "https://smpn05rumbia-arch.github.io/silima/", untuk: "Guru dan tenaga kependidikan" },
  { nama: "MATABE'", ket: "Manajemen Asesmen Terintegrasi Berbasis Elektronik.", url: "https://smpn05rumbia-arch.github.io/cbt_ujian_5rumbia/", untuk: "Siswa dan guru" },
  { nama: "LONTARA", ket: "Layanan Online Data dan Rapor Siswa.", url: "https://smpn05rumbia-arch.github.io/eraport/", untuk: "guru" },
  { nama: "Modul Ajar", ket: "Modul Ajar Mata Pelajaran.", url: "https://smpn05rumbia-arch.github.io/modul_ajar/", untuk: "guru" },
  { nama: "eRaport", ket: "ALternatif Eraport Online.", url: "https://smp5rumbiajpt.raportku.com/", untuk: "guru" },
  { nama: "Ebook", ket: "Kumpulan buku elektronik sebagai sumber belajar alternatif.", url: "", untuk: "siswa" }
];

/* Unduhan. Isi "url" dengan link Google Drive; jika kosong, tampil "Segera hadir".
   Untuk menambah berkas, salin satu baris { ... } lalu ubah isinya. */
const UNDUHAN = [
  { nama: "Aplikasi MATABE'", ket: "Aplikasi ujian online untuk HP Android.", url: "https://drive.google.com/file/d/1iIxmfJWDDvB05de7ctGDhQraouwGKnjj/view?usp=sharing", untuk: "Siswa" }
];

/* Langkah pemasangan di samping daftar unduhan. */
const CARA_PASANG = [
  "Tekan Unduh, lalu tunggu sampai selesai.",
  "Buka file yang terunduh. Jika diminta, izinkan pemasangan dari sumber ini.",
  "Tekan Instal. Jika Play Protect memberi peringatan, buka detailnya lalu pilih tetap instal.",
  "Buka aplikasinya dan pastikan halaman MATABE' tampil sebelum hari ujian."
];

/* Pengumuman: tambahkan blok baru di PALING ATAS. Situs menampilkan 5 terbaru. */
const PENGUMUMAN = [
  { tanggal: "2026-12-05", judul: "Pembagian rapor semester 1", isi: "Ganti teks ini dengan pengumuman Anda. Tulis tanggal, tempat, dan waktu secara jelas." },
  { tanggal: "2026-11-20", judul: "Jadwal ujian semester", isi: "Ujian semester dimulai pada tanggal yang akan diumumkan oleh sekolah." }
];

/* Foto slide. Unggah gambar ke folder "foto" lalu tulis namanya di sini.
   Jika gambar belum ada, slide tampil sebagai latar warna dengan keterangan. */
const FOTO = [
  { file: "foto/gerbang.jpg", ket: "UPT SMP Negeri Satap 5 Rumbia" },
  { file: "foto/lapangan.jpg", ket: "Lapangan Olahraga" },
  { file: "foto/asesmen.jpg", ket: "Pengawasan Asesmen" },
  { file: "foto/pramuka.jpg", ket: "Kegiatan Pramuka" },
  { file: "foto/perpustakaan.jpg", ket: "Belajar bersama di Perpustakaan" }
];
