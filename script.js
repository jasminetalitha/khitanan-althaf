(() => {
  const U = UNDANGAN;
  const $ = (id) => document.getElementById(id);
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Isi teks, atau tampilkan penanda kuning kalau datanya masih kosong
  const isi = (id, nilai, penanda) => {
    const el = $(id);
    el.textContent = nilai || penanda;
    el.classList.toggle('belum', !nilai);
  };
  let waktuPesan;
  const pesan = (teks) => {
    $('pesan').textContent = teks;
    $('pesan').classList.add('ada');
    clearTimeout(waktuPesan);
    waktuPesan = setTimeout(() => $('pesan').classList.remove('ada'), 2600);
  };

  /* ---------- Nama tamu ---------- */
  const tamu = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 80);
  if (tamu) { $('namaTamu').textContent = tamu; $('fNama').value = tamu; }

  /* ---------- Sampul dan musik ---------- */
  const sampul = $('sampul'), utama = $('isi'), tm = $('tombolMusik');
  document.body.classList.add('terkunci');
  utama.inert = true;
  const lagu = U.musik ? new Audio(U.musik) : null;
  const statusMusik = () => {
    tm.setAttribute('aria-pressed', String(!lagu.paused));
    tm.setAttribute('aria-label', lagu.paused ? 'Putar musik' : 'Matikan musik');
  };
  if (lagu) {
    lagu.loop = true;
    lagu.addEventListener('play', statusMusik);
    lagu.addEventListener('pause', statusMusik);
    // Berhenti saat tamu pindah aplikasi, lanjut lagi saat kembali
    let lanjut = false;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { lanjut = !lagu.paused; lagu.pause(); }
      else if (lanjut) lagu.play().catch(() => {});
    });
    tm.addEventListener('click', () => lagu.paused ? lagu.play().catch(() => pesan('Musik tidak bisa diputar')) : lagu.pause());
  }
  $('buka').addEventListener('click', () => {
    sampul.classList.add('terbuka');
    document.body.classList.remove('terkunci');
    utama.inert = false;
    scrollTo(0, 0);
    if (lagu) { tm.hidden = false; lagu.play().catch(() => {}); }
  });

  /* ---------- Waktu dan tempat ---------- */
  const offset = { WIB: '+07:00', WITA: '+08:00', WIT: '+09:00' }[U.zona] || '+07:00';
  const pada = (jam) => new Date(`${U.tanggal}T${jam.replace('.', ':').padStart(5, '0')}:00${offset}`);
  const mulai = pada(U.jamMulai || '00:00');
  const akhir = U.jamSelesai ? pada(U.jamSelesai) : pada('23:59');
  const [th, bl, tg] = U.tanggal.split('-').map(Number);
  const hariItu = new Date(th, bl - 1, tg);
  const fmt = (o) => new Intl.DateTimeFormat('id-ID', o).format(hariItu);
  const tglLengkap = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('tglTeks').textContent = tglLengkap;
  $('kalBulan').textContent = fmt({ month: 'long' });
  $('kalTgl').textContent = tg;
  document.querySelector('.hero-tanggal').textContent = tglLengkap;
  const titik = (jam) => jam.replace(':', '.');
  isi('jamTeks', U.jamMulai && `${titik(U.jamMulai)} ${U.jamSelesai ? `- ${titik(U.jamSelesai)} ${U.zona}` : '- sampai selesai'}`, 'Isi jam acara');
  isi('tempatTeks', U.namaTempat, 'Isi nama tempat');
  isi('alamatTeks', U.alamat, 'Isi alamat rumah');

  const hitung = () => {
    const sisa = mulai - Date.now();
    if (sisa <= 0) {
      $('hitung').hidden = true; $('hitung').style.display = 'none';
      $('hitungPesan').hidden = false;
      $('hitungPesan').textContent = Date.now() < akhir ? 'Hari ini acaranya. Sampai jumpa di rumah Althaf!' : 'Acara sudah selesai. Terima kasih atas doanya!';
      return;
    }
    const d = Math.floor(sisa / 1000);
    const n = { hari: Math.floor(d / 86400), jam: Math.floor(d / 3600) % 24, menit: Math.floor(d / 60) % 60, detik: d % 60 };
    for (const k in n) document.querySelector(`[data-h=${k}]`).textContent = n[k];
    setTimeout(hitung, 1000);
  };
  hitung();

  // Menerima kode <iframe ...> utuh maupun link embed-nya saja
  const kode = U.mapsEmbed.trim();
  const src = ((kode.match(/src=["']([^"']+)["']/) || [])[1] || kode).replace(/&amp;/g, '&');
  if (/^https:\/\/(www|maps)\.google\.[a-z.]+\/maps/.test(src)) {
    const f = document.createElement('iframe');
    Object.assign(f, { src, title: 'Peta lokasi acara', loading: 'lazy', allowFullscreen: true, referrerPolicy: 'no-referrer-when-downgrade' });
    $('peta').append(f);
  } else {
    $('peta').innerHTML = '<div class="peta-kosong"><span class="belum">Tempel kode embed Google Maps di config.js</span></div>';
  }
  if (U.mapsLink) $('mapsLink').href = U.mapsLink;
  else $('mapsLink').style.display = 'none';

  const utc = (d) => d.toISOString().replace(/[-:]|\.\d+/g, '');
  const polos = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const tanggalKal = U.jamMulai
    ? `${utc(mulai)}/${utc(U.jamSelesai ? akhir : new Date(+mulai + 3 * 36e5))}`
    : `${polos(hariItu)}/${polos(new Date(th, bl - 1, tg + 1))}`;
  $('kalenderLink').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: 'Khitanan Althaf Sidqy Rianto', dates: tanggalKal, location: U.alamat || U.namaTempat,
  });

  /* ---------- Galeri ---------- */
  const dialog = $('besar');
  U.galeri.forEach((g) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'foto';
    const img = new Image(); img.loading = 'lazy'; img.src = g.file; img.alt = g.keterangan;
    const s = document.createElement('span'); s.textContent = g.keterangan; s.ariaHidden = 'true';
    b.append(img, s);
    b.addEventListener('click', () => {
      const besar = dialog.querySelector('img');
      besar.src = g.file; besar.alt = g.keterangan;
      dialog.querySelector('p').textContent = g.keterangan;
      dialog.showModal();
    });
    $('tali').append(b);
  });
  $('tutup').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  /* ---------- Titip hadiah ---------- */
  const rek = U.nomorRekening.replace(/\D/g, '');
  isi('norek', rek.length === 10 ? rek.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3') : rek, 'Isi nomor rekening');
  isi('atasnama', U.namaRekening, 'Isi nama rekening');
  $('salin').addEventListener('click', async () => {
    if (!rek) return pesan('Nomor rekening belum diisi');
    try { await navigator.clipboard.writeText(rek); pesan('Nomor rekening tersalin'); }
    catch { pesan('Nomor rekening: ' + rek); }
  });

  /* ---------- Konfirmasi lewat WhatsApp ---------- */
  if (!U.tampilkanRSVP) {
    $('rsvp').remove();
    document.querySelector('.batas.senja path').setAttribute('fill', '#FFD9A0');
  }
  $('formRsvp')?.addEventListener('change', (e) => {
    const datang = new FormData(e.currentTarget).get('hadir').startsWith('Insya');
    document.querySelectorAll('[data-jumlah]').forEach((el) => { el.style.display = datang ? '' : 'none'; });
  });
  $('formRsvp')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const wa = U.nomorWhatsApp.replace(/\D/g, '').replace(/^0/, '62');
    if (!wa) return pesan('Nomor WhatsApp belum diisi');
    const d = new FormData(e.target);
    const hadir = d.get('hadir');
    const baris = ['Assalamu’alaikum, konfirmasi undangan khitanan Althaf.', '', `Nama: ${d.get('nama')}`, `Kehadiran: ${hadir}`];
    if (hadir.startsWith('Insya')) baris.push(`Jumlah: ${d.get('jumlah')}`);
    if (d.get('doa').trim()) baris.push('', `Doa dan ucapan: ${d.get('doa').trim()}`);
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(baris.join('\n'))}`, '_blank', 'noopener');
  });

  /* ---------- Mobil mengikuti scroll ---------- */
  const mobil = $('mobil'), roda = [$('r1'), $('r2')];
  let antre = false;
  const jalankan = () => {
    antre = false;
    const total = document.documentElement.scrollHeight - innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
    const x = 8 + p * (document.documentElement.clientWidth - 88 - 84 - 8);
    mobil.style.transform = `translateX(${x}px)`;
    if (!tenang) roda.forEach((r) => { r.style.transform = `rotate(${scrollY / 2}deg)`; });
  };
  const minta = () => { if (!antre) { antre = true; requestAnimationFrame(jalankan); } };
  addEventListener('scroll', minta, { passive: true });
  addEventListener('resize', minta);
  jalankan();

  /* ---------- Muncul saat digulir ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('tampak'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.muncul').forEach((el) => io.observe(el));
})();
