/**
 * BACKEND PPDB TA 2027/2028 — UPT SMP Negeri Satap 5 Rumbia
 * Database: Google Sheets
 *
 * CARA PASANG:
 * 1. Buat Google Sheet baru di Google Drive sekolah (misalnya: "PPDB 2027-2028").
 * 2. Klik menu Ekstensi -> Apps Script.
 * 3. Hapus isi awal, lalu tempel seluruh kode ini dan tekan Simpan (Ctrl+S).
 * 4. Buka menu "Pengaturan Proyek" (ikon gerigi di kiri) -> "Properti Skrip" -> "Tambahkan properti skrip":
 *    - PANITIA_USER = (isi username panitia, misal: panitia)
 *    - PANITIA_PASS = (isi kata sandi rahasia panitia)
 *    (Atau jalankan fungsi `setupAwal()` sekali untuk membuat sheet header.)
 * 5. Klik "Terapkan" (Deploy) -> "Deployment baru" -> pilih jenis "Aplikasi web".
 *    - Jalankan sebagai: Saya (akun Google sekolah)
 *    - Yang memiliki akses: Siapa saja (Anyone)
 * 6. Salin URL Aplikasi Web (berakhiran /exec), lalu tempel ke variabel
 *    APPS_SCRIPT_URL di dalam file index.html.
 *
 * CATATAN: Jika nanti Anda mengubah file Kode.gs ini, buat versi deployment baru
 * (Terapkan -> Kelola deployment -> ikon pensil -> Versi: Versi baru -> Terapkan).
 */

const NAMA_SHEET = "Pendaftar";
const DURASI_SESI_DETIK = 6 * 60 * 60; // 6 jam

const HEADER_KOLOM = [
  "No. Pendaftaran",
  "Waktu Daftar",
  "Jalur",
  "Nama Lengkap",
  "NISN",
  "NIK",
  "Jenis Kelamin",
  "Tempat Lahir",
  "Tanggal Lahir",
  "Agama",
  "Anak ke",
  "Jumlah Saudara",
  "Tinggal Bersama",
  "No. HP/WA",
  "Alamat",
  "Sekolah Asal",
  "Status Sekolah",
  "NPSN Asal",
  "Tahun Lulus",
  "No. Ijazah/SKL",
  "Nama Ayah",
  "Pekerjaan Ayah",
  "Nama Ibu",
  "Pekerjaan Ibu",
  "Nama Wali",
  "Penghasilan",
  "Berkas Siap",
  "Timestamp ISO"
];

/**
 * Jalankan fungsi ini sekali dari editor Apps Script untuk menyiapkan sheet & header.
 */
function setupAwal() {
  const sheet = dapatkanSheet_();
  Logger.log("Sheet siap digunakan: " + sheet.getName());
}

function dapatkanSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(NAMA_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(NAMA_SHEET);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADER_KOLOM);
    const headerRange = sheet.getRange(1, 1, 1, HEADER_KOLOM.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#1f4f96");
    headerRange.setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function responJson_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatWaktuWita_(dateObj) {
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const strTgl = Utilities.formatDate(dateObj, "Asia/Makassar", "dd-MM-yyyy-HH:mm");
  const bagian = strTgl.split("-");
  const b = parseInt(bagian[1], 10) - 1;
  return parseInt(bagian[0], 10) + " " + bulan[b] + " " + bagian[2] + ", " + bagian[3];
}

function buatNomorReg_(sheet) {
  const lastRow = sheet.getLastRow();
  let maks = 0;
  if (lastRow > 1) {
    const nilai = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < nilai.length; i++) {
      const teks = String(nilai[i][0] || "");
      const m = teks.match(/PPDB-2027-(\d+)/);
      if (m) {
        const angka = parseInt(m[1], 10);
        if (angka > maks) maks = angka;
      }
    }
  }
  return "PPDB-2027-" + String(maks + 1).padStart(3, "0");
}

