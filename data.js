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

/* VISI, MISI, dan TUJUAN sekolah.
   Tulis di antara tanda kutip, satu baris untuk satu butir, akhiri dengan koma.
   Selama masih kosong, bagian ini tidak tampil di laman. */
const VISI = "Menjadi sekolah yang nyaman, berprestasi, dan berkarakter, serta berperan aktif dalam pelestarian lingkungan dan budaya lokal Rumbia.";

const PENJELASAN_VISI = [
  "“Nyaman” mencerminkan lingkungan yang aman dan sejuk untuk belajar.",
  "“Berprestasi” mengacu pada pencapaian akademik dan non-akademik.",
  "“Berkarakter” menekankan pada nilai moral. Budaya dan lingkungan lokal menjadi identitas sekolah."
];

const MOTO = "Bersama berkarya, menginspirasi, dan memajukan pendidikan";

const MISI = [
  "Mewujudkan suasana sekolah yang sejuk, tertib, dan ramah anak melalui penerapan tata tertib yang konsisten dan kegiatan pembiasaan positif.",
  "Meningkatkan prestasi belajar peserta didik melalui pelaksanaan pembelajaran yang aktif, inovatif, dan berbasis teknologi.",
  "Menanamkan pendidikan karakter melalui kegiatan keagamaan, upacara, pramuka, dan pembinaan rutin.",
  "Mengembangkan potensi siswa di bidang akademik dan non-akademik, seperti OSN, olahraga, seni, dan literasi.",
  "Melibatkan siswa dalam kegiatan peduli lingkungan, seperti program Jumat Bersih, penghijauan sekolah, dan pengelolaan sampah.",
  "Mempromosikan budaya lokal Rumbia melalui pentas seni, pelajaran muatan lokal, dan kunjungan edukatif.",
  "Menjalin kerja sama dengan orang tua dan masyarakat untuk mendukung pendidikan yang efektif dan berkelanjutan."
];

const TUJUAN = [
  "Meningkatkan jumlah siswa yang lulus dengan nilai rata-rata minimal 80 pada mata pelajaran utama.",
  "Menyediakan minimal 2 ekstrakurikuler unggulan yang aktif dan berprestasi setiap tahun.",
  "Menumbuhkan kebiasaan hidup bersih dan peduli lingkungan kepada 100% siswa melalui program kebersihan kelas dan lingkungan.",
  "Mengurangi angka pelanggaran tata tertib siswa sebesar 30% dalam waktu dua tahun.",
  "Meningkatkan partisipasi siswa dalam kegiatan seni dan budaya lokal hingga minimal 75% dari jumlah peserta didik.",
  "Menjalin kemitraan aktif dengan minimal 3 instansi/lembaga lokal setiap tahun untuk pengembangan sekolah.",
  "Mewujudkan sekolah yang nyaman dengan minimal 80% respon positif dari guru, siswa, dan orang tua melalui survei tahunan."
];

/* Layanan digital. Isi "url" dengan alamat aplikasi; jika kosong, tampil "tunggumi, sabarki". */
const LAYANAN = [
  { nama: "SILIMA", ket: "Sistem Informasi dan Administrasi: persuratan, presensi guru dan siswa, serta transkrip nilai.", url: "https://smpn05rumbia-arch.github.io/silima/", untuk: "Guru dan tenaga kependidikan" },
  { nama: "MAPPATABE'", ket: "Manajemen Perangkat Pembelajaran dan Asesmen Berbasis Elektronik.", url: "https://smpn05rumbia-arch.github.io/cbt_ujian_5rumbia/", untuk: "Siswa dan guru" },
  { nama: "LONTARA", ket: "Layanan Online Data dan Rapor Siswa.", url: "https://smpn05rumbia-arch.github.io/eraport/", untuk: "guru" },
  { nama: "Modul Ajar", ket: "Modul Ajar Mata Pelajaran.", url: "https://smpn05rumbia-arch.github.io/modul_ajar/", untuk: "guru" },
  { nama: "eRaport", ket: "Alternatif Eraport Online.", url: "https://smp5rumbiajpt.raportku.com/", untuk: "guru" },
  { nama: "Ebook", ket: "Kumpulan buku elektronik sebagai sumber belajar alternatif.", url: "", untuk: "siswa" }
];

