/* ============================================================
   Bank Soal FaruFarter — app logic
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const ALL = () => (window.BANK || []).slice();
  const LETTERS = ["A", "B", "C", "D", "E"];
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const TOPICS = [
    "Autacoid", "Antihistamin", "Jantung", "Aritmia", "Diuretika", "Ginjal",
    "GI Atas", "Antasida & Emesis", "Usus", "Rumen", "Metabolik & Liver", "Mata",
    "Topikal & Kulit", "Farmakologi Umum", "Toksikologi & Residu"
  ];

  const SETS = [
    {
      key: "2021", year: 2021, type: "utama", group: "utama",
      title: "UAS Farmakologi 2021",
      desc: "Toksikologi, residu obat, farmakovigilansi, dan terapi keracunan.",
      chips: ["Toksikologi", "Residu", "Antidota"],
      count: 50
    },
    {
      key: "2022", year: 2022, type: "utama", group: "utama",
      title: "UAS Farmakologi 2022",
      desc: "Toksikologi pangan, residu, uji klinik, dan keamanan obat hewan.",
      chips: ["Toksikologi", "Residu", "Uji klinik"],
      count: 50
    },
    {
      key: "2023", year: 2023, type: "utama", group: "utama",
      title: "UAS Farmakologi 2023",
      desc: "Farmakologi sistem: jantung, diuretika, saluran cerna, rumen, mata.",
      chips: ["Jantung", "GI", "Rumen"],
      count: 50
    },
    {
      key: "2024", year: 2024, type: "utama", group: "utama",
      title: "UAS Farmakologi 2024",
      desc: "Autacoid, jantung, ginjal, saluran cerna, rumen, dan obat mata.",
      chips: ["Histamin", "Jantung", "Mata"],
      count: 50
    },
    {
      key: "2025", year: 2025, type: "utama", group: "utama",
      title: "UAS Farmakologi 2025",
      desc: "Farmakologi sistem lengkap plus soal hitung dosis furosemide CRI.",
      chips: ["Jantung", "Dosis", "GI"],
      count: 50
    },
    {
      key: "tambahan", year: 2026, type: "tambahan", group: "tambahan",
      title: "Paket Prediksi 2026 + Pengayaan",
      desc: "100 soal tambahan hasil analisis pola 2021–2025, dengan opsi setara.",
      chips: ["Prediksi 2026", "100 soal", "Semua topik"],
      count: 100
    },
    {
      key: "campur-utama", year: null, type: "campur", group: "campur",
      title: "Semua Sumber Utama",
      desc: "Gabungan 250 soal asli 2021–2025 dalam satu sesi panjang.",
      chips: ["250 soal", "Lintas tahun", "Sumber utama"],
      count: 250
    },
    {
      key: "campur-semua", year: null, type: "campur", group: "campur",
      title: "Semua Soal + Prediksi",
      desc: "350 soal dari lima tahun plus paket tambahan. Uji menyeluruh.",
      chips: ["350 soal", "Semua sumber", "Tantangan"],
      count: 350
    }
  ];

  const PATTERNS = [
    {
      yr: "2021", text: "Fokus penuh pada toksikologi dan residu: definisi withdrawal/clearance period, antidota, kelator, tanaman beracun, dan uji klinik. Hampir tidak ada soal farmakologi sistem."
    },
    {
      yr: "2022", text: "Masih toksikologi–residu, tetapi mulai masuk farmakovigilansi, bukti klinik (EBM), dan keamanan pangan. Tipe soal: definisi, contoh senyawa, dan prinsip terapi rasional."
    },
    {
      yr: "2023", text: "Perubahan besar: farmakologi sistem. Dominan jantung–diuretika–GI–rumen, dengan beberapa soal mata. Mulai banyak soal “pasangan obat–golongan–tempat kerja”."
    },
    {
      yr: "2024", text: "Pola 2023 berlanjut dan makin aplikatif. Autacoid/antihistamin muncul kuat, ditambah obat mata, karminativa, dan antasida. Beberapa soal merupakan pengulangan 2023 dengan opsi diacak."
    },
    {
      yr: "2025", text: "Komposisi paling seimbang: jantung, diuretika, GI, rumen, mata, dan metabolik. Muncul soal hitung dosis furosemide CRI serta soal analisis kasus (frothy bloat, penisilin di rumen)."
    }
  ];

  const PREDICTIONS = [
    {
      title: "Diuretika: tempat kerja & elektrolit", level: "tinggi",
      why: "Muncul di 2023, 2024, dan 2025 dengan pola berulang: loop Henle, thiazide, karbonik anhidrase, hemat kalium.",
      forms: ["Loop: ascending limb, Na-K-Cl", "Thiazide: distal, Ca turun", "Osmotik: mannitol, tekanan intrakranial", "Hemat kalium: collecting duct"]
    },
    {
      title: "Jantung: digitalis & gagal jantung", level: "tinggi",
      why: "Hampir selalu ada: mekanisme digitalis, digitalisasi, perbandingan digoxin–digitoxin, ACE inhibitor.",
      forms: ["Digitalis inhibisi Na/K-ATPase", "Digitalisasi cepat vs lambat", "Tanda toksisitas digitalis", "Captopril/enalapril"]
    },
    {
      title: "Aritmia & antiaritmia", level: "tinggi",
      why: "Kelas I–IV dan konsep ektopik focus adalah materi yang diuji berulang di 2023–2025.",
      forms: ["Kelas I: blok kanal Na", "Kelas II: beta blocker", "Kelas IV: verapamil", "Ektopik focus: slope fase 4"]
    },
    {
      title: "Antasida, emetika, antiemetika", level: "tinggi",
      why: "Sering muncul sebagai soal “KECUALI” dan pasangan senyawa–mekanisme.",
      forms: ["NaHCO3 sistemik → alkalosis", "Mg(OH)2 → diare", "Al(OH)3 → konstipasi", "Metoklopramid di CRTZ"]
    },
    {
      title: "Karminativa & farmakologi rumen", level: "tinggi",
      why: "Tiga tahun terakhir konsisten: bloat, asidosis rumen, keracunan urea, inaktivasi obat di rumen.",
      forms: ["Dimetikon vs poloxalene", "Asam asetat 5% untuk urea", "Parathion → amin primer", "pH rumen & ionisasi"]
    },
    {
      title: "Saluran cerna: diare & laksatif", level: "sedang",
      why: "Muncul bergantian; biasanya menekankan mekanisme dan contoh senyawa.",
      forms: ["Terapi cairan oral aktif", "Derivat morfin & loperamide", "Saline purgative MgSO4", "Enema sabun anionik"]
    },
    {
      title: "Autacoid & antihistamin", level: "sedang",
      why: "Kuat di 2024, muncul lagi di 2025. Berpotensi diulang karena banyak detail reseptor H1–H4.",
      forms: ["H1 Gq, H2 Gs", "Generasi 1 vs 2 & BBB", "Simetidin inhibisi CYP450", "Spesies: kucing rileks via H1/H2"]
    },
    {
      title: "Metabolik: milk fever & hipomagnesemia", level: "sedang",
      why: "Selalu ada satu–dua soal kasus ternak; mudah dijadikan soal skenario.",
      forms: ["Ca borogluconate IV", "MgSO4 + sedatif", "Hipofosfatemia", "Ketosis & propionat"]
    },
    {
      title: "Obat mata & rute topikal", level: "sedang",
      why: "Muncul di 2023–2025, biasanya satu–tiga soal tentang barrier dan sediaan.",
      forms: ["Lipofilik & tidak terionisasi", "Salep bertahan lebih lama", "Miotik membuka sudut", "Steroid: fluorometholone"]
    },
    {
      title: "Farmakologi umum & hitungan dosis", level: "sedang",
      why: "Soal hitung CRI furosemide muncul 2025; tipe serupa bisa diulang dengan angka berbeda.",
      forms: ["mg/kg × BB × jam", "Konsentrasi sediaan", "Laju infus", "Konversi satuan"]
    }
  ];

  const MATERIAL = [
    {
      title: "Autacoid & histamin",
      tag: "Autacoid",
      sections: [
        { h: "Konsep", items: ["Autacoid = mediator kimia lokal, disintesis dan bekerja setempat, berumur pendek.", "Fungsi: memodulasi aliran darah, sekresi, otot polos; berperan pada alergi dan inflamasi.", "Klasifikasi kimia: biogenic amine (histamin, serotonin), polipeptida (bradikinin, angiotensin), lipid-derived (eikosanoid, PAF)."] },
        { h: "Histamin", items: ["Tersimpan di paru, kulit, mukosa lambung, dan basofil; sel mast adalah penyimpan utama.", "Degradasi utama (>50%): histamin → N-metilhistamin oleh HNMT.", "Pemberian oral tidak efektif karena rusak di GI dan hati.", "Pelepasan akibat obat: morfin, polimiksin, tubokurarin, kodein, lidokain, penisilin."] },
        { h: "Reseptor", items: ["H1 (Gq): kontraksi otot polos, vasodilatasi, permeabilitas kapiler naik, pruritus.", "H2 (Gs): sekresi asam lambung dan vasodilatasi; agonis betazol.", "H3 (Gi): presinap, menghambat pelepasan histamin.", "H4: kemotaksis sel mast dan produksi leukotrien B4.", "Spesies: histamin melemaskan saluran napas kucing via H1 dan H2; domba via H2."] }
      ]
    },
    {
      title: "Antihistamin H1 & H2",
      tag: "Antihistamin",
      sections: [
        { h: "H1", items: ["Mekanisme: antagonis kompetitif reseptor H1.", "Generasi 1 tidak terionisasi → mudah menembus BBB → sedasi.", "Generasi 2 terionisasi → sulit menembus BBB → non-sedatif.", "Efek: relaksasi bronkus dan usus, anti-edema, anti-pruritus, anestesi lokal.", "Antihistamin H1 saja tidak cukup untuk anafilaksis sistemik.", "Indikasi antiemetic/motion sickness: diphenhydramin, dimenhidrinat, meklizin."] },
        { h: "H2", items: ["Menghambat sekresi asam lambung pada sel parietal.", "Contoh: simetidin, ranitidin, famotidin, nizatidin.", "Simetidin menghambat sitokrom P450 → meningkatkan kadar obat lain.", "Simetidin kuat tetapi tidak efektif pada anjing."] }
      ]
    },
    {
      title: "Jantung: gagal jantung & digitalis",
      tag: "Jantung",
      sections: [
        { h: "Dasar", items: ["Aksi potensial: fase 0 Na+ masuk, fase 2 Ca2+ masuk, fase 3 repolarisasi, fase 4 potensial istirahat.", "Kontraksi terjadi karena Ca2+ pada fase 2 memicu pelepasan Ca dari retikulum sarkoplasmik.", "Simpatis → slope fase 4 terjal → inotropik dan kronotropik positif. Parasimpatis → slope landai → negatif."] },
        { h: "Agen inotropik", items: ["Katekolamin: epinefrin, norepinefrin, dopamin, dobutamin.", "Xantin: aminofilin, teofilin, kafein (menghambat fosfodiesterase).", "Glukagon dan glikosida digitalis juga inotropik positif."] },
        { h: "Digitalis", items: ["Mekanisme utama: inhibisi Na/K-ATPase → Na menumpuk → ditukar Ca → Ca intrasel naik → kontraksi kuat.", "Efek: inotropik positif, kronotropik negatif; meningkatkan kekuatan tanpa menaikkan kebutuhan oksigen.", "Sensitivitas meningkat pada hipokalemia, hipomagnesemia, hiperkalsemia, hipertiroid.", "Digoxin t½ 40–50 jam; digitoxin 8 jam. Digoxin cukup sekali sehari.", "Digitalisasi = dosis awal besar untuk mencapai kadar terapi, lalu dosis pemeliharaan."] },
        { h: "Toksisitas & gagal jantung", items: ["Toksisitas: anoreksia, salivasi, muntah, diare, letargi, aritmia, blok AV.", "Gagal jantung → aktivasi simpatis dan RAAS → retensi Na dan air.", "ACE inhibitor: captopril, enalapril, lisinopril → turunkan afterload dan kerja jantung.", "Vasodilator: hidralazin (arteriol), prazosin (alfa-1). Diuretik: furosemid."] }
      ]
    },
    {
      title: "Aritmia & obat antiaritmia",
      tag: "Aritmia",
      sections: [
        { h: "Mekanisme", items: ["Aritmia = gangguan pembentukan impuls, konduksi, atau keduanya.", "Ektopik focus = jaringan baru sumber impuls karena automatisitas NSA terganggu.", "Ektopik focus ditandai slope fase 4 lebih terjal; obat menurunkan slope dan menaikkan ambang.", "Re-entry terjadi bila konduksi ortodromik terhambat lalu impuls berputar balik."] },
        { h: "Kelas antiaritmia", items: ["Kelas I: blok kanal Na (quinidin, prokainamid, lidokain, disopiramid, fenitoin).", "Kelas II: antagonis beta (propranolol).", "Kelas III: memperpanjang periode refrakter (bretylium, amiodaron).", "Kelas IV: antagonis kalsium (verapamil, nifedipin, diltiazem).", "Digitalis: otot jantung automatisitas naik; jaringan konduksi automatisitas turun → blok AV."] }
      ]
    },
    {
      title: "Diuretika & ginjal",
      tag: "Diuretika",
      sections: [
        { h: "Prinsip", items: ["Diuretika meningkatkan ekskresi urin dengan menurunkan reabsorpsi tubular.", "Kombinasi diuretika berbeda tempat kerja dapat sinergis."] },
        { h: "Jenis", items: ["Loop Henle: ascending limb, hambat Na-K-Cl; medula hipertonis; contoh furosemid, bumetanid, asam etakrinat.", "Thiazide: tubulus distal, hambat Na-Cl; ekskresi Ca turun; kontraindikasi hiperkalsemia.", "Inhibitor karbonik anhidrase: tubulus proksimal; Na, K, HCO3 keluar; contoh asetazolamid.", "Osmotik: mannitol, sorbitol, urea; difiltrasi tetapi tidak direabsorpsi; indikasi tekanan intrakranial naik.", "Hemat kalium: spironolakton (antagonis aldosteron), triamteren, amilorid (blok kanal Na)."] },
        { h: "Saluran kemih", items: ["Fluoroquinolon: difusi pasif melalui kanal protein membran luar, hambat DNA gyrase.", "Siprofloksasin poten untuk Gram negatif, sinergis dengan beta laktam.", "Pengasam urin (metionin, NH4Cl) mencegah struvit.", "Pembasa urin (kalium sitrat, NaHCO3) mencegah kristal oksalat, urat, sistin.", "Methenamin → formaldehid pada urin asam; nitrofurantoin spektrum sempit."] }
      ]
    },
    {
      title: "Saluran cerna atas: lambung & emesis",
      tag: "GI Atas",
      sections: [
        { h: "Mulut & lambung", items: ["Sialagog: pilokarpin, nux vomica → saliva lebih banyak dan encer.", "Antisialagog: atropin, glikopirolat → premedikasi.", "Stomatika: muskarinik, metoklopramid, karbonat, histamin → naikkan sekresi.", "Antistomatika: atropin, H2 blocker, morfin/kodein.", "Demulsansia: molekul besar larut air, melapisi mukosa.", "Adsorbensia: kaolin, norit, pektin → mengikat toksin.", "Adstringensia: tanin, garam bismut → presipitasi protein, turunkan peristaltik."] },
        { h: "Antasida", items: ["Sistemik: NaHCO3 → absorpsi, alkalosis metabolik, CO2.", "Non-sistemik: CaCO3 (hiperkalsemia), Al(OH)3 (konstipasi, osteomalasia, ganggu absorpsi tetrasiklin), Mg(OH)2 (diare/katartika)."] },
        { h: "Emesis", items: ["Neurotransmiter: dopamin, asetilkolin, histamin, serotonin — bukan adenosin.", "Emetika sentral: apomorfin (agonis dopamin di CRTZ), xilazin, prostaglandin, glikosida jantung.", "Emetika lokal: NaCl, Na karbonat, CuSO4, kalium tartrat, ipecacuanha.", "Antiemetika sentral: metoklopramid (dopamin + serotonin), fenotiazin (sedatif), butirofenon, difenhidramin, hiosin, ondansetron.", "Antiemetika perifer: kaolin, pektin, bismuth, antasida, antikolinergik."] }
      ]
    },
    {
      title: "Usus: diare, laksatif & enema",
      tag: "Usus",
      sections: [
        { h: "Diare", items: ["Sekretori: toksin E. coli ST → cGMP; LT → cAMP; salmonela → prostaglandin.", "Malabsorpsi: kerusakan mukosa oleh rotavirus, coronavirus, kriptosporidia.", "Terapi cairan oral glukosa + asam amino paling efektif karena absorpsi aktif (co-transport Na).", "Antikolinergik: atropin, hiosin → spasmolitik.", "Derivat morfin: turunkan motilitas dan sekresi; loperamid punya efek antisekretori.", "Adsorbensia: kaolin, bismuth, attapulgit, pektin, arang aktif."] },
        { h: "Laksatif & katartika", items: ["Laksatif → feses lembek; katartika → feses cair.", "Emolien: minyak mineral, surfaktan anionik; tidak diabsorpsi.", "Bulk: psyllium, metilselulosa, wheat bran → tambah volume.", "Saline purgative: MgSO4 6%, Mg(OH)2, Na fosfat, mannitol → tekanan osmotik lumen.", "Iritan: castor oil, vegetable oil → refleks mienterik.", "Enema: cairan/supositoria ke rektum; sabun anionik encer, NaCl isotonis."] }
      ]
    },
    {
      title: "Rumen & karminativa",
      tag: "Rumen",
      sections: [
        { h: "Karminativa", items: ["Meningkatkan pengeluaran gas via eruktasi.", "Umumnya minyak volatil: terpentin, jahe, peppermint, kamfer, menthol, anis.", "Mekanisme: iritasi mukosa → relaksasi sfingter kardia.", "Antibloat: dimetikon; surfaktan/antifoam: poloxalene; monensin juga dipakai."] },
        { h: "Farmakologi rumen", items: ["Epitel rumen permeabel untuk obat larut lemak, impermeabel untuk ion → difusi non-ionik.", "Absorpsi dipengaruhi volume cairan ingesta, stasis rumen, aliran darah.", "Rumen belum berkembang pada hewan < 2 bulan.", "Inaktivasi: kloramfenikol → amina; parathion → amin primer; nitrat → nitrit; sianogenik glikosida → sianida; oxalat → oxalase."] },
        { h: "Gangguan", items: ["Bloat: karminativa + surfaktan; frothy bloat lebih efektif dimetikon/poloxalene.", "Keracunan urea/amonia: singkirkan NPN, asam asetat 5% 2–3 L/100 kg tiap 6–8 jam, katartika/enema, terapi cairan.", "Asidosis rumen: perbaiki imbangan konsentrat–serat, alkali (bikarbonat), antibiotik Gram positif."] }
      ]
    },
    {
      title: "Metabolik & liver",
      tag: "Metabolik",
      sections: [
        { h: "Gangguan metabolik", items: ["Milk fever (hipokalsemia): Ca borogluconate IV perlahan, 8–12 g; sapi bangkit 10 menit–4 jam.", "Hipomagnesemia: MgSO4 SC + sedatif; gejala nervous, nafsu makan turun.", "Hipofosfatemia: sodium asam fosfat IV; pencegahan mono sodium fosfat + vitamin D.", "Ketosis: glukosa, natrium propionat, gliserol, propilen glikol."] },
        { h: "Liver", items: ["Lipotropik: kolin, metionin, sistin, betain, lesitin, hidroksokobalamin → mobilisasi lemak hati.", "Selenium: komponen glutation peroksidase, melindungi dari nekrosis; vitamin E meningkatkan aktivitas Se.", "Vitamin K dan B kompleks mencegah penyakit hati.", "Glukosa dan fruktosa mencegah kerusakan hati dan glukoneogenesis berlebih."] }
      ]
    },
    {
      title: "Mata & sediaan topikal",
      tag: "Mata",
      sections: [
        { h: "Prinsip", items: ["Obat topikal harus lipofilik atau tidak terionisasi agar menembus epitel kornea.", "Barrier: tear film, refleks berkedip, blood–aqueous barrier, blood–retinal barrier.", "Salep mata bertahan lebih lama → kontak obat lebih panjang, tetapi mengaburkan penglihatan.", "Rute lokal: topikal, subkonjungtiva, intracameral, intravitreal; retrobulbar termasuk regional."] },
        { h: "Obat", items: ["Miotik (pilokarpin) mengangkat iris → sudut filtrasi terbuka → outflow aqueous naik.", "Steroid topikal: fluorometholon, hidrokortison.", "Antiviral: asiklovir untuk keratitis herpetik feline.", "Midriatik/atropin untuk uveitis; anestesi topikal untuk prosedur singkat."] }
      ]
    }
  ];

  /* ------------------------------------------------------------
     STATE
     ------------------------------------------------------------ */
  const LS_KEY = "farter-session-v2";
  const BM_KEY = "farter-bookmarks-v1";
  let mode = "latihan";
  let yearFilter = "all";
  let S = null;
  let timerHandle = null;
  let lastResult = null;
  let reviewFilter = "all";
  let pendingNav = null;
  let bookmarks = loadBookmarks();

  const views = {
    home: $("#view-home"),
    analysis: $("#view-analysis"),
    material: $("#view-material"),
    bookmark: $("#view-bookmark"),
    quiz: $("#view-quiz"),
    result: $("#view-result")
  };

  function showView(name) {
    Object.entries(views).forEach(([k, el]) => el.classList.toggle("hidden", k !== name));
    $$(".navlink").forEach(b => b.classList.toggle("is-active", b.dataset.nav === name));
    if (name === "bookmark") renderBookmarkPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ------------------------------------------------------------
     MODAL
     ------------------------------------------------------------ */
  function openModal(title, body, actions) {
    $("#modalTitle").textContent = title;
    $("#modalBody").textContent = body;
    const wrap = $("#modalActions");
    wrap.innerHTML = "";
    actions.forEach(a => {
      const b = document.createElement("button");
      b.className = "btn " + (a.kind === "primary" ? "btn-primary" : a.kind === "danger" ? "btn-primary" : "btn-ghost");
      b.textContent = a.label;
      b.onclick = () => { closeModal(); a.onClick && a.onClick(); };
      wrap.appendChild(b);
    });
    $("#modal").classList.remove("hidden");
  }
  function closeModal() { $("#modal").classList.add("hidden"); }
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });

  /* ------------------------------------------------------------
     BOOKMARK
     ------------------------------------------------------------ */
  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(BM_KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);
      if (!Array.isArray(data)) return [];
      return data.filter(b => b && typeof b.id === "string").map(b => ({
        id: b.id,
        note: typeof b.note === "string" ? b.note : "",
        addedAt: Number(b.addedAt) || 0
      }));
    } catch (e) { return []; }
  }
  function saveBookmarks() {
    try { localStorage.setItem(BM_KEY, JSON.stringify(bookmarks)); } catch (e) { /* ignore quota */ }
  }
  function findQuestion(id) { return ALL().find(q => q.id === id) || null; }
  function isBookmarked(id) { return bookmarks.some(b => b.id === id); }
  function bookmarkEntry(id) { return bookmarks.find(b => b.id === id) || null; }
  function addBookmark(id) {
    if (!id || isBookmarked(id)) return;
    bookmarks.unshift({ id, note: "", addedAt: Date.now() });
    saveBookmarks();
  }
  function removeBookmark(id) {
    bookmarks = bookmarks.filter(b => b.id !== id);
    saveBookmarks();
  }
  function bookmarkSetKey(q) { return q.src === "tambahan" ? "tambahan" : String(q.year); }

  function refreshBookmarkUI() {
    const n = bookmarks.length;
    const badge = $("#bookmarkNavCount");
    if (badge) { badge.textContent = n; badge.classList.toggle("hidden", n === 0); }
    const label = $("#bookmarkCountLabel");
    if (label) label.textContent = `${n} soal disimpan`;
    const copy = $("#copyBookmarksBtn");
    const clear = $("#clearBookmarksBtn");
    if (copy) copy.disabled = n === 0;
    if (clear) clear.disabled = n === 0;
    const qb = $("#bookmarkBtn");
    if (qb && S) {
      const q = S.qs[S.idx];
      const saved = q && isBookmarked(q.id);
      qb.classList.toggle("is-saved", !!saved);
      qb.textContent = saved ? "★ Disimpan" : "☆ Bookmark";
      qb.title = saved ? "Hapus dari bookmark" : "Simpan soal untuk ditanyakan nanti";
    }
  }

  function emptyBookmarkState() {
    return `<div class="empty-state">
      <span class="empty-icon">☆</span>
      <h3>Belum ada soal yang disimpan.</h3>
      <p>Di dalam kuis, tekan tombol <b>☆ Bookmark</b> pada soal yang ingin kamu tanyakan ke teman. Soal dan catatanmu akan muncul di sini.</p>
      <button class="btn btn-primary" data-nav="home">Pilih paket soal</button>
    </div>`;
  }

  function bookmarkCard(q, b) {
    const note = b.note || "";
    return `<details class="bm-item" data-bm-item="${q.id}">
      <summary>
        <span class="bm-star">★</span>
        <span class="bm-stem"><b>${q.year}</b> ${q.stem}</span>
        <span class="bm-note-icon${note ? "" : " hidden"}" data-bm-note-icon="${q.id}" title="Ada catatan">✎</span>
        <span class="bm-topic">${q.topic}</span>
      </summary>
      <div class="bm-body">
        <div class="bm-meta">
          <span>${q.year}</span>
          <span>${q.src === "tambahan" ? "Sumber tambahan" : "Sumber utama"}</span>
          <span>${q.id}</span>
        </div>
        ${q.scenario ? `<p class="rv-full" style="background:#FFFAF1;border:1px solid #F7E9C9;border-radius:10px;padding:10px 12px">${q.scenario}</p>` : ""}
        <p class="rv-full">${q.stem}</p>
        <div class="rv-opts">
          ${q.opts.map((o, oi) => `<div class="rv-opt ${oi === q.ans ? "correct" : ""}"><span class="l">${LETTERS[oi]}</span><span>${o}</span></div>`).join("")}
        </div>
        <div class="rv-exp">
          <b>Kunci: ${LETTERS[q.ans]}.</b> ${q.exp}
          <ul class="opt-notes">
            ${q.opts.map((o, oi) => `<li class="${oi === q.ans ? "is-key" : ""}"><span class="on-letter">${LETTERS[oi]}</span><span><b>${oi === q.ans ? "Benar" : "Kurang tepat"}:</b> ${q.notes[oi]}</span></li>`).join("")}
          </ul>
        </div>
        <div class="bm-note-box">
          <label for="bmNote-${q.id}">Catatan untuk ditanyakan</label>
          <textarea id="bmNote-${q.id}" data-bm-note="${q.id}" rows="2" placeholder="Contoh: tanya kenapa jawabannya bukan loop descending…">${escapeHtml(note)}</textarea>
          <div class="bm-note-actions">
            <span class="bm-save-status" data-bm-status="${q.id}"></span>
            <button class="btn btn-primary btn-small" data-bm-save="${q.id}">Simpan catatan</button>
          </div>
        </div>
        <div class="bm-actions">
          <button class="btn btn-ghost btn-small" data-bm-open="${q.id}">Buka soal ini</button>
          <button class="btn btn-ghost btn-small" data-bm-remove="${q.id}">Hapus bookmark</button>
        </div>
      </div>
    </details>`;
  }

  function renderBookmarkPage() {
    const list = $("#bookmarkList");
    if (!list) return;
    refreshBookmarkUI();
    const items = bookmarks.map(b => ({ b, q: findQuestion(b.id) })).filter(x => x.q);
    if (items.length !== bookmarks.length) {
      const valid = new Set(items.map(x => x.b.id));
      bookmarks = bookmarks.filter(b => valid.has(b.id));
      saveBookmarks();
    }
    if (!items.length) { list.innerHTML = emptyBookmarkState(); return; }
    list.innerHTML = items.map(({ q, b }) => bookmarkCard(q, b)).join("");
  }

  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.add("hidden"), 2400);
  }

  function bookmarkText() {
    const parts = ["Bookmark soal FaruFarter — untuk ditanyakan:"];
    bookmarks.forEach((b, i) => {
      const q = findQuestion(b.id);
      if (!q) return;
      parts.push("");
      parts.push(`${i + 1}. [${q.year} · ${q.topic}] ${q.stem}`);
      if (b.note) parts.push(`Catatan: ${b.note}`);
      parts.push("Opsi:");
      q.opts.forEach((o, oi) => parts.push(`  ${LETTERS[oi]}. ${o}${oi === q.ans ? "  ← kunci" : ""}`));
      parts.push(`Kunci: ${LETTERS[q.ans]} — ${q.opts[q.ans]}`);
      parts.push(`Pembahasan: ${q.exp}`);
    });
    return parts.join("\n");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (err) { return false; }
    }
  }

  // If the browser blocks automatic copying, show the text pre-selected
  // so it can still be copied with Ctrl+C / long-press.
  function showCopyFallback(text) {
    $("#modalTitle").textContent = "Salin manual";
    const body = $("#modalBody");
    body.innerHTML = "";
    const p = document.createElement("span");
    p.textContent = "Browser memblokir penyalinan otomatis. Teks di bawah sudah dipilih — tekan Ctrl+C (atau ⌘+C), lalu tempel ke chat temanmu.";
    p.style.display = "block";
    p.style.marginBottom = "10px";
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.rows = 8;
    ta.className = "copy-fallback";
    ta.readOnly = true;
    body.appendChild(p);
    body.appendChild(ta);
    const wrap = $("#modalActions");
    wrap.innerHTML = "";
    const close = document.createElement("button");
    close.className = "btn btn-primary";
    close.textContent = "Tutup";
    close.onclick = closeModal;
    wrap.appendChild(close);
    $("#modal").classList.remove("hidden");
    ta.focus();
    ta.select();
  }

  function toggleBookmark(id) {
    if (!id) return false;
    const saved = isBookmarked(id);
    if (saved) removeBookmark(id);
    else addBookmark(id);
    refreshBookmarkUI();
    if (!views.bookmark.classList.contains("hidden")) renderBookmarkPage();
    return !saved;
  }

  $("#bookmarkBtn").onclick = () => {
    if (!S) return;
    const q = S.qs[S.idx];
    const saved = toggleBookmark(q.id);
    showToast(saved ? "Soal disimpan. Buka menu Bookmark untuk melihatnya." : "Bookmark dihapus.");
    renderQuiz();
  };

  $("#bookmarkList").addEventListener("input", e => {
    const ta = e.target.closest("[data-bm-note]");
    if (!ta) return;
    const st = $(`[data-bm-status="${ta.dataset.bmNote}"]`, $("#bookmarkList"));
    if (st) st.textContent = "Belum disimpan";
  });

  $("#bookmarkList").addEventListener("click", e => {
    const save = e.target.closest("[data-bm-save]");
    if (save) {
      const id = save.dataset.bmSave;
      const ta = $(`[data-bm-note="${id}"]`, $("#bookmarkList"));
      const entry = bookmarkEntry(id);
      if (!ta || !entry) return;
      entry.note = ta.value.trim();
      saveBookmarks();
      const st = $(`[data-bm-status="${id}"]`, $("#bookmarkList"));
      if (st) st.textContent = "Tersimpan ✓";
      const icon = $(`[data-bm-note-icon="${id}"]`, $("#bookmarkList"));
      if (icon) icon.classList.toggle("hidden", !entry.note);
      showToast("Catatan tersimpan.");
      return;
    }

    const rm = e.target.closest("[data-bm-remove]");
    if (rm) {
      const id = rm.dataset.bmRemove;
      openModal("Hapus bookmark?", "Soal ini akan dihapus dari daftar. Catatan yang kamu tulis ikut terhapus.", [
        { label: "Batal", kind: "ghost" },
        {
          label: "Hapus", kind: "primary", onClick: () => {
            removeBookmark(id);
            renderBookmarkPage();
            showToast("Bookmark dihapus.");
          }
        }
      ]);
      return;
    }

    const open = e.target.closest("[data-bm-open]");
    if (open) {
      const q = findQuestion(open.dataset.bmOpen);
      if (!q) return;
      startSession(bookmarkSetKey(q), mode === "ujian" ? "ujian" : "latihan", q.id);
    }
  });

  $("#copyBookmarksBtn").onclick = async () => {
    if (!bookmarks.length) { showToast("Belum ada bookmark."); return; }
    const ok = await copyText(bookmarkText());
    if (ok) showToast("Daftar disalin. Tinggal tempel ke chat temanmu.");
    else showCopyFallback(bookmarkText());
  };

  $("#clearBookmarksBtn").onclick = () => {
    if (!bookmarks.length) { showToast("Belum ada bookmark."); return; }
    openModal("Hapus semua bookmark?", `${bookmarks.length} soal dan catatannya akan dihapus dari daftar.`, [
      { label: "Batal", kind: "ghost" },
      {
        label: "Hapus semua", kind: "primary", onClick: () => {
          bookmarks = [];
          saveBookmarks();
          renderBookmarkPage();
          showToast("Semua bookmark dihapus.");
        }
      }
    ]);
  };

  /* ------------------------------------------------------------
     HOME
     ------------------------------------------------------------ */
  function setCount(set) {
    if (set.key === "campur-utama") return ALL().filter(q => q.src === "utama").length;
    if (set.key === "campur-semua") return ALL().length;
    if (set.key === "tambahan") return ALL().filter(q => q.src === "tambahan").length;
    return ALL().filter(q => String(q.year) === set.key && q.src === "utama").length;
  }

  function renderHeroStats() {
    const all = ALL();
    const utama = all.filter(q => q.src === "utama").length;
    const tambahan = all.filter(q => q.src === "tambahan").length;
    $("#heroStats").innerHTML = `
      <div><strong>${all.length}</strong><span>Total soal</span></div>
      <div><strong>${utama}</strong><span>Sumber utama</span></div>
      <div><strong>${tambahan}</strong><span>Sumber tambahan</span></div>
      <div><strong>6</strong><span>Tahun &amp; paket</span></div>`;
  }

  function startLabel() { return mode === "latihan" ? "Latihan" : "Ujian"; }

  function renderSets() {
    const grid = $("#setsGrid");
    grid.innerHTML = "";
    SETS.filter(s => s.group === "utama" || s.group === "tambahan").forEach(s => {
      const n = setCount(s);
      const card = document.createElement("article");
      card.className = "set-card " + s.type;
      card.dataset.key = s.key;
      card.dataset.year = String(s.year);
      card.dataset.group = s.group;
      card.innerHTML = `
        <div class="set-top">
          <span class="set-year">${s.year}</span>
          <span class="badge ${s.type}">${s.type === "utama" ? "Sumber Utama" : "Sumber Tambahan"}</span>
        </div>
        <h3>${s.title}</h3>
        <p class="desc">${s.desc}</p>
        <div class="set-chips">${s.chips.map(c => `<span>${c}</span>`).join("")}</div>
        <div class="set-foot">
          <span class="set-count">${n} soal <small>· ${s.type === "utama" ? "asli" : "prediksi"}</small></span>
          <button class="btn btn-primary btn-small" data-start="${s.key}">Mulai ${startLabel()}</button>
        </div>`;
      grid.appendChild(card);
    });

    const mixed = $("#mixedGrid");
    mixed.innerHTML = "";
    SETS.filter(s => s.group === "campur").forEach(s => {
      const n = setCount(s);
      const card = document.createElement("article");
      card.className = "set-card campur";
      card.innerHTML = `
        <div class="set-top">
          <span class="set-year" style="font-size:22px">${s.title}</span>
          <span class="badge campur">Campuran</span>
        </div>
        <p class="desc">${s.desc}</p>
        <div class="set-chips">${s.chips.map(c => `<span>${c}</span>`).join("")}</div>
        <div class="set-foot">
          <span class="set-count">${n} soal <small>· gabungan</small></span>
          <button class="btn btn-primary btn-small" data-start="${s.key}">Mulai</button>
        </div>`;
      mixed.appendChild(card);
    });

    applyYearFilter();
  }

  function applyYearFilter() {
    $$("#setsGrid .set-card").forEach(card => {
      let show = true;
      if (yearFilter === "tambahan") show = card.dataset.group === "tambahan";
      else if (yearFilter !== "all") show = card.dataset.year === yearFilter;
      card.classList.toggle("hidden", !show);
    });
  }

  function questionsForSet(key) {
    const all = ALL();
    if (key === "campur-utama") return all.filter(q => q.src === "utama");
    if (key === "campur-semua") return all;
    if (key === "tambahan") return all.filter(q => q.src === "tambahan");
    return all.filter(q => String(q.year) === key && q.src === "utama");
  }

  /* ------------------------------------------------------------
     ANALYSIS
     ------------------------------------------------------------ */
  function renderAnalysis() {
    const all = ALL();
    const main = all.filter(q => q.src === "utama");
    const years = [2021, 2022, 2023, 2024, 2025];
    const counts = {};
    TOPICS.forEach(t => { counts[t] = years.map(y => main.filter(q => q.year === y && q.topic === t).length); });

    $("#analysisStats").innerHTML = `
      <div class="stat-card"><span class="k">Soal asli</span><span class="v">${main.length}</span><span class="s">lima tahun</span></div>
      <div class="stat-card lav"><span class="k">Soal tambahan</span><span class="v">${all.length - main.length}</span><span class="s">hasil analisis</span></div>
      <div class="stat-card blue"><span class="k">Topik terdeteksi</span><span class="v">${TOPICS.filter(t => counts[t].some(v => v > 0)).length}</span><span class="s">kategori</span></div>
      <div class="stat-card mint"><span class="k">Soal berulang</span><span class="v">18</span><span class="s">konsep sama, opsi diacak</span></div>`;

    let html = `<table class="topic-table"><thead><tr><th>Topik</th>${years.map(y => `<th>${y}</th>`).join("")}<th>Total</th></tr></thead><tbody>`;
    const rows = TOPICS.map(t => ({ t, vals: counts[t], total: counts[t].reduce((a, b) => a + b, 0) }))
      .filter(r => r.total > 0)
      .sort((a, b) => b.total - a.total);
    const max = Math.max(...rows.map(r => r.total), 1);
    rows.forEach(r => {
      html += `<tr><td><b>${r.t}</b></td>`;
      r.vals.forEach(v => {
        const level = v === 0 ? 0 : v <= 1 ? 1 : v <= 3 ? 2 : v <= 6 ? 3 : 4;
        // scale relative within topic total too
        html += `<td><span class="heat h${level}">${v || "·"}</span></td>`;
      });
      html += `<td><b>${r.total}</b></td></tr>`;
    });
    html += "</tbody></table>";
    $("#topicMatrix").innerHTML = html;

    $("#patternList").innerHTML = PATTERNS.map(p => `
      <li><span class="yr">${p.yr}</span><span>${p.text}</span></li>`).join("");

    $("#predictionGrid").innerHTML = PREDICTIONS.map(p => `
      <div class="pred-card">
        <div class="pred-head"><strong>${p.title}</strong><span class="pred-level ${p.level}">${p.level}</span></div>
        <p>${p.why}</p>
        <div class="forms">${p.forms.map(f => `<span>${f}</span>`).join("")}</div>
      </div>`).join("");
  }

  /* ------------------------------------------------------------
     MATERIAL
     ------------------------------------------------------------ */
  function renderMaterial() {
    $("#materialList").innerHTML = MATERIAL.map((m, i) => `
      <details class="mat-item">
        <summary><span class="mat-num">${i + 1}</span>${m.title}</summary>
        <div class="mat-body">
          ${m.sections.map(sec => `<h4>${sec.h}</h4><ul>${sec.items.map(it => `<li>${it}</li>`).join("")}</ul>`).join("")}
        </div>
      </details>`).join("");
  }

  /* ------------------------------------------------------------
     SESSION
     ------------------------------------------------------------ */
  function startSession(key, m, startId) {
    const qs = questionsForSet(key);
    if (!qs.length) return;
    const set = SETS.find(s => s.key === key);
    const startIdx = startId ? qs.findIndex(q => q.id === startId) : -1;
    S = {
      key, mode: m, qs,
      title: set ? set.title : "Paket Soal",
      answers: Array(qs.length).fill(null),
      flagged: [],
      checked: [],
      idx: startIdx > 0 ? startIdx : 0,
      elapsed: 0,
      startedAt: Date.now(),
      finished: false
    };
    if (m === "campur") S.mode = "ujian";
    mode = m;
    showView("quiz");
    renderQuiz();
    startTimer();
    saveSession();
  }

  function startTimer() {
    stopTimer();
    timerHandle = setInterval(() => {
      if (!S || S.finished) return;
      S.elapsed += 1;
      updateTimer();
      if (S.elapsed % 10 === 0) saveSession();
    }, 1000);
    updateTimer();
  }
  function stopTimer() { if (timerHandle) clearInterval(timerHandle); timerHandle = null; }
  function updateTimer() {
    if (!S) return;
    const t = S.elapsed || 0;
    const mm = String(Math.floor(t / 60)).padStart(2, "0");
    const ss = String(t % 60).padStart(2, "0");
    $("#quizTimer").textContent = `${mm}:${ss}`;
  }

  function saveSession() {
    if (!S || S.finished) { localStorage.removeItem(LS_KEY); return; }
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        key: S.key, mode: S.mode, title: S.title, idx: S.idx,
        answers: S.answers, flagged: S.flagged, checked: S.checked, elapsed: S.elapsed
      }));
    } catch (e) { /* ignore quota */ }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      const qs = questionsForSet(d.key);
      if (!qs.length) return null;
      return {
        key: d.key, mode: d.mode, qs, title: d.title || "Paket Soal",
        answers: d.answers.length === qs.length ? d.answers : Array(qs.length).fill(null),
        flagged: d.flagged || [], checked: d.checked || [], idx: d.idx || 0,
        elapsed: d.elapsed || 0, startedAt: Date.now(), finished: false
      };
    } catch (e) { return null; }
  }

  function refreshResumeBanner() {
    const d = loadSession();
    const banner = $("#resumeBanner");
    if (!d) { banner.classList.add("hidden"); return; }
    banner.classList.remove("hidden");
    const done = d.answers.filter(a => a !== null).length;
    $("#resumeText").textContent = ` ${d.title} · ${d.mode === "latihan" ? "latihan" : "ujian"} · ${done}/${d.qs.length} soal terjawab.`;
  }

  /* ------------------------------------------------------------
     QUIZ RENDER
     ------------------------------------------------------------ */
  function renderQuiz() {
    if (!S) return;
    const q = S.qs[S.idx];
    const checked = S.checked.includes(S.idx);
    const answered = S.answers[S.idx] !== null;
    const practice = S.mode === "latihan";

    $("#quizTitle").textContent = S.title;
    $("#quizMeta").textContent = (practice ? "Mode latihan · pembahasan langsung" : "Mode ujian · hasil di akhir");
    $("#quizProgressPill").textContent = `${S.idx + 1} / ${S.qs.length}`;
    $("#qNumber").textContent = `Soal ${S.idx + 1} dari ${S.qs.length}`;
    $("#qTopic").textContent = q.topic;
    $("#qSource").textContent = q.src === "tambahan" ? "Sumber tambahan" : "Sumber utama";
    $("#qSource").classList.toggle("tambahan", q.src === "tambahan");

    const stem = $("#qStem");
    stem.innerHTML = "";
    if (q.scenario) {
      const sc = document.createElement("span");
      sc.className = "scenario";
      sc.textContent = q.scenario;
      stem.appendChild(sc);
    }
    stem.appendChild(document.createTextNode(q.stem));

    const opts = $("#qOptions");
    opts.innerHTML = "";
    q.opts.forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.dataset.i = i;
      if (S.answers[S.idx] === i) b.classList.add("selected");
      if (checked) {
        b.classList.add("locked");
        if (i === q.ans) b.classList.add("correct");
        else if (S.answers[S.idx] === i) b.classList.add("wrong");
        else b.classList.add("dim");
      }
      const mark = checked
        ? (i === q.ans ? `<span class="tag-correct">Kunci</span>` : (S.answers[S.idx] === i ? `<span class="tag-your">Jawabanmu</span>` : ""))
        : "";
      b.innerHTML = `<span class="letter">${LETTERS[i]}</span><span class="opt-text">${text}</span>${mark}`;
      b.onclick = () => selectOption(i);
      opts.appendChild(b);
    });

    const fb = $("#qFeedback");
    const ex = $("#qExplain");
    if (practice && checked) {
      const ok = S.answers[S.idx] === q.ans;
      fb.classList.remove("hidden", "ok", "bad");
      fb.classList.add(ok ? "ok" : "bad");
      fb.innerHTML = `<span class="fb-icon">${ok ? "✓" : "✕"}</span><span>${ok ? "Tepat! Jawaban kamu benar." : "Belum tepat. Kunci: " + LETTERS[q.ans] + "."}</span>`;
      ex.classList.remove("hidden");
      ex.innerHTML = `
        <div class="explain-head"><span>Pembahasan</span></div>
        <p>${q.exp}</p>
        <ul class="opt-notes">
          ${q.opts.map((o, i) => `
            <li class="${i === q.ans ? "is-key" : ""}">
              <span class="on-letter">${LETTERS[i]}</span>
              <span><b>${i === q.ans ? "Benar" : "Kurang tepat"}:</b> ${q.notes[i]}</span>
            </li>`).join("")}
        </ul>`;
    } else {
      fb.classList.add("hidden");
      ex.classList.add("hidden");
    }

    // footer
    const fr = $("#footerRight");
    fr.innerHTML = "";
    if (practice) {
      if (!checked) {
        const btn = document.createElement("button");
        btn.className = "btn btn-primary";
        btn.textContent = "Cek jawaban";
        btn.disabled = !answered;
        btn.onclick = checkAnswer;
        fr.appendChild(btn);
      } else {
        const btn = document.createElement("button");
        btn.className = "btn btn-ok";
        btn.textContent = S.idx === S.qs.length - 1 ? "Lihat analisis hasil" : "Soal berikutnya →";
        btn.onclick = () => { S.idx === S.qs.length - 1 ? finishQuiz(true) : nextQuestion(); };
        fr.appendChild(btn);
      }
    } else {
      const next = document.createElement("button");
      next.className = "btn btn-primary";
      if (S.idx === S.qs.length - 1) {
        next.textContent = "Selesai & lihat hasil";
        next.onclick = () => finishQuiz(false);
      } else {
        next.textContent = "Berikutnya →";
        next.onclick = nextQuestion;
      }
      fr.appendChild(next);
    }

    $("#prevBtn").disabled = S.idx === 0;
    const flag = $("#flagBtn");
    const isFlagged = S.flagged.includes(S.idx);
    flag.classList.toggle("is-flagged", isFlagged);
    flag.textContent = isFlagged ? "⚑ Ditandai" : "⚑ Tandai ragu";

    const bm = $("#bookmarkBtn");
    const bmSaved = isBookmarked(q.id);
    bm.classList.toggle("is-saved", bmSaved);
    bm.textContent = bmSaved ? "★ Disimpan" : "☆ Bookmark";
    bm.title = bmSaved ? "Hapus dari bookmark" : "Simpan soal untuk ditanyakan nanti";

    const practiceDone = S.checked.length > 0;
    $("#submitBtn").classList.toggle("hidden", practice);
    const prb = $("#practiceResultBtn");
    prb.classList.toggle("hidden", !practice);
    prb.disabled = !practiceDone;

    $("#asideNote").innerHTML = practice
      ? "<b>Mode latihan.</b> Pilih jawaban lalu klik <b>Cek jawaban</b>. Pembahasan setiap opsi akan muncul sebelum kamu lanjut."
      : "<b>Mode ujian.</b> Jawaban tidak dikonfirmasi sampai kamu menekan tombol selesai. Kamu masih bisa mengubah jawaban.";

    renderNav();
    const pct = ((S.idx + 1) / S.qs.length) * 100;
    $("#quizProgressBar").style.width = pct + "%";
    saveSession();
  }

  function renderNav() {
    const grid = $("#navGrid");
    grid.innerHTML = "";
    S.qs.forEach((q, i) => {
      const b = document.createElement("button");
      b.className = "nav-dot";
      b.textContent = i + 1;
      if (S.answers[i] !== null) b.classList.add("answered");
      if (i === S.idx) b.classList.add("current");
      if (S.flagged.includes(i)) b.classList.add("flagged");
      if (S.checked.includes(i)) {
        b.classList.remove("answered");
        b.classList.add(S.answers[i] === q.ans ? "correct" : "wrong");
      }
      b.onclick = () => { S.idx = i; renderQuiz(); };
      grid.appendChild(b);
    });
    const answered = S.answers.filter(a => a !== null).length;
    $("#answeredCount").textContent = `${answered} terjawab`;
  }

  function selectOption(i) {
    if (!S) return;
    const checked = S.checked.includes(S.idx);
    if (S.mode === "latihan" && checked) return;
    S.answers[S.idx] = i;
    renderQuiz();
  }

  function checkAnswer() {
    if (!S || S.answers[S.idx] === null) return;
    if (!S.checked.includes(S.idx)) S.checked.push(S.idx);
    renderQuiz();
  }

  function nextQuestion() {
    if (!S) return;
    if (S.idx < S.qs.length - 1) S.idx++;
    renderQuiz();
  }
  function prevQuestion() {
    if (!S) return;
    if (S.idx > 0) S.idx--;
    renderQuiz();
  }

  function toggleFlag() {
    if (!S) return;
    const i = S.idx;
    const p = S.flagged.indexOf(i);
    if (p >= 0) S.flagged.splice(p, 1);
    else S.flagged.push(i);
    renderQuiz();
  }

  $("#prevBtn").onclick = prevQuestion;
  $("#flagBtn").onclick = toggleFlag;

  function finishQuiz(fromPractice) {
    if (!S) return;
    const blanks = S.answers.filter(a => a === null).length;
    const msg = blanks > 0
      ? `Masih ada ${blanks} soal yang belum dijawab. Yakin ingin menyelesaikan sekarang?`
      : "Semua soal sudah dijawab. Tampilkan analisis hasil sekarang?";
    openModal("Selesaikan sesi?", msg, [
      { label: "Kembali mengerjakan", kind: "ghost" },
      {
        label: "Ya, lihat hasil", kind: "primary", onClick: () => {
          S.finished = true;
          stopTimer();
          localStorage.removeItem(LS_KEY);
          buildResult();
          showView("result");
        }
      }
    ]);
  }

  $("#submitBtn").onclick = () => finishQuiz(false);
  $("#practiceResultBtn").onclick = () => finishQuiz(true);

  /* exit quiz */
  function openExitModal() {
    openModal("Keluar dari sesi?", "Progresmu akan disimpan dan bisa dilanjutkan dari beranda.", [
      { label: "Batal", kind: "ghost", onClick: () => { pendingNav = null; } },
      {
        label: "Keluar", kind: "primary", onClick: () => {
          stopTimer();
          saveSession();
          refreshResumeBanner();
          const dest = pendingNav || "home";
          pendingNav = null;
          showView(dest);
        }
      }
    ]);
  }
  $("#quizExit").onclick = () => {
    pendingNav = null;
    openExitModal();
  };

  /* keyboard */
  document.addEventListener("keydown", e => {
    if (!S || views.quiz.classList.contains("hidden")) return;
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key >= "1" && e.key <= "5") selectOption(Number(e.key) - 1);
    else if (e.key === "ArrowRight") nextQuestion();
    else if (e.key === "ArrowLeft") prevQuestion();
    else if (e.key === "Enter") {
      if (S.mode === "latihan" && !S.checked.includes(S.idx) && S.answers[S.idx] !== null) checkAnswer();
      else if (S.mode === "latihan" && S.checked.includes(S.idx)) {
        S.idx === S.qs.length - 1 ? finishQuiz(true) : nextQuestion();
      } else nextQuestion();
    }
  });

  /* ------------------------------------------------------------
     RESULT
     ------------------------------------------------------------ */
  function buildResult() {
    if (!S) return;
    const total = S.qs.length;
    let correct = 0, wrong = 0, blank = 0;
    S.qs.forEach((q, i) => {
      if (S.answers[i] === null) blank++;
      else if (S.answers[i] === q.ans) correct++;
      else wrong++;
    });
    const pct = Math.round((correct / total) * 100);

    const byTopic = {};
    S.qs.forEach((q, i) => {
      if (!byTopic[q.topic]) byTopic[q.topic] = { total: 0, correct: 0, wrong: 0, blank: 0 };
      const t = byTopic[q.topic];
      t.total++;
      if (S.answers[i] === null) t.blank++;
      else if (S.answers[i] === q.ans) t.correct++;
      else t.wrong++;
    });

    lastResult = { pct, correct, wrong, blank, total, byTopic, mode: S.mode, elapsed: S.elapsed, title: S.title, qs: S.qs, answers: S.answers.slice(), flagged: S.flagged.slice(), key: S.key };
    reviewFilter = "all";
    renderResult();
  }

  function predicate(pct) {
    if (pct >= 85) return { label: "Sangat baik", text: "Pemahamanmu sudah kuat. Pertahankan dengan latihan campuran dan soal prediksi." };
    if (pct >= 70) return { label: "Baik", text: "Dasar sudah terbentuk. Rapikan topik dengan akurasi terendah agar lebih stabil." };
    if (pct >= 55) return { label: "Cukup", text: "Sebagian konsep sudah masuk, tetapi masih ada celah. Fokus pada topik dengan bar merah." };
    return { label: "Perlu penguatan", text: "Jangan langsung ulang semua. Baca rangkuman materi per topik, lalu kerjakan ulang paket yang sama." };
  }

  function renderResult() {
    const r = lastResult;
    if (!r) return;
    const pr = predicate(r.pct);

    $("#resultEyebrow").textContent = `${r.mode === "latihan" ? "Mode latihan" : "Mode ujian"} · ${r.title}`;
    $("#resultTitle").textContent = pr.label + "!";
    $("#resultSummary").textContent = pr.text;
    $("#scoreValue").textContent = r.pct + "%";
    $("#scoreLabel").textContent = "Skor akhir";
    const ring = $("#scoreRing");
    ring.style.background = `conic-gradient(#D5799F ${r.pct * 3.6}deg, #EDD3DF 0deg)`;

    const mins = Math.floor(r.elapsed / 60), secs = r.elapsed % 60;
    $("#resultBadges").innerHTML = `
      <span class="ok">${r.correct} benar</span>
      <span class="bad">${r.wrong} salah</span>
      <span>${r.blank} kosong</span>
      <span class="lav">${mins}m ${String(secs).padStart(2, "0")}s</span>
      <span>${r.flagged.length} ditandai</span>`;

    $("#resultStats").innerHTML = `
      <div class="stat-card"><span class="k">Total soal</span><span class="v">${r.total}</span><span class="s">dikerjakan</span></div>
      <div class="stat-card mint"><span class="k">Akurasi</span><span class="v">${r.pct}%</span><span class="s">${r.correct} dari ${r.total}</span></div>
      <div class="stat-card blue"><span class="k">Rata-rata waktu</span><span class="v">${r.total ? Math.round(r.elapsed / r.total) : 0}s</span><span class="s">per soal</span></div>
      <div class="stat-card lav"><span class="k">Topik diuji</span><span class="v">${Object.keys(r.byTopic).length}</span><span class="s">kategori materi</span></div>`;

    const topics = Object.entries(r.byTopic).map(([t, v]) => ({ t, ...v, acc: Math.round((v.correct / v.total) * 100) }))
      .sort((a, b) => b.total - a.total);
    $("#topicBars").innerHTML = topics.map(t => {
      const cls = t.acc >= 75 ? "" : t.acc >= 50 ? "mid" : "low";
      return `<div class="topic-bar">
        <div class="tb-head"><b>${t.t}</b><span>${t.correct}/${t.total} · ${t.acc}%</span></div>
        <div class="tb-track"><i class="${cls}" style="width:${t.acc}%"></i></div>
      </div>`;
    }).join("");

    const strong = topics.filter(t => t.total >= 2 && t.acc >= 75).sort((a, b) => b.acc - a.acc)[0];
    const weak = topics.filter(t => t.acc < 70).sort((a, b) => a.acc - b.acc)[0];
    let insight = "";
    if (strong) insight += `<b>Kekuatan:</b> ${strong.t} (${strong.acc}% benar). `;
    if (weak) insight += `<b>Perlu diperbaiki:</b> ${weak.t} (${weak.acc}% benar, ${weak.wrong + weak.blank} soal belum tepat). `;
    if (!weak) insight += "Tidak ada topik dengan akurasi di bawah 70%. Pertahankan dengan soal prediksi dan paket campuran.";
    if (r.blank > 0) insight += ` Ada ${r.blank} soal kosong — coba jawab semua di latihan berikutnya agar analisis lebih akurat.`;
    $("#insightBox").innerHTML = insight;

    const steps = [];
    if (weak) {
      steps.push(`Baca ulang rangkuman <b>${weak.t}</b>, lalu kerjakan 5–10 soal topik itu dipaket prediksi.`);
      steps.push(`Buat tabel kecil: obat → golongan → tempat kerja/mekanisme → efek samping khas. Ini format yang paling sering ditanyakan.`);
    } else {
      steps.push("Kerjakan paket campuran semua tahun untuk menguji konsistensi pemahaman.");
    }
    if (r.mode === "latihan") steps.push("Ulangi paket yang sama dalam mode ujian. Bandingkan skornya — biasanya turun sedikit karena tanpa pembahasan.");
    else steps.push("Untuk soal yang salah, buka pembahasan lalu jelaskan ulang dengan bahasamu sendiri. Jika bisa menjelaskan, berarti sudah paham.");
    if (r.blank > 0) steps.push(`Biasakan tidak mengosongkan jawaban. Di ujian, eliminasi 2 opsi lalu pilih yang paling masuk akal.`);
    $("#nextSteps").innerHTML = steps.map(s => `<li><span>${s}</span></li>`).join("");

    renderReview();
  }

  function renderReview() {
    const r = lastResult;
    if (!r) return;
    const list = $("#reviewList");
    list.innerHTML = "";
    const items = r.qs.map((q, i) => ({ q, i })).filter(({ q, i }) => {
      const a = r.answers[i];
      if (reviewFilter === "wrong") return a !== null && a !== q.ans;
      if (reviewFilter === "blank") return a === null;
      if (reviewFilter === "flagged") return r.flagged.includes(i);
      return true;
    });
    if (!items.length) {
      list.innerHTML = `<p style="font-size:13px;color:var(--muted);padding:10px 0">Tidak ada soal pada filter ini. Bagus!</p>`;
      return;
    }
    items.forEach(({ q, i }) => {
      const a = r.answers[i];
      const status = a === null ? "blank" : a === q.ans ? "ok" : "bad";
      const icon = status === "ok" ? "✓" : status === "bad" ? "✕" : "–";
      const det = document.createElement("details");
      det.className = "review-item";
      det.innerHTML = `
        <summary>
          <span class="rv-status ${status}">${icon}</span>
          <span class="rv-stem"><b>${i + 1}.</b> ${q.stem}</span>
          <span class="rv-topic">${q.topic}</span>
        </summary>
        <div class="rv-body">
          <div class="rv-tools">
            <button class="btn btn-ghost btn-small bookmark-btn${isBookmarked(q.id) ? " is-saved" : ""}" data-bm-inline="${q.id}">${isBookmarked(q.id) ? "★ Disimpan" : "☆ Bookmark"}</button>
          </div>
          ${q.scenario ? `<p class="rv-full" style="background:#FFFAF1;border:1px solid #F7E9C9;border-radius:10px;padding:10px 12px">${q.scenario}</p>` : ""}
          <p class="rv-full">${q.stem}</p>
          <div class="rv-opts">
            ${q.opts.map((o, oi) => {
              const cls = oi === q.ans ? "correct" : (a === oi ? "picked-wrong" : "");
              return `<div class="rv-opt ${cls}"><span class="l">${LETTERS[oi]}</span><span>${o}</span></div>`;
            }).join("")}
          </div>
          <div class="rv-exp">
            <b>Kunci: ${LETTERS[q.ans]}.</b> ${q.exp}
            <ul class="opt-notes">
              ${q.opts.map((o, oi) => `
                <li class="${oi === q.ans ? "is-key" : ""}">
                  <span class="on-letter">${LETTERS[oi]}</span>
                  <span><b>${oi === q.ans ? "Benar" : "Kurang tepat"}:</b> ${q.notes[oi]}</span>
                </li>`).join("")}
            </ul>
          </div>
        </div>`;
      list.appendChild(det);
    });
  }

  $("#reviewFilter").addEventListener("click", e => {
    const b = e.target.closest("[data-rfilter]");
    if (!b) return;
    reviewFilter = b.dataset.rfilter;
    $$("#reviewFilter .chip").forEach(c => c.classList.toggle("is-active", c === b));
    renderReview();
  });

  $("#reviewList").addEventListener("click", e => {
    const b = e.target.closest("[data-bm-inline]");
    if (!b) return;
    e.preventDefault();
    const saved = toggleBookmark(b.dataset.bmInline);
    b.classList.toggle("is-saved", saved);
    b.textContent = saved ? "★ Disimpan" : "☆ Bookmark";
    showToast(saved ? "Soal disimpan. Buka menu Bookmark untuk melihatnya." : "Bookmark dihapus.");
  });

  $("#retryBtn").onclick = () => {
    if (!lastResult) return;
    startSession(lastResult.key, lastResult.mode);
  };

  /* ------------------------------------------------------------
     NAV / INIT
     ------------------------------------------------------------ */
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-nav]");
    if (!b) return;
    e.preventDefault();
    const target = b.dataset.nav;
    const inQuiz = S && !S.finished && !views.quiz.classList.contains("hidden");
    if (inQuiz && target !== "quiz") {
      pendingNav = target;
      openExitModal();
      return;
    }
    showView(target);
  });

  $("#heroStart").onclick = () => startSession("tambahan", mode === "ujian" ? "ujian" : "latihan");

  $("#yearFilter").addEventListener("click", e => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    yearFilter = b.dataset.filter;
    $$("#yearFilter .chip").forEach(c => c.classList.toggle("is-active", c === b));
    applyYearFilter();
  });

  document.addEventListener("click", e => {
    const start = e.target.closest("[data-start]");
    if (start) {
      const key = start.dataset.start;
      const set = SETS.find(s => s.key === key);
      const m = mode;
      if (set && set.type === "campur") {
        openModal("Mulai paket campuran?", `${set.title} berisi ${setCount(set)} soal. Sesi ini bisa memakan waktu cukup lama.`, [
          { label: "Batal", kind: "ghost" },
          { label: "Mulai", kind: "primary", onClick: () => startSession(key, "ujian") }
        ]);
      } else {
        startSession(key, m);
      }
    }
  });

  $$(".mode-btn").forEach(b => {
    b.addEventListener("click", () => {
      mode = b.dataset.mode;
      $$(".mode-btn").forEach(x => x.classList.toggle("is-active", x === b));
      $$("[data-start]").forEach(btn => {
        if (!btn.textContent.startsWith("Mulai")) return;
        btn.textContent = btn.textContent.replace(/Latihan|Ujian/, mode === "latihan" ? "Latihan" : "Ujian");
      });
    });
  });

  $("#resumeBtn").onclick = () => {
    const d = loadSession();
    if (!d) return;
    S = d;
    mode = d.mode;
    showView("quiz");
    renderQuiz();
    startTimer();
  };
  $("#discardBtn").onclick = () => {
    localStorage.removeItem(LS_KEY);
    refreshResumeBanner();
  };

  // init
  renderHeroStats();
  renderSets();
  renderAnalysis();
  renderMaterial();
  renderBookmarkPage();
  refreshBookmarkUI();
  refreshResumeBanner();
})();