function cegahFormula_(teks) {
  const s = String(teks == null ? "" : teks).trim();
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function teksMurni_(teks) {
  const s = String(teks == null ? "" : teks).trim();
  return "'" + s;
}

function validasiToken_(token) {
  if (!token) return null;
  const cache = CacheService.getScriptCache();
  return cache.get("ppdb_sesi_" + token);
}

function ambilAkunPanitia_() {
  const props = PropertiesService.getScriptProperties();
  return {
    user: String(props.getProperty("PANITIA_USER") || "").trim(),
    pass: String(props.getProperty("PANITIA_PASS") || "").trim()
  };
}

function doGet() {
  return responJson_({
    ok: true,
    pesan: "Layanan PPDB TA 2027/2028 UPT SMP Negeri Satap 5 Rumbia aktif."
  });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = String(body.action || "");

    if (action === "daftar") {
      return tanganiDaftar_(body.data || {});
    }
    if (action === "login") {
      return tanganiLogin_(body.username, body.password);
    }
    if (action === "logout") {
      return tanganiLogout_(body.token);
    }
    if (action === "rekap") {
      return tanganiRekap_(body.token);
    }
    if (action === "hapus") {
      return tanganiHapus_(body.token, body.nomorReg);
    }

    return responJson_({ ok: false, pesan: "Aksi tidak dikenali." });
  } catch (err) {
    return responJson_({
      ok: false,
      pesan: "Terjadi gangguan pada server: " + String(err && err.message ? err.message : err)
    });
  }
}

function tanganiDaftar_(d) {
  const wajib = ["jalur", "nama", "nisn", "nik", "jk", "tempatLahir", "tanggalLahir", "agama", "noHp", "alamat", "asalSekolah", "tahunLulus", "namaAyah", "namaIbu"];
  for (let i = 0; i < wajib.length; i++) {
    if (!String(d[wajib[i]] || "").trim()) {
      return responJson_({ ok: false, pesan: "Data wajib belum lengkap: " + wajib[i] });
    }
  }

  const nisn = String(d.nisn).replace(/\D/g, "");
  const nik = String(d.nik).replace(/\D/g, "");
  if (nisn.length !== 10) {
    return responJson_({ ok: false, pesan: "NISN harus 10 digit angka." });
  }
  if (nik.length !== 16) {
    return responJson_({ ok: false, pesan: "NIK harus 16 digit angka." });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = dapatkanSheet_();
    const sekarang = new Date();
    const nomorReg = buatNomorReg_(sheet);
    const waktuDaftar = formatWaktuWita_(sekarang);
    const berkas = Array.isArray(d.berkas) ? d.berkas.join("; ") : String(d.berkas || "");

    const baris = [
      nomorReg,
      waktuDaftar,
      cegahFormula_(d.jalur),
      cegahFormula_(d.nama),
      teksMurni_(nisn),
      teksMurni_(nik),
      cegahFormula_(d.jk),
      cegahFormula_(d.tempatLahir),
      teksMurni_(d.tanggalLahir),
      cegahFormula_(d.agama),
      cegahFormula_(d.anakKe || ""),
      cegahFormula_(d.jumlahSaudara || ""),
      cegahFormula_(d.tinggalBersama || ""),
      teksMurni_(d.noHp),
      cegahFormula_(d.alamat),
      cegahFormula_(d.asalSekolah),
      cegahFormula_(d.statusSekolah || ""),
      d.npsnAsal ? teksMurni_(String(d.npsnAsal).replace(/\D/g, "")) : "",
      cegahFormula_(d.tahunLulus),
      cegahFormula_(d.noIjazah || ""),
      cegahFormula_(d.namaAyah),
      cegahFormula_(d.pekerjaanAyah || ""),
      cegahFormula_(d.namaIbu),
      cegahFormula_(d.pekerjaanIbu || ""),
      cegahFormula_(d.namaWali || ""),
      cegahFormula_(d.penghasilan || ""),
      cegahFormula_(berkas),
      sekarang.toISOString()
    ];

    sheet.appendRow(baris);
    return responJson_({
      ok: true,
      nomorReg: nomorReg,
      waktuDaftar: waktuDaftar,
      timestamp: sekarang.toISOString()
    });
  } finally {
    lock.releaseLock();
  }
}

