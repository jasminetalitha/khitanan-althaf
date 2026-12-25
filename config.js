/* =====================================================================
   ISI DATA UNDANGAN DI SINI
   Cukup ubah tulisan di antara tanda kutip "...", lalu simpan.
   Yang masih kosong ("") akan tampil sebagai kotak kuning putus-putus
   di undangan, supaya tidak ada yang terlewat sebelum disebar.
   ===================================================================== */
const UNDANGAN = {

  /* ---------- WAKTU ---------- */
  tanggal: "2026-12-31",      // format: tahun-bulan-tanggal
  jamMulai: "18:00",
  jamSelesai: "",             // contoh: "21:00" (kosong = "sampai selesai")
  zona: "WIB",                // WIB, WITA, atau WIT

  /* ---------- TEMPAT ---------- */
  namaTempat: "Rumah Bapak Rachmat Rianto",
  alamat: "Rawa Bebek",       // nanti bisa diganti alamat lengkap

  // Google Maps > cari lokasi > Bagikan > Sematkan peta > Salin HTML.
  // Tempel seluruh kodenya di antara tanda ` ` di bawah ini.
  mapsEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!4v1798211847709!6m8!1m7!1s2qLe834Bk6TTkkFj0DjkMA!2m2!1d-6.215126512013573!2d106.9680482866435!3f87.30963524729671!4f-16.53462446547418!5f0.7820865974627469" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`,

  // Google Maps > Bagikan > Salin link. Tombol "Buka Google Maps" baru
  // muncul setelah link ini diisi.
  mapsLink: "https://maps.app.goo.gl/6sL1jNxRrJnz4R2n9",               // contoh: "https://maps.app.goo.gl/xxxx"

  /* ---------- TITIP HADIAH (BCA) ---------- */
  nomorRekening: "412.00.14302",          // contoh: "1234567890"
  namaRekening: "Rachmat Rianto",           // contoh: "NAMA PEMILIK REKENING"

  /* ---------- KONFIRMASI KEHADIRAN (WHATSAPP) ---------- */
  tampilkanRSVP: true,        // ganti ke false kalau tidak dipakai
  nomorWhatsApp: "6281388917709",

  /* ---------- MUSIK ---------- */
  // Taruh file mp3 di folder ini, lalu tulis namanya. Kosong = tanpa musik.
  musik: "musik.mp3",

  /* ---------- GALERI ---------- */
  // Taruh foto di folder "foto", lalu tambah barisnya di sini.
  galeri: [
    { file: "foto/galeri-1.jpg", keterangan: "Althaf dan sertifikat khitannya" },
    { file: "foto/galeri-2.jpg", keterangan: "Foto bersama setelah khitan" },
  ],
};

/* =====================================================================
   NAMA TAMU
   Tambahkan ?to=Nama di belakang link undangan. Contoh:
   https://namakamu.github.io/undangan/?to=Bapak+Ahmad+dan+Keluarga
   ===================================================================== */
