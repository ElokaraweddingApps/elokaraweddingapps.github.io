/* (c) 2026 Elokara Wedding. Jenis acara: dipakai formulir pesanan, pesan WhatsApp, dan mesin undangan.
   Kunci dan bentuknya harus sama dengan JENIS di src/worker.js.
   n nama, k penjelasan, b bentuk (2 pasangan, 1 satu orang, 0 nama acara), lb label nama di pesanan, ph contohnya,
   s judul acara pertama, jd tulisan di atas nama, l judul tiap bagian, a kata pembuka, m penutup, w isi pesan WhatsApp,
   uk label angka, lh tanggal lahir, kl pilihan putra atau putri, c contoh nama dan orang tua, t tema contoh.
   {p} nama panggilan, {x} putra atau putri */
window.ACARA = (() => {
  const A = {
    nikah: { n: 'Pernikahan', k: 'Akad, pemberkatan, dan resepsi', b: 2, lb: 'Nama kedua mempelai', ph: 'Misalnya Raka dan Alya', o: ['Mempelai pria', 'Mempelai wanita'], w: 'pernikahan kami', c: ['Raka', 'Alya'], t: 'peony' },
    walimah: { n: 'Walimatul Ursy', k: 'Walimahan atau resepsi saja', b: 2, lb: 'Nama kedua mempelai', ph: 'Misalnya Raka dan Alya', o: ['Mempelai pria', 'Mempelai wanita'], s: 'Walimatul Ursy', jd: 'Walimatul Ursy', w: 'walimatul ursy kami', c: ['Fikri', 'Zahra'], t: 'kubahputih' },
    lamaran: { n: 'Lamaran', k: 'Engagement dan tukar cincin', b: 2, lb: 'Nama kalian berdua', ph: 'Misalnya Raka dan Alya', o: ['Pihak pria', 'Pihak wanita'], s: 'Acara Lamaran', jd: 'The Engagement of', w: 'acara lamaran kami', c: ['Bima', 'Laras'], t: 'sakura',
      l: ['Kami akan bertunangan', 'Dua keluarga', 'Hari lamaran', 'Tempat bertemu', 'Kisah kami', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan memohon doa restu, kami mengundang Bapak, Ibu, dan Saudara untuk hadir di acara lamaran kami.', m: 'Semoga langkah awal ini dimudahkan sampai ke hari pernikahan.' },
    khitan: { n: 'Walimatul Khitan', k: 'Syukuran sunatan', b: 1, lb: 'Nama anak yang dikhitan', ph: 'Misalnya Arka', o: ['Putra yang dikhitan'], s: 'Walimatul Khitan', jd: 'Walimatul Khitan', w: 'walimatul khitan putra kami', c: ['Arka', 'Arka Pratama'], t: 'masjidbiru',
      l: ['Dengan penuh syukur', 'Putra kami', 'Hari khitan', 'Tempat acara', 'Cerita singkat', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan memohon rahmat dan rida Allah SWT, kami mengundang Bapak, Ibu, dan Saudara untuk hadir di walimatul khitan putra kami.', m: 'Semoga {p} tumbuh menjadi anak yang saleh, sehat, dan berbakti kepada orang tua.' },
    aqiqah: { n: 'Aqiqah', k: 'Tasyakuran kelahiran si kecil', b: 1, kl: 1, lh: 1, lb: 'Nama bayi', ph: 'Misalnya Naura', o: ['Si kecil'], s: 'Tasyakuran Aqiqah', jd: 'Tasyakuran Aqiqah', w: 'tasyakuran aqiqah {x} kami', c: ['Naura', 'Naura Salsabila'], x: 'Putri', t: 'awanmawar',
      l: ['Telah lahir buah hati kami', 'Si kecil', 'Hari aqiqah', 'Tempat acara', 'Cerita singkat', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan penuh rasa syukur atas kelahiran {x} kami, kami mengundang Bapak, Ibu, dan Saudara untuk hadir di tasyakuran aqiqahnya.', m: 'Semoga {p} tumbuh sehat, menyejukkan hati, dan menjadi kebanggaan keluarga.' },
    tujuh: { n: 'Tujuh Bulanan', k: 'Mitoni atau baby shower', b: 2, lb: 'Nama calon ayah dan ibu', ph: 'Misalnya Raka dan Alya', o: ['Calon ayah', 'Calon ibu'], s: 'Tasyakuran Tujuh Bulanan', jd: 'Tujuh Bulanan', w: 'tasyakuran tujuh bulanan kami', c: ['Dimas', 'Ayu'], t: 'joglo',
      l: ['Menanti buah hati', 'Calon ayah dan ibu', 'Hari tasyakuran', 'Tempat acara', 'Cerita kami', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan penuh syukur, kami mengundang Bapak, Ibu, dan Saudara untuk hadir dan mendoakan kelancaran tujuh bulanan kami.', m: 'Semoga ibu dan calon buah hati selalu sehat sampai hari kelahiran.' },
    ultah: { n: 'Ulang Tahun', k: 'Anak, sweet seventeen, atau dewasa', b: 1, kl: 1, uk: 'Ulang tahun ke berapa (boleh kosong)', lb: 'Nama yang berulang tahun', ph: 'Misalnya Kirana', o: ['Yang berulang tahun'], s: 'Pesta Ulang Tahun', jd: 'Ulang Tahun', w: 'ulang tahun', c: ['Kirana', 'Kirana Putri'], x: 'Putri', g: '7', t: 'balon',
      l: ['Ayo rayakan bersama', 'Yang berulang tahun', 'Hari pesta', 'Tempat pesta', 'Cerita singkat', 'Konfirmasi hadir', 'Sampai bertemu'], a: 'Dengan senang hati, kami mengundang Anda untuk ikut merayakan ulang tahun {p}.', m: 'Semoga {p} panjang umur, sehat, dan selalu bahagia.' },
    anniv: { n: 'Anniversary', k: 'Ulang tahun pernikahan', b: 2, uk: 'Anniversary ke berapa (boleh kosong)', lb: 'Nama kalian berdua', ph: 'Misalnya Raka dan Alya', o: ['Suami', 'Istri'], s: 'Perayaan Anniversary', jd: 'Anniversary', w: 'perayaan anniversary kami', c: ['Surya', 'Lestari'], g: '25', t: 'galaksi',
      l: ['Masih saling memilih', 'Kami berdua', 'Hari perayaan', 'Tempat bertemu', 'Perjalanan kami', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan penuh syukur, kami mengundang Bapak, Ibu, dan Saudara untuk merayakan perjalanan pernikahan kami.', m: 'Terima kasih sudah menemani perjalanan kami sampai hari ini.' },
    wisuda: { n: 'Syukuran Wisuda', k: 'Kelulusan dan gelar baru', b: 1, kl: 1, lb: 'Nama yang diwisuda', ph: 'Misalnya Nadia', o: ['Yang diwisuda'], s: 'Syukuran Wisuda', jd: 'Syukuran Wisuda', w: 'syukuran wisuda', c: ['Nadia', 'Nadia Paramita'], x: 'Putri', t: 'pustaka',
      l: ['Akhirnya lulus', 'Yang diwisuda', 'Hari syukuran', 'Tempat acara', 'Perjalanannya', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan penuh syukur atas kelulusan {p}, kami mengundang Bapak, Ibu, dan Saudara untuk hadir di syukuran wisudanya.', m: 'Semoga ilmunya bermanfaat dan langkah berikutnya dimudahkan.' },
    syukuran: { n: 'Tasyakuran', k: 'Rumah baru, umrah, atau haji', b: 0, lb: 'Nama acara', ph: 'Misalnya Tasyakuran Rumah Baru', o: ['Acara'], s: 'Tasyakuran', jd: 'Undangan', w: 'acara syukuran kami', c: ['Tasyakuran Rumah Baru', 'Keluarga Bapak Hadi'], t: 'rumahputih',
      l: ['Dengan penuh syukur', 'Tentang acara', 'Hari tasyakuran', 'Tempat acara', 'Cerita singkat', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan penuh rasa syukur, kami mengundang Bapak, Ibu, dan Saudara untuk hadir dan berdoa bersama.', m: 'Semoga membawa berkah untuk kita semua.' },
    kantor: { n: 'Acara Kantor', k: 'Peresmian, gathering, dan seminar', b: 0, lb: 'Nama acara', ph: 'Misalnya Peresmian Kantor Baru', o: ['Acara'], s: 'Acara Utama', jd: 'Undangan Resmi', w: 'acara kami', c: ['Peresmian Kantor Baru', 'PT Contoh Sejahtera'], t: 'pencakarbiru',
      l: ['Anda kami undang', 'Tentang acara', 'Waktu acara', 'Lokasi acara', 'Sekilas acara', 'Konfirmasi hadir', 'Terima kasih'], a: 'Dengan hormat, kami mengundang Bapak, Ibu, dan Saudara untuk hadir di acara kami.', m: 'Kehadiran Anda merupakan kehormatan bagi kami.' },
    lain: { n: 'Acara Lain', k: 'Belum ada di daftar? Tulis sendiri', b: 0, lb: 'Nama acara', ph: 'Misalnya Reuni Angkatan 2010', o: ['Acara'], s: 'Acara Utama', jd: 'Undangan', w: 'acara kami', c: ['Reuni Angkatan 2010', 'Panitia Reuni'], t: 'kembangemas',
      l: ['Anda kami undang', 'Tentang acara', 'Waktu acara', 'Tempat acara', 'Gambaran acara', 'Konfirmasi hadir', 'Sampai bertemu'], a: 'Dengan senang hati, kami mengundang Bapak, Ibu, dan Saudara untuk hadir di acara kami.', m: 'Sampai bertemu di hari acara.' }
  };
  /* tema yang isinya khusus pengantin: anggrek untuk pernikahan, video pasangan dan cincin untuk acara berdua */
  const KHUSUS = { anggrek: j => j === 'nikah' || j === 'walimah', filmsenja: j => A[j].b === 2, cincin: j => A[j].b === 2 };
  const tambah = (o, n, v) => Object.defineProperty(o, n, { value: v });
  tambah(A, 'ada', j => Object.keys(A).includes(j) ? j : 'nikah');
  /* isian wajib untuk acara yang belum ada di daftar: nama kolom, kunci di pesanan, pertanyaan, contoh, batas huruf. Waktunya dari kolom tanggal */
  tambah(A, 'lima', [
    ['lainJenis', 'jenis', 'Acara apa?', 'Misalnya Reuni', 40],
    ['lainSiapa', 'siapa', 'Siapa yang mengadakan?', 'Misalnya Panitia Alumni 2010', 120],
    ['lainTamu', 'tamu', 'Siapa yang diundang?', 'Misalnya alumni dan keluarganya', 120],
    ['lainTempat', 'tempat', 'Di mana tempatnya?', 'Misalnya Gedung Kenanga, Serang', 150],
    ['lainRangka', 'rangka', 'Dalam rangka apa?', 'Misalnya mempererat silaturahmi', 200],
    ['lainSusunan', 'susunan', 'Susunan atau konsep acaranya seperti apa?', 'Misalnya 10.00 pembukaan, lalu makan siang dan foto bersama.', 1000]
  ]);
  /* jenis acara sebuah pesanan. Acara yang ditulis sendiri memakai namanya sendiri */
  tambah(A, 'untuk', d => { const a = A[A.ada(d && d.jenis)]; return d && d.lain && d.lain.jenis ? { ...a, n: d.lain.jenis } : a; });
  tambah(A, 'massal', d => d && d.massal === 'perlu' ? 'Perlu, sekitar ' + Number(d.jumlahEmail || 0).toLocaleString('id-ID') + ' penerima' : d && d.massal === 'tanya' ? 'Mau tanya dulu' : '');
  tambah(A, 'cocok', (tema, j) => !KHUSUS[tema] || KHUSUS[tema](A.ada(j)));
  tambah(A, 'isi', (s, p, x) => String(s).replace(/\{p\}/g, () => p || '').replace(/\{x\}/g, () => (x || 'putra').toLowerCase()));
  tambah(A, 'judul', (j, angka) => { const a = A[A.ada(j)]; return a.jd ? a.jd + (a.uk && /^\d{1,3}$/.test(angka || '') ? ' ke-' + angka : '') : ''; });
  /* data karangan untuk contoh tema sebelum pelanggan mengisi datanya sendiri */
  tambah(A, 'contoh', (j, tema) => {
    const a = A[j], dua = a.b === 2, org = (p, n, l, ay, ib) => ({ p, n, l, ay, ib, o: ay ? l + ' ' + ay + ' dan ' + ib : '', ig: '', f: '' });
    return { slug: '', tema, warna: '', draf: true, contoh: true, trek: 'auto', zona: 'WIB', jenis: j, angka: a.g || '', lahir: a.lh ? '2027-05-22' : '',
      a: dua ? org(a.c[0], a.c[0], 'Putra', 'Bapak Surya', 'Ibu Lestari') : a.b ? org(a.c[0], a.c[1], a.x || 'Putra', 'Bapak Surya', 'Ibu Lestari') : { ...org(a.c[0], a.c[0], ''), o: 'Diselenggarakan oleh ' + a.c[1] },
      b: dua ? org(a.c[1], a.c[1], 'Putri', 'Bapak Darma', 'Ibu Kirana') : org('', '', ''),
      acara: [{ j: 'akad', s: '', t: '2027-06-19', m: '10:00', x: '12:00', n: 'Gedung Kenanga', a: 'Jakarta (alamat contoh)', p: '' }], pembuka: '', cerita: [], kado: '', rek: [], foto: { sampul: '', berdua: '', galeri: [] }, video: [], ucapan: [{ nama: 'Keluarga Melati', ucapan: 'Ikut senang. Sampai bertemu di hari acara!' }] };
  });
  return A;
})();