function tanganiLogin_(username, password) {
  const akun = ambilAkunPanitia_();
  if (!akun.user || !akun.pass) {
    return responJson_({
      ok: false,
      pesan: "Akun panitia belum diatur di Properti Skrip (PANITIA_USER dan PANITIA_PASS)."
    });
  }

  const u = String(username || "").trim();
  const p = String(password || "");
  if (u !== akun.user || p !== akun.pass) {
    return responJson_({ ok: false, pesan: "Username atau kata sandi salah." });
  }

  const token = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "");
  CacheService.getScriptCache().put("ppdb_sesi_" + token, akun.user, DURASI_SESI_DETIK);

  return responJson_({
    ok: true,
    token: token,
    user: akun.user
  });
}

function tanganiLogout_(token) {
  if (token) {
    CacheService.getScriptCache().remove("ppdb_sesi_" + token);
  }
  return responJson_({ ok: true });
}

function tanganiRekap_(token) {
  const user = validasiToken_(token);
  if (!user) {
    return responJson_({
      ok: false,
      authError: true,
      pesan: "Sesi login sudah habis atau tidak valid. Silakan login kembali."
    });
  }

  const sheet = dapatkanSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return responJson_({ ok: true, data: [] });
  }

  const rows = sheet.getRange(2, 1, lastRow - 1, HEADER_KOLOM.length).getDisplayValues();
  const data = [];
  for (let i = rows.length - 1; i >= 0; i--) {
    const r = rows[i];
    if (!r[0]) continue;
    data.push({
      nomorReg: r[0],
      waktuDaftar: r[1],
      jalur: r[2],
      nama: r[3],
      nisn: String(r[4] || "").replace(/^'/, ""),
      nik: String(r[5] || "").replace(/^'/, ""),
      jk: r[6],
      tempatLahir: r[7],
      tanggalLahir: String(r[8] || "").replace(/^'/, ""),
      agama: r[9],
      anakKe: r[10],
      jumlahSaudara: r[11],
      tinggalBersama: r[12],
      noHp: String(r[13] || "").replace(/^'/, ""),
      alamat: r[14],
      asalSekolah: r[15],
      statusSekolah: r[16],
      npsnAsal: String(r[17] || "").replace(/^'/, ""),
      tahunLulus: r[18],
      noIjazah: r[19],
      namaAyah: r[20],
      pekerjaanAyah: r[21],
      namaIbu: r[22],
      pekerjaanIbu: r[23],
      namaWali: r[24],
      penghasilan: r[25],
      berkas: r[26] ? r[26].split("; ").filter(Boolean) : [],
      timestamp: r[27]
    });
  }

  return responJson_({ ok: true, data: data });
}

function tanganiHapus_(token, nomorReg) {
  const user = validasiToken_(token);
  if (!user) {
    return responJson_({
      ok: false,
      authError: true,
      pesan: "Sesi login sudah habis atau tidak valid. Silakan login kembali."
    });
  }

  const target = String(nomorReg || "").trim();
  if (!target) {
    return responJson_({ ok: false, pesan: "Nomor pendaftaran tidak boleh kosong." });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = dapatkanSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return responJson_({ ok: false, pesan: "Data tidak ditemukan." });
    }
    const nilai = sheet.getRange(2, 1, lastRow - 1, 1).getDisplayValues();
    for (let i = 0; i < nilai.length; i++) {
      if (String(nilai[i][0]).trim() === target) {
        sheet.deleteRow(i + 2);
        return responJson_({ ok: true });
      }
    }
    return responJson_({ ok: false, pesan: "Nomor pendaftaran tidak ditemukan." });
  } finally {
    lock.releaseLock();
  }
}
