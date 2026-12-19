// Panduan belajar mandiri. Semua catatan hanya hidup di tab ini.
(() => {
  'use strict';
  const {code, rows, target, fallback, moodle} = {
  "code": "SFT 401",
  "rows": [
    [
      "01",
      "Dasar audit",
      "Tujuan",
      "Bukti",
      "Simpulan",
      "Pernyataan mana yang masih belum didukung oleh bukti?"
    ],
    [
      "02",
      "Siklus audit",
      "Perencanaan",
      "Pengujian",
      "Tindak lanjut",
      "Bukti apa yang diperlukan sebelum melanjutkan ke tahap berikut?"
    ],
    [
      "03",
      "Etika auditor",
      "Kepentingan",
      "Ancaman",
      "Pengamanan",
      "Apa yang dapat menjaga independensi auditor ketika muncul konflik?"
    ],
    [
      "04",
      "Risiko audit",
      "Kemungkinan",
      "Dampak",
      "Prioritas",
      "Risiko mana yang harus diuji lebih dahulu jika sumber daya terbatas?"
    ],
    [
      "05",
      "Perencanaan",
      "Lingkup",
      "Kriteria",
      "Prosedur",
      "Bagaimana perubahan ruang lingkup memengaruhi bukti yang perlu diminta?"
    ],
    [
      "06",
      "Kontrol umum TI",
      "Otorisasi",
      "Perubahan",
      "Jejak bukti",
      "Apakah catatan perubahan menyertakan bukti persetujuan yang memadai?"
    ],
    [
      "07",
      "Integritas data",
      "Masukan",
      "Keluaran",
      "Selisih",
      "Selisih mana yang dapat dijelaskan dan mana yang masih perlu ditelusuri?"
    ],
    [
      "09",
      "Hak akses",
      "Data pegawai",
      "Tiket",
      "Catatan akses",
      "Apakah tanggal tiket ditutup sama dengan tanggal pencabutan akses?"
    ],
    [
      "10",
      "COBIT",
      "Sasaran",
      "Kontrol",
      "Bukti",
      "Bagaimana membuktikan kontrol mendukung sasaran tata kelola?"
    ],
    [
      "11",
      "Analitik audit",
      "Catatan",
      "Pencocokan",
      "Pengecualian",
      "Kapan kesalahan pencocokan menghasilkan temuan semu?"
    ],
    [
      "12",
      "Kertas kerja",
      "Prosedur",
      "Bukti",
      "Hasil uji",
      "Dapatkah auditor lain mengulang pengujian dari kertas kerja ini?"
    ],
    [
      "13",
      "Temuan",
      "Kriteria",
      "Kondisi",
      "Dampak",
      "Bagian mana yang telah terbukti dan mana yang masih berupa dugaan sebab?"
    ],
    [
      "14",
      "Tindak lanjut",
      "Perbaikan",
      "Verifikasi",
      "Status",
      "Apakah bukti baru cukup untuk menutup temuan?"
    ],
    [
      "15",
      "Pelaporan",
      "Temuan",
      "Audiens",
      "Pesan",
      "Bagaimana menjaga batas bukti ketika meringkas laporan untuk pimpinan?"
    ]
  ],
  "target": "#module > .moduleHead,main > #p09",
  "fallback": "01",
  "moodle": [
    72479,
    72480,
    72481,
    72482,
    72483,
    72484,
    72485,
    72487,
    72488,
    72489,
    72490,
    72491,
    72492,
    72493
  ]
};
  const notes = new Map();
  const byID = new Map(rows.map(row => [row[0],row]));
  const app = document.createElement('div');
  app.setAttribute('data-panduan-belajar',code);
  app.style.cssText = 'display:block;grid-column:1/-1;min-width:0;width:100%;margin:14px 0 20px';
  const view = app.attachShadow({mode:'open'});
  const [course,about,goals,simSelector,extra] = ["Audit Sistem Informasi", "Tentukan risiko, periksa bukti, dan nilai apakah temuan audit mendukung rekomendasi yang akan disampaikan kepada pengelola sistem.", ["Hubungkan tujuan audit dengan bukti yang diperlukan.", "Tentukan urutan langkah audit beserta dasar keputusannya.", "Kenali ancaman terhadap independensi auditor.", "Prioritaskan pengujian berdasarkan kemungkinan dan dampak.", "Tentukan batas pemeriksaan dan kriteria audit.", "Periksa kecukupan bukti pengendalian umum TI.", "Telusuri selisih antara masukan dan keluaran aplikasi.", "Bedakan keterlambatan pencabutan akses dari kekurangan bukti.", "Hubungkan sasaran tata kelola dengan kontrol dan bukti.", "Nilai risiko kesalahan saat mencocokkan data audit.", "Susun jejak pengujian yang dapat diulang.", "Pisahkan kondisi, kriteria, sebab, dan dampak temuan.", "Nilai apakah bukti perbaikan cukup untuk menutup temuan.", "Sesuaikan pesan laporan dengan bukti dan pembacanya."], "#kontrol,#simulasi", false];
  const mast=document.createElement('div'), topView=mast.attachShadow({mode:'open'});
  const end=document.createElement('div'), endView=end.attachShadow({mode:'open'});
  mast.dataset.kelas=code;end.dataset.evaluasi=code;
  const sheet=document.createElement('style');
  sheet.textContent=`
    body.kelas{background:#f8f5ef;color:#242d34;font-family:system-ui,sans-serif}
    .kelas:not(.lihat) > header,.kelas #navigation,.kelas #nav,.kelas .layout>aside,.kelas main>nav#modules,.kelas main>.moduleNav,.kelas main:has(#pt-guide)>.hero,.kelas #forumLink,.kelas .hero-actions{display:none!important}
    .kelas .layout{display:block!important;padding-top:0;margin-top:0}
    .kelas .layout,.kelas>main,.kelas>main.wrap,.kelas>[data-kelas]{box-sizing:border-box;width:min(1140px,94%);max-width:1140px;margin-inline:auto;padding-inline:0}
    .kelas>#main.wrap{padding:0 0 28px}.kelas>main,.kelas .layout>main{padding-top:0;margin-top:0;min-width:0}
    .kelas main h2,.kelas main #title,.kelas #p09 h1{font-family:Georgia,serif;letter-spacing:-.025em;line-height:1.16;text-wrap:balance;font-size:clamp(24px,3vw,35px);margin-block:7px 12px}
    .kelas main :is(.card,.paper,.case,.simulation,.overview){border-radius:15px;border-color:#dfd7cb}
    .kelas main :is(.card,.case,.overview,.paper,.simulation) p{line-height:1.58}
    .kelas [data-evaluasi]{grid-column:1/-1;min-width:0;margin:24px 0 16px}
    .kelas .suplement{background:#fffdf9;border:1px solid #dfd7cb;padding:12px 16px;margin-block:12px;border-radius:13px}
    .kelas .suplement>summary{color:#863919;font:650 15px/1.5 system-ui;cursor:pointer}
    .kelas main :is(button,input,select,textarea){font-family:system-ui,sans-serif}
    .kelas main :is(button.primary,button#run,button#sendPost){background:#98411f;color:#fff}
    .kelas main :is(input[type=range],input[type=checkbox],input[type=radio]){accent-color:#98411f}
    .kelas main button:not([hidden]){border-radius:9px}
    .kelas main :focus-visible{outline:3px solid #bc5125;outline-offset:3px}
    @media(max-width:600px){.kelas main .case,.kelas main .overview{padding:14px}.kelas #case-figure img{max-height:200px;object-fit:cover}.kelas .layout>main{padding-inline:0}.kelas main{overflow-wrap:anywhere}}
  `;
  document.head.append(sheet);
  function jump(el){
    if(!el)return;
    el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
  }
  function assessment(){
    node('.test').open=true;jump(end);
  }
  function comments(){
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    if(forum?.hidden)document.getElementById('explore')?.click();
    jump(forum);
  }
  function start(){jump(document.querySelector(simSelector)||document.querySelector('main'))}
  function heading(id){
    const pos=rows.findIndex(r=>r[0]===id);
    const arrow=(row,sign,label)=>row?`<a href="${href(row[0])}" aria-label="${label} · P${row[0]}" title="${row[1]}">${sign}</a>`:`<span aria-hidden="true">${sign}</span>`;
    topView.innerHTML=`<style>
      *{box-sizing:border-box}:host{display:block;font:15px/1.5 system-ui,sans-serif;color:#242d34;padding:18px 0 22px;text-align:left}
      .hero{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 20px}
      img{width:clamp(114px,13vw,154px);grid-area:1/2/3/3;mix-blend-mode:multiply}
      h1{font:700 clamp(28px,3.3vw,44px)/1.06 Georgia,serif;letter-spacing:-.036em;margin:6px 0 0;text-wrap:balance}
      small{font-size:12px;letter-spacing:.09em;color:#94401e;font-weight:750;text-transform:uppercase}
      p{margin:0;max-width:82ch;color:#475765;text-wrap:pretty}
      nav,.actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
      nav{border-top:1px solid #dacfc0;padding-top:14px;margin-top:15px}
      .actions{margin-left:auto}
      button,a,span,select{display:inline-flex;align-items:center;justify-content:center;min-height:42px;background:#fffefa;
        color:#293e51;text-decoration:none;border:1px solid #d8cdbc;border-radius:10px;cursor:pointer;font:650 14px system-ui;padding:7px 13px}
      select{width:min(30vw,330px);text-overflow:ellipsis;font-size:16px}
      span,nav>a{width:42px;font-size:20px}span{opacity:.45;cursor:default}
      .more{font-size:13px;text-decoration:underline;background:none;border:none;padding:0 0 0 8px;min-height:26px;color:#8e3e1d}
      .primary{background:#9a411f;color:white;border-color:#9a411f}
      :is(button,a,select):hover{border-color:#9a411f;background:#fbe6d6;color:#7a3013}
      :focus-visible{outline:3px solid #b14f24;outline-offset:2px}
      @media(max-width:900px){select{flex:1;min-width:0;width:0}.actions{width:100%}.actions button{flex:1}}
      @media(max-width:600px){:host{padding:12px 0 16px}.hero{gap:8px}small{font-size:10px}img{width:75px;grid-row:1}h1{font-size:24px}p{grid-column:1/-1;font-size:14px}nav{margin-top:10px;padding-top:10px}nav,.actions{gap:5px}button,select{padding:5px 7px}button{font-size:13px}.actions button:first-child{flex:1.5}}
    </style><div class="hero"><div><small>${code} · ${rows.length} pertemuan</small><h1>${course}</h1></div>
    <img alt="" src="data:image/jpeg;base64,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">
    <p>${about}${extra?'<button class="more" aria-expanded="'+document.body.classList.contains('lihat')+'">Lihat pengantar</button>':code==='SFT 401'?'<a class="more" href="hub.html#daftar">Semua pertemuan</a>':''}</p></div>
    <nav aria-label="Navigasi belajar">${arrow(rows[pos-1],'←','Sebelumnya')}
      <select aria-label="Pilih pertemuan">${rows.map(([n,t])=>`<option value="${n}" ${n===id?'selected':''}>P${n} · ${t}</option>`).join('')}</select>
      ${arrow(rows[pos+1],'→','Berikutnya')}<button class="search" aria-haspopup="dialog">Cari topik</button>
      <div class="actions"><button class="primary">Simulasi ↓</button><button class="eval">Evaluasi</button><button class="reviews">Ulasan</button></div>
    </nav>`;
    const get=s=>topView.querySelector(s);
    get('select').onchange=e=>{location.href=href(e.target.value)};
    get('.primary').onclick=start;get('.eval').onclick=assessment;get('.reviews').onclick=comments;
    get('.search').onclick=()=>node('.open').click();
    if(extra){
      const more=get('.more');
      const toggle=show=>{more.textContent=show?'Tutup pengantar':'Lihat pengantar';more.setAttribute('aria-expanded',show)};
      toggle(document.body.classList.contains('lihat'));
      more.onclick=()=>toggle(document.body.classList.toggle('lihat'));
    }
  }
  function fold(selector,label){
    const piece=document.querySelector(selector);
    if(!piece)return;
    let wrap=piece.parentNode;
    if(!wrap.classList.contains('suplement')){
      wrap=document.createElement('details');wrap.className='suplement';
      const text=document.createElement('summary');text.textContent=label;
      piece.before(wrap);wrap.append(text,piece);
      wrap.open=selector==='#kuis-p01'&&new URLSearchParams(location.search).get('kuis')==='1';
    }
    wrap.hidden=piece.hidden;
  }
  function layout(){
    if(!mast.isConnected){
      (document.querySelector('body>header')||main).before(mast);
      document.body.classList.add('kelas');
    }
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    const guide=document.getElementById('pt-guide');
    if(guide&&forum&&(guide.compareDocumentPosition(forum)&Node.DOCUMENT_POSITION_PRECEDING))guide.after(forum);
    if(forum){if(forum.previousElementSibling!==end)forum.before(end)}
    else if(!end.isConnected)main.append(end);
    for(const e of main.querySelectorAll('h2 + div,h1 + div,[data-panduan-belajar]+div')){
      if(e!==app&&e!==end&&e.shadowRoot?.querySelector('button')&&e!==forum)e.hidden=true;
    }
    if(code==='PMB 102'){
      fold('#guide','Panduan dan contoh perjalanan');fold('#website-pendamping','Situs pendamping');fold('#watch','Hal yang perlu diamati');
    }
    if(code==='PAR 307')fold('#lesson .guide','Panduan membaca kasus');
    if(code==='PAR 103')fold('#kuis-p01','Kuis lengkap pertemuan 01');
  }
  const node = selector => view.querySelector(selector)||endView.querySelector(selector);
  const style = `
    :host{isolation:isolate;color-scheme:light}
    *{box-sizing:border-box}
    .panel,dialog{font:normal 15px/1.48 system-ui,sans-serif;text-align:left;color:#172f47;letter-spacing:normal}
    .panel{container-type:inline-size;overflow:hidden;background:#fff;border:1px solid #d2dee8;border-radius:16px;box-shadow:0 3px 9px #193d5109}
    .bar,.tools,.end{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;justify-content:space-between}
    .bar{background:#233e51;color:white;padding:11px 16px;border-left:5px solid #de793e}
    .bar b{font-size:13px;letter-spacing:.055em;text-transform:uppercase}
    .tools{justify-content:flex-start}
    button,a,input,textarea{font:inherit;color:inherit}
    button,a{font-size:14px;cursor:pointer;font-weight:670;text-underline-offset:3px}
    button{border:0;background:none;border-radius:9px;min-height:36px;padding:6px 10px}
    .bar button{background:#ffffff1c;border:1px solid #ffffff60}
    .bar button:hover{background:#ffffff35}
    :focus-visible{outline:3px solid #f38131;outline-offset:2px}
    .body{padding:14px 16px 10px}
    .q{margin:0 0 12px;font-size:clamp(16px,2.2cqi,19px);line-height:1.4;font-weight:700;text-wrap:pretty}
    ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;gap:22px;margin:0;padding:0}
    li{position:relative;display:flex;align-items:center;gap:9px;background:#e9f2ff;color:#244b77;border-radius:11px;padding:11px;font-size:14px;font-weight:660;overflow-wrap:anywhere}
    li:nth-child(2){background:#fff0df;color:#843506}
    li:nth-child(3){background:#f0edfd;color:#4d3d83}
    li:not(:last-child)::after{content:"→";position:absolute;right:-20px;width:18px;text-align:center;color:#86654c;font-size:18px}
    svg{flex:none;width:25px;height:25px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    details{margin-top:9px}summary{cursor:pointer;font-weight:650;font-size:14px;padding:5px 0;color:#994316}
    .hint{margin:6px 0 12px;color:#415b6b}
    .notes{display:grid;gap:10px;grid-template-columns:1fr 1fr}
    label{display:block;font-weight:630}
    input,textarea{display:block;margin-top:5px;resize:vertical;font:400 16px/1.5 system-ui;color:#142f46;background:#fff;padding:9px 11px;border-radius:8px;border:1px solid #9eafbe;width:100%;min-width:0}
    .end{margin:10px 0 4px}.end span{flex:1 1 200px;font-size:13px;color:#4a606c}
    .save{background:#173747;color:white;padding:9px 14px}.save:disabled{opacity:.5;cursor:default}
    dialog{width:min(94vw,660px);padding:20px;border:none;border-radius:18px;box-shadow:0 16px 50px #16263e45;max-height:85dvh}
    dialog::backdrop{background:#102337a8}
    dialog button{background:#ecf1f5}
    dialog strong{font-size:20px}
    .menu{display:grid;gap:7px;margin-top:14px}
    .menu a{display:flex;gap:12px;text-decoration:none;color:#173747;align-items:center;background:#f4f7fa;padding:10px 12px;border-radius:9px}
    .menu a:hover,.menu a[aria-current]{background:#ffeddb;color:#843506}
    .menu small{display:block;font-size:13px;font-weight:440}
    @container(max-width:550px){.body{padding:12px}.bar{padding:8px 12px}.bar b{font-size:12px}ol{grid-template-columns:1fr;gap:8px}li{padding:7px 11px}li:not(:last-child)::after{content:none}li svg{width:21px;height:21px}.notes{grid-template-columns:1fr}.q{font-size:16px}}
    .story{margin:4px 0 10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px}
    .story strong{font-size:15px;font-weight:720;line-height:1.35}
    .story small,.detail small{font-size:12px;display:block;color:#506575}
    .story .play,.judge{color:white;background:#173747;padding:8px 14px}
    .play:hover,.judge:hover{background:#295576}
    .flow li{padding:0;align-items:stretch;flex-direction:column;transition:background-color .3s}
    .flow li::after{top:calc(50% - 14px)}
    .flow .step{display:flex;width:100%;align-items:center;gap:9px;text-align:left;padding:10px;line-height:1.28;overflow-wrap:anywhere;min-width:0}
    .flow .step:hover{background:#ffffff70}
    .step svg{width:46px;height:46px;background:#ffffffdb;padding:5px;border-radius:12px;stroke-width:1.5}
    .step small{font-weight:650;display:block;font-size:11px;letter-spacing:.09em;margin-bottom:4px}
    .flow .chosen{box-shadow:inset 0 0 0 2px currentColor}
    .flow .chosen:not(:last-child)::after{color:#a64000}
    .step span{min-width:0}
    .detail{padding:0 12px 12px;color:#233d52;font-size:14px;font-weight:450;line-height:1.45}
    .storyNav{display:flex;gap:5px;align-items:center;margin:9px 0;flex-wrap:wrap}
    .storyNav button,.retry{color:#163747;background:#e8eff3}
    .storyNav span{margin-right:auto;font-size:13px;font-weight:650}
    .storyNav button:disabled{opacity:.45;cursor:default}
    .test{margin-top:12px;padding-top:8px;border-top:1px solid #dbe6ed}
    .test summary{color:#214978}
    .test fieldset{border:0;min-width:0;padding:0;margin:10px 0}
    .test legend{font-weight:700;margin:0 0 10px;padding:0;font-size:16px}
    .answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .answers label{display:flex;position:relative;align-items:center;gap:10px;font-weight:480;font-size:14px;line-height:1.4;padding:10px;border:1px solid #c4d4e2;border-radius:10px;cursor:pointer;grid-column:auto;overflow-wrap:anywhere}
    .answers label:hover,.answers label:has(:checked){background:#eff5ff;border-color:#23508a}
    .answers input{flex:none;accent-color:#173747;margin:0;padding:0;width:17px;height:17px}
    .answers .right{outline:2px solid #286384}
    .answers .wrong{outline:2px solid #ad421b}
    .reply:not(:empty){margin:12px 0 4px;padding:12px;background:#edf3ff;border-left:4px solid #315782;color:#173658;border-radius:4px 10px 10px 4px;font-size:14px}
    .reply.warn:not(:empty){background:#fff3e8;border-color:#b34b19;color:#7a3913}
    .reply b{display:block;margin-bottom:4px}
    [hidden]{display:none!important}
    @keyframes travel{from{transform:translateX(-4px);opacity:.35}to{transform:translateX(4px);opacity:1}}
    @keyframes rise{from{transform:translateY(5px);opacity:.35}to{transform:translateY(0);opacity:1}}
    @keyframes trace{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}
    @media(prefers-reduced-motion:no-preference){
      .moving .chosen .detail{animation:rise .38s ease-out}
      .moving .chosen svg path{stroke-dasharray:160;animation:trace 1.1s ease-out}
      .moving .chosen:not(:last-child)::after{animation:travel .72s alternate 5 ease-in-out}
    }
    @container(max-width:660px){
      .flow,.answers{grid-template-columns:1fr;gap:7px}
      .flow li:not(:last-child)::after{content:none}
      .flow .step{padding:7px 11px;gap:10px}
      .flow .step small{display:inline;margin-right:6px}
      .flow .step svg{width:35px;height:35px;padding:3px;border-radius:8px}
      .detail{padding:0 12px 10px 56px}
      .storyNav span{flex-basis:100%}
    }

    .flow li.pending .detail{visibility:hidden}
    .flow .step:focus-visible{outline-offset:-3px}
    .storyNav button{min-width:42px}
    @media print{.play,.storyNav,.judge,.retry{display:none!important}}
    @media print{.bar{color:#172f47}.tools,dialog,.save{display:none}}
  `;
  // Skema proses. Tiap simpul berpasangan dengan satu bukti pada kasus.
  const cases = {
  "01": [
    "Pemeriksaan penggajian",
    "file money lens",
    "Dokumen RG-03 memuat Rp600.000.",
    "Catatan pembayaran menunjukkan Rp400.000.",
    "Penyebab selisih belum ditelusuri.",
    "Temuan mana yang sudah didukung?",
    [
      "Seluruh penggajian salah",
      "Ada selisih nominal Rp200.000",
      "Pembayaran pasti terlambat",
      "Ada kecurangan yang disengaja"
    ],
    1,
    "Perbandingan nominal membuktikan selisih. Niat, waktu, dan cakupan kesalahan memerlukan bukti lain."
  ],
  "02": [
    "Siklus perbaikan",
    "file check lens",
    "Tim mencatat kelemahan proses.",
    "Pemilik proses mengirim rencana perbaikan.",
    "Belum ada bukti penerapan.",
    "Apa langkah berikut sebelum menyatakan masalah selesai?",
    [
      "Ganti judul temuan",
      "Anggap hasil rapat cukup",
      "Tutup temuan saat rencana diterima",
      "Minta bukti pelaksanaan dan uji efektivitas"
    ],
    3,
    "Rencana menunjukkan niat. Verifikasi pelaksanaan dan hasil diperlukan untuk menilai apakah masalah sudah teratasi."
  ],
  "03": [
    "Independensi auditor",
    "people alert file",
    "Auditor pernah merancang proses yang akan diuji.",
    "Tim sedang membagi lingkup pemeriksaan.",
    "Hasil harus dapat dinilai secara independen.",
    "Bagaimana mengurangi ancaman menilai pekerjaan sendiri?",
    [
      "Biarkan auditor menilai pekerjaannya sendiri",
      "Abaikan konflik karena auditor berpengalaman",
      "Hilangkan catatan keterlibatan",
      "Ungkapkan konflik dan alihkan pengujian ke auditor independen"
    ],
    3,
    "Keterlibatan sebelumnya dapat memengaruhi penilaian. Penugasan independen memisahkan perancang dari penguji."
  ],
  "04": [
    "Prioritas risiko layanan",
    "alert chart check",
    "Model memakai kemungkinan dikali dampak.",
    "A memiliki nilai 3 dan 5.",
    "B memiliki nilai 4 dan 3.",
    "Risiko mana lebih tinggi sebelum mempertimbangkan kontrol?",
    [
      "B dengan skor 12",
      "B dengan skor 7",
      "A dengan skor 15",
      "A dengan skor 8"
    ],
    2,
    "Skor A adalah 3 × 5 dan B adalah 4 × 3. Kemungkinan yang lebih tinggi saja tidak menentukan prioritas."
  ],
  "05": [
    "Program uji kesiapan",
    "clock file lens",
    "Waktu tim tersisa delapan jam.",
    "Uji utama memerlukan enam jam.",
    "Pemeriksaan tambahan perlu empat jam.",
    "Apa pilihan yang menjaga kejelasan cakupan?",
    [
      "Gunakan seluruh waktu untuk merapikan format",
      "Nyatakan dua uji sudah selesai",
      "Kurangi bukti tanpa mencatatnya",
      "Dahulukan uji utama dan dokumentasikan batas pemeriksaan"
    ],
    3,
    "Dua pengujian membutuhkan sepuluh jam. Catatan batas cakupan mencegah pembaca mengira semua prosedur telah dijalankan."
  ],
  "06": [
    "Persetujuan perubahan",
    "file clock server",
    "Aturan rilis normal mensyaratkan persetujuan lebih dahulu.",
    "Rilis berlangsung pukul 09.00.",
    "Persetujuan tercatat pukul 09.30 pada hari yang sama.",
    "Apa hasil pemeriksaan urutan waktu?",
    [
      "Persetujuan mendahului rilis",
      "Persetujuan tepat waktu karena harinya sama",
      "Persetujuan terlambat 30 menit",
      "Persetujuan tidak pernah ada"
    ],
    2,
    "Cap waktu menunjukkan persetujuan sesudah rilis. Tanggal yang sama belum memenuhi aturan urutan."
  ],
  "07": [
    "Rekonsiliasi transaksi",
    "file file lens",
    "Masukan memiliki ID 11, 12, dan 13.",
    "Keluaran memiliki ID 11, 12, dan 12.",
    "Kedua tabel berisi tiga baris.",
    "Masalah apa yang luput jika hanya menghitung baris?",
    [
      "ID 13 hilang dan ID 12 berulang",
      "Keluaran memiliki empat baris",
      "Semua identitas sudah sesuai",
      "Semua nilai nominal pasti salah"
    ],
    0,
    "Jumlah baris yang sama dapat menyamarkan duplikasi dan kehilangan. Bandingkan identitas sebelum menilai nominal."
  ],
  "09": [
    "Pencabutan akses",
    "clock ticket lock",
    "Waktu efektif keluar menjadi jam ke-0.",
    "Tiket ditutup pada jam ke-6.",
    "Log identitas mencatat pencabutan pada jam ke-30.",
    "Jika tenggatnya 24 jam, bagaimana hasilnya?",
    [
      "Pencabutan tepat pada jam ke-6",
      "Tidak ada bukti pencabutan",
      "Terlambat 24 jam",
      "Pencabutan terlambat 6 jam"
    ],
    3,
    "Log tindakan menunjukkan jam ke-30. Penutupan tiket menandai proses administrasi dan tidak membuktikan kapan hak benar-benar dicabut."
  ],
  "10": [
    "Bukti tata kelola COBIT",
    "file lens chart",
    "Tim memetakan sepuluh kontrol.",
    "Tujuh kontrol memiliki bukti yang diminta.",
    "Efektivitasnya belum diuji.",
    "Apa arti angka 70%?",
    [
      "Besarnya risiko residual",
      "Jaminan efektivitas kontrol",
      "Tingkat kapabilitas COBIT",
      "Cakupan bukti yang tersedia"
    ],
    3,
    "Tujuh dari sepuluh mengukur ketersediaan bukti. Penilaian kapabilitas atau efektivitas memerlukan pengujian lanjutan."
  ],
  "11": [
    "Analitik pencocokan",
    "file lens alert",
    "Sumber pertama menyimpan kode 007.",
    "Sumber kedua menampilkan 7.",
    "Aturan format identitas belum diperiksa.",
    "Apa langkah pertama sebelum menetapkan kesalahan transaksi?",
    [
      "Abaikan semua selisih kode",
      "Hapus semua angka nol",
      "Periksa definisi kode dan aturan nol di depan",
      "Laporkan transaksi fiktif"
    ],
    2,
    "Nol di depan bisa bagian identitas atau sekadar format. Definisi sumber menentukan cara pencocokan yang sah."
  ],
  "12": [
    "Kertas kerja akses",
    "file clock lens",
    "Auditor mencatat hasil akhir pemeriksaan.",
    "Versi log dan periode tidak dicantumkan.",
    "Rekan kerja diminta mengulang pengujian.",
    "Apa yang perlu dilengkapi?",
    [
      "Nama berkas yang lebih pendek",
      "Sumber, periode, kriteria dan prosedur uji",
      "Jumlah halaman presentasi",
      "Warna sampul laporan"
    ],
    1,
    "Penguji lain memerlukan data yang sama dan langkah yang dapat diulang untuk memeriksa hasilnya."
  ],
  "13": [
    "Perumusan temuan",
    "file alert talk",
    "Prosedur mewajibkan bukti persetujuan.",
    "Bukti tidak ditemukan pada tiga sampel.",
    "Tim menduga kurangnya pelatihan.",
    "Bagian mana yang masih berupa dugaan?",
    [
      "Keberadaan ketentuan persetujuan",
      "Kurangnya pelatihan sebagai penyebab",
      "Tidak ditemukannya dokumen saat uji",
      "Jumlah sampel tanpa bukti"
    ],
    1,
    "Kondisi pada sampel dapat dilaporkan. Hubungan antara kondisi tersebut dan pelatihan memerlukan bukti tambahan."
  ],
  "14": [
    "Tindak lanjut kontrol",
    "file check clock",
    "Pedoman baru telah disahkan.",
    "Bukti pelatihan telah diterima.",
    "Belum ada uji transaksi sesudah perubahan.",
    "Status apa yang paling tepat?",
    [
      "Pedoman belum disahkan",
      "Ada bukti pelaksanaan dan efektivitas belum teruji",
      "Kontrol pasti tidak bekerja",
      "Seluruh risiko sudah hilang"
    ],
    1,
    "Dokumen dan pelatihan menunjukkan langkah perbaikan. Uji transaksi diperlukan untuk memeriksa hasil dalam operasi."
  ],
  "15": [
    "Ringkasan untuk pimpinan",
    "file lock talk",
    "Dua pengecualian ditemukan pada 20 sampel.",
    "Lampiran memuat identitas pribadi.",
    "Pimpinan meminta simpulan dan tindakan.",
    "Apa yang paling tepat masuk ringkasan?",
    [
      "Daftar nama lengkap pemilik akun",
      "Semua transaksi bermasalah",
      "Persentase populasi tanpa penjelasan sampel",
      "Dua dari 20 sampel, dampak dan tindak lanjut tanpa identitas"
    ],
    3,
    "Pertahankan penyebut dan batas sampel. Pimpinan dapat menindaklanjuti temuan tanpa menerima rincian pribadi yang tidak diperlukan."
  ]
};
  const symbols = {
    museum:'M2 9L16 2 30 9Z M4 12H28 M6 13V25M11 13V25M16 13V25M21 13V25M26 13V25M4 26H28M2 29H30',
    people:'M12 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8 27V24a8 7 0 0 1 16 0V27ZM7 9a3 3 0 1 0 0 6M6 18Q2 19 2 25H5M25 9a3 3 0 1 1 0 6M26 18Q30 19 30 25H27',
    talk:'M3 4H24V18H12L6 23V18H3ZM9 9H19M9 13H16M28 11H30V25H26V29L20 25H14V22',
    chart:'M3 4V28H30M8 24V16H12V24ZM16 24V12H20V24ZM24 24V7H28V24ZM7 11L15 7L19 8L26 3',
    clock:'M3 16a13 13 0 1 0 26 0a13 13 0 1 0-26 0M16 8V16L22 19M6 16H7M25 16H26M16 25V26',
    route:'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M11 8H24a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8H26M21 19L26 24 21 29',
    pin:'M16 26S6 17 6 12a10 10 0 1 1 20 0Q26 17 16 26ZM12 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M7 23C-8 31 40 31 25 23',
    lens:'M3 13a10 10 0 1 0 20 0a10 10 0 1 0-20 0M20 20L29 29M7 13L11 10L15 14L19 10',
    ticket:'M2 7H30V13a3 3 0 0 0 0 6V25H2V19a3 3 0 0 0 0-6ZM21 7V10M21 14V18M21 22V25M8 13H16M8 18H13',
    check:'M28 14V27H4V5H21M9 14L15 20L29 5',
    map:'M2 7L11 3L21 7L30 3V25L21 29L11 25L2 29ZM11 3V25M21 7V29M5 19L10 14L18 19L26 12',
    money:'M3 10H29V26H3ZM6 6H26M12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 18H8M24 18H26',
    phone:'M9 2H23Q25 2 25 5V27Q25 30 23 30H9Q7 30 7 27V5Q7 2 9 2ZM12 6H20M14 26H18M11 20L15 16L18 18L22 12',
    alert:'M16 3L30 28H2ZM16 12V19M16 23V24',
    file:'M6 3H19L26 10V29H6ZM19 3V10H26M11 14H21M11 19H21M11 24H17',
    lock:'M5 13H27V29H5ZM10 13V9a6 6 0 0 1 12 0V13M14 20a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 22V25',
    server:'M3 4H29V13H3ZM3 17H29V26H3ZM7 8H9M14 8H24M7 21H9M14 21H24M16 13V17',
    network:'M11 3H21V10H11ZM2 21H12V28H2ZM20 21H30V28H20ZM16 10V15M7 21V15H25V21'
  };
  let cancelPlay=()=>{};
  function casePanel(id,labels){
    const [name,sequence,first,second,third,prompt,choices]=cases[id];
    const figures=sequence.split(' ');
    return `<div class="story"><div><strong>${name}</strong><small>Contoh dengan data simulasi tetap</small></div>
      <button type="button" class="play" aria-controls="alur">▶ Putar kasus</button></div>
      <ol class="flow" id="alur" aria-label="Alur kasus">${labels.map((label,i)=>`
      <li><button type="button" class="step" aria-expanded="false" aria-controls="bukti${i}">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="${symbols[figures[i]]}"/></svg>
        <span><small>0${i+1}</small>${label}</span></button>
        <div id="bukti${i}" class="detail" hidden>${[first,second,third][i]}</div></li>`).join('')}</ol>
      <div class="storyNav" hidden><span aria-live="polite"></span>
        <button class="prev" type="button" aria-label="Tahap sebelumnya">←</button>
        <button class="next" type="button" aria-label="Tahap berikutnya">→</button>
        <button class="shrink" type="button">Ringkas</button></div>
      <details class="test"><summary>Cek pemahaman · 1 soal</summary>
        <fieldset><legend>${prompt}</legend><div class="answers">${choices.map((answer,i)=>`
          <label><input type="radio" name="jawaban" value="${i}"><span>${'ABCD'[i]}. ${answer}</span></label>`).join('')}</div></fieldset>
        <div class="end"><button type="button" class="judge">Periksa jawaban</button>
          <button type="button" class="retry" hidden>Coba lagi</button><span>Evaluasi mandiri tanpa pengiriman nilai.</span></div>
        <div class="reply" role="status" aria-live="polite"></div></details>`;
  }
  function wireCase(id){
    const [,,,,,,choices,solution,why]=cases[id];
    const play=node('.play'), flow=node('.flow'), nav=node('.storyNav'), test=node('.test');
    const all=sel=>[...view.querySelectorAll(sel),...endView.querySelectorAll(sel)];
    const steps=all('.step'), details=all('.detail'), radios=all('.answers input');
    let index=-1, timer=null;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop(){
      clearTimeout(timer);timer=null;flow.classList.remove('moving');
      play.textContent=index<0?(reduce?'Baca kasus':'▶ Putar kasus'):index===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
    }
    cancelPlay=stop;
    function show(n,auto=false){
      stop();index=n;
      nav.hidden=n<0;
      if(auto){flow.classList.add('moving')}
      steps.forEach((button,i)=>{
        const chosen=n===i;
        button.parentElement.classList.toggle('chosen',chosen);
        button.parentElement.classList.toggle('pending',auto && i>n);
        if(auto&&i>n)details[i].setAttribute('aria-hidden','true');else details[i].removeAttribute('aria-hidden');
        button.setAttribute('aria-expanded',String(n>=0));
        if(chosen)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
        details[i].hidden=n<0;
      });
      node('.prev').disabled=n<=0;node('.next').disabled=n===2;
      node('.storyNav span').textContent=n<0?'':'Tahap '+(n+1)+' dari 3 · '+steps[n].querySelector('span').lastChild.textContent;
      if(auto&&n<2){
        play.textContent='Ⅱ Jeda';
        timer=setTimeout(()=>show(n+1,true),4300);
      }else{
        play.textContent=n<0?(reduce?'Baca kasus':'▶ Putar kasus'):n===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
      }
    }
    play.onclick=()=>{if(timer!==null)show(index);else show((index+1)%3,!reduce)};
    steps.forEach((b,i)=>b.onclick=()=>show(i));
    node('.prev').onclick=()=>show(Math.max(0,index-1));
    node('.next').onclick=()=>show(Math.min(2,index+1));
    node('.shrink').onclick=()=>{show(-1);play.focus()};
    test.ontoggle=()=>{if(test.open&&timer!==null)show(index)};
    const reply=node('.reply'), retry=node('.retry');
    function clean(){
      reply.replaceChildren();retry.hidden=true;
      radios.forEach(r=>r.parentElement.classList.remove('right','wrong'));
    }
    radios.forEach(r=>r.onchange=clean);
    node('.judge').onclick=()=>{
      clean();const ix=radios.findIndex(r=>r.checked);
      reply.classList.toggle('warn',ix!==solution);
      if(ix<0){reply.textContent='Pilih satu jawaban terlebih dahulu.';return}
      const correct=ix===solution;
      radios[ix].parentElement.classList.add(correct?'right':'wrong');
      const title=document.createElement('b');
      title.textContent=correct?'Tepat. '+choices[solution]:'Belum tepat. Periksa kembali pilihan '+ 'ABCD'[ix]+'.';
      reply.append(title,why);retry.hidden=false;
    };
    retry.onclick=()=>{clean();radios.forEach(r=>r.checked=false);radios[0].focus()};
    stop();
  }
  function lessonID(){
    if(code==='SFT 401'){
      if(document.getElementById('p09'))return '09';
      return new URLSearchParams(location.search).get('p') || location.hash.slice(2);
    }
    const current=document.querySelector('#nav [aria-current],#navigation [aria-current],#modules a[aria-current]');
    const hash=current?.hash || location.hash;
    const id=hash.match(/^#p(\d{2})$/i)?.[1];
    return byID.has(id)?id:fallback;
  }
  function href(id){
    if(code==='SFT 401')return id==='09'?'p09.html':'module.html?p='+id;
    return '#p'+id;
  }
  let active;
  function render(id){
    cancelPlay();
    active=id;
    const [key,title,one,two,three,question]=byID.get(id);
    const values=notes.get(id)||['',''];
    const url=moodle?'<a target="_blank" rel="noopener" href="https://elearning.atmajaya.ac.id/lms/course/section.php?id='+moodle[rows.findIndex(r=>r[0]===id)]+'">Moodle ↗</a>':'';
    view.innerHTML=`<style>${style}</style>
      <section class="panel" aria-label="Panduan belajar">
        <div class="bar"><b>Tujuan belajar · P${key}</b>
          <div class="tools">${url}<button class="open" hidden type="button" aria-haspopup="dialog">Cari topik</button></div>
        </div>
        <div class="body">
          <p style="margin:0 0 8px;color:#495969">${goals[rows.findIndex(r=>r[0]===id)]}</p><p class="q">${question}</p>
          ${casePanel(id,[one,two,three])}
          <div class="end"><button class="start" style="background:#99401e;color:white;padding:10px 16px" type="button">Mulai simulasi ↓</button></div>
          <details><summary>Bandingkan dua percobaan</summary>
            <p class="hint">Catat kondisi awal dan hasilnya. Ubah satu pilihan di simulasi, lalu catat hasil kedua dengan ukuran yang sama.</p>
            <div class="notes">${['A · Kondisi awal dan hasil','B · Perubahan dan hasil'].map((text,i)=>'<label>'+text+'<textarea autocomplete="off" rows="2" maxlength="3000" placeholder="'+['Apa yang Anda amati?','Apa yang berubah?'][i]+'"></textarea></label>').join('')}</div>
            <div class="end"><span>Catatan pribadi hanya ada di halaman ini. Unduh sebelum memuat ulang atau berpindah halaman.</span><button type="button" class="save">Unduh catatan .txt</button></div>
          </details>
        </div>
      </section>
      <dialog aria-label="Cari topik pertemuan">
        <div class="end"><strong>${code} · Peta belajar</strong><button class="close" type="button">Tutup ×</button></div>
        <label>Cari nomor, topik, atau konsep<input type="search" autofocus placeholder="Contoh: P09 atau ${one.toLowerCase()}"></label>
        <div class="menu"></div>
      </dialog>`;
    heading(id);
    endView.innerHTML=`<style>${style}</style><section class="panel" aria-label="Evaluasi mandiri">
      <div class="bar"><b>Evaluasi mandiri · P${key}</b></div>
      <div class="body"><strong>${title}</strong></div></section>`;
    endView.querySelector('.body').append(...view.querySelectorAll('details'));
    const recap=document.createElement('p');recap.className='hint';
    recap.textContent=cases[id][0]+' · '+cases[id].slice(2,5).join(' ');
    node('.test summary').after(recap);
    node('.start').onclick=start;
    wireCase(id);
    const inputs=Array.from(endView.querySelectorAll('textarea'));
    const save=node('.save');
    function update(){save.disabled=!values.some(v=>v.trim())}
    inputs.forEach((field,i)=>{
      field.value=values[i];
      field.oninput=()=>{values[i]=field.value;notes.set(id,values);update()};
    });
    update();
    save.onclick=()=>{
      const data=[code+' · P'+key+' · '+title,question,[one,two,three].join(' → '),
        'A · Kondisi awal dan hasil',values[0],'B · Perubahan dan hasil',values[1]];
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([data.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      link.download=code.replace(' ','')+'-P'+key+'-catatan.txt';
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
    const dialog=node('dialog'), search=node('input'), menu=node('.menu');
    function filter(){
      const term=search.value.trim().toLowerCase();
      menu.replaceChildren();
      for(const [n,caption,x,y,z,q] of rows){
        if(!('p'+[n,caption,x,y,z,q].join(' ')).toLowerCase().includes(term))continue;
        const a=document.createElement('a');
        a.href=href(n);
        if(n===key)a.setAttribute('aria-current','page');
        a.innerHTML='<b>P'+n+'</b><span>'+caption+'<small>'+x+' → '+y+' → '+z+'</small></span>';
        a.onclick=event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          dialog.close();
          if(n===key){event.preventDefault();return}
          
        };
        menu.append(a);
      }
      if(!menu.childElementCount) menu.textContent='Topik belum ditemukan. Coba kata lain atau nomor pertemuan.';
    }
    node('.open').onclick=()=>{search.value='';filter();dialog.showModal();search.focus()};
    node('.close').onclick=()=>dialog.close();
    search.oninput=filter;
  }
  function mount(){
    const anchor=document.querySelector(target),id=lessonID();
    if(!anchor||!byID.has(id))return;
    if(active!==id)render(id);
    if(anchor.nextElementSibling!==app)anchor.after(app);
    layout();
  }
  // Beberapa simulasi mengganti judul dan isi ketika fragmen URL berubah.
  const main=document.querySelector('main');
  if(main){
    mount();
    new MutationObserver(mount).observe(main,{childList:true,subtree:true});
    window.addEventListener('hashchange',()=>{
      mount();
      if(/^#p\d{2}$/.test(location.hash))requestAnimationFrame(()=>mast.scrollIntoView({block:'start'}));
    });
    if(code==='PAR 103'){
      const params=new URLSearchParams(location.search);
      if(params.get('kuis')==='1'||params.get('peta')==='nyata')
        requestAnimationFrame(()=>document.querySelector(params.get('kuis')==='1'?'#kuis-p01':'#sim-nyata')?.scrollIntoView());
    }
  }
})();
