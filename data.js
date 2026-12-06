/* =====================================================================
   DATA SITUS SEKOLAH - hanya file ini yang perlu Anda ubah.
   Hati-hati: jangan hapus tanda kutip ("), koma (,) dan kurung { }.
   ===================================================================== */

const SEKOLAH = {
  nama: "UPT SMP Negeri Satap 5 Rumbia",
  lokasi: "Desa Bontomanai, Kecamatan Rumbia, Kabupaten Jeneponto",
  berdiri: "28 Oktober 2007",
  sambutan: "Selamat datang di situs resmi UPT SMP Negeri Satap 5 Rumbia. Kami belajar bersama di Desa Bontomanai, Kecamatan Rumbia, Kabupaten Jeneponto, dan terus menyiapkan layanan yang lebih mudah bagi siswa, guru, dan orang tua.",
  // Kosongkan ("") jika belum ada; bagian yang kosong tidak ditampilkan.
  telepon: "",
  email: "",
  alamat: "Desa Bontomanai, Kecamatan Rumbia, Kabupaten Jeneponto, Sulawesi Selatan",
  peta: "https://www.google.com/maps/search/?api=1&query=UPT+SMP+Negeri+Satap+5+Rumbia"
};

/* Layanan digital. Isi "url" dengan alamat aplikasi; jika kosong, tampil "Segera hadir". */
const LAYANAN = [
  { nama: "SILIMA", ket: "Sistem Informasi dan Administrasi: persuratan, presensi guru dan siswa, serta transkrip nilai.", url: "https://smpn05rumbia-arch.github.io/silima/", untuk: "Guru dan tenaga kependidikan" },
  { nama: "MAEKI'", ket: "Manajemen Asesmen dan Kepanitiaan Terintegrasi.", url: "https://smpn05rumbia-arch.github.io/cbt_ujian_5rumbia/", untuk: "Siswa dan guru" },
  { nama: "Roster Pelajaran", ket: "Jadwal pelajaran kelas dan guru.", url: "https://smpn05rumbia-arch.github.io/aplikasi-roster/", untuk: "Siswa dan guru" },
  { nama: "Modul Ajar", ket: "Modul Ajar Mata Pelajaran.", url: "https://smpn05rumbia-arch.github.io/modul_ajar/", untuk: "guru" },
  { nama: "Ebook", ket: "Kumpulan buku elektronik sebagai sumber belajar alternatif.", url: "", untuk: "siswa" }
];

/* Pengumuman: tambahkan blok baru di PALING ATAS. Situs menampilkan 5 terbaru. */
const PENGUMUMAN = [
  { tanggal: "2026-12-05", judul: "Contoh: Pembagian rapor semester 1", isi: "Ganti teks ini dengan pengumuman Anda. Tulis tanggal, tempat, dan waktu secara jelas." },
  { tanggal: "2026-11-20", judul: "Contoh: Jadwal ujian semester", isi: "Ujian semester dimulai pada tanggal yang akan diumumkan oleh sekolah." }
];

/* Foto slide. Unggah gambar ke folder "foto" lalu tulis namanya di sini.
   Jika gambar belum ada, slide tampil sebagai latar warna dengan keterangan. */
const FOTO = [
  { file: "foto/gedung.jpg",  ket: "Gedung sekolah" },
  { file: "foto/upacara.jpg", ket: "Upacara bendera hari Senin" },
  { file: "foto/perpustakaan.jpg", ket: "Belajar bersama di Perpustakaan" }
];