/* Unduhan. Isi "url" dengan link Google Drive; jika kosong, tampil "Segera hadir".
   Untuk menambah berkas, salin satu baris { ... } lalu ubah isinya. */
const UNDUHAN = [
  { nama: "Aplikasi MAPPATABE'", ket: "Aplikasi ujian online untuk HP Android.", url: "https://drive.google.com/file/d/1iIxmfJWDDvB05de7ctGDhQraouwGKnjj/view?usp=sharing", untuk: "Siswa" },
  { nama: "Dokumen Sekolah", ket: "Dokumen resmi sekolah (PDF).", url: "https://drive.google.com/file/d/1e6kn3mkwGNwusJu9fEFRaqBOTXR3T_Jk/view?usp=sharing", untuk: "" }
];

/* Langkah pemasangan di samping daftar unduhan. */
const CARA_PASANG = [
  "Tekan Unduh, lalu tunggu sampai selesai.",
  "Buka file yang terunduh. Jika diminta, izinkan pemasangan dari sumber ini.",
  "Tekan Instal. Jika Play Protect memberi peringatan, buka detailnya lalu pilih tetap instal.",
  "Buka aplikasinya dan pastikan halaman MAPPATABE' tampil sebelum hari ujian."
];

/* Pengumuman: tambahkan blok baru di PALING ATAS. Situs menampilkan 5 terbaru. */
const PENGUMUMAN = [
  { tanggal: "2026-12-05", judul: "Pembagian rapor semester 1", isi: "Ganti teks ini dengan pengumuman Anda. Tulis tanggal, tempat, dan waktu secara jelas." },
  { tanggal: "2026-11-20", judul: "Jadwal ujian semester", isi: "Ujian semester dimulai pada tanggal yang akan diumumkan oleh sekolah." }
];

/* BANK FOTO
   Cara termudah: unggah foto ke folder "foto" di GitHub. Laman menampilkannya
   sendiri di slide dan album, TANPA mengubah file ini (tunggu beberapa menit).

   - Keterangan diambil dari nama file: "Upacara hari Senin.jpg"
   - Tanggal di depan nama membuat foto terbaru tampil lebih dulu di album:
     "2027-01-11 Upacara hari Senin.jpg"
   - Folder menjadi kelompok di album: foto/Pramuka/Tali temali.jpg
   - Semua foto mengantre: yang di bawah naik satu per satu ke foto utama.
   - Kecilkan foto dulu (lebar 1600 piksel, di bawah 500 KB) agar laman ringan. */
const REPO_FOTO = "smpn05rumbia-arch/smpn05rumbia-arch.github.io";

/* Lama setiap foto tampil, dalam detik (paling cepat 3). */
const DETIK_SLIDE = 10;

/* Foto yang diatur manual (opsional).
   Lima foto pertama di sini tampil lebih dulu saat laman dibuka.
   posisi : bagian foto yang diutamakan, "atas", "tengah", atau "bawah" */
const FOTO = [
  { file: "foto/gerbang.jpg", ket: "UPT SMP Negeri Satap 5 Rumbia", posisi: "tengah" },
  { file: "foto/lapangan.jpg", ket: "Lapangan Olahraga", posisi: "tengah" },
  { file: "foto/asesmen.jpg", ket: "Pengawasan Asesmen", posisi: "bawah" },
  { file: "foto/pramuka.jpg", ket: "Kegiatan Pramuka", posisi: "atas" },
  { file: "foto/perpustakaan.jpg", ket: "Belajar bersama di Perpustakaan", posisi: "bawah" }
];
