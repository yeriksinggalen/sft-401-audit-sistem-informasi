const labels=['Perencanaan','Pengumpulan bukti','Penilaian temuan','Tindak lanjut'];
export default {
 id:'02',title:'Siklus Audit Sistem Informasi',focus:'Telusuri dokumen sampai tindakan korektif dapat diverifikasi. Dokumen dan status di bawah adalah simulasi, bukan data ArriveCAN.',
 source:{label:'Office of the Auditor General of Canada • ArriveCAN (2024)',url:'https://www.canada.ca/en/auditor-general/our-work/audit-reports/parl-oag-202402-01-e.html',fact:'Auditor tidak dapat menentukan biaya persis ArriveCAN karena kelemahan dokumentasi, pencatatan, dan pengendalian.'},
 controls:[
  {id:'stage',label:'Tahap tinjauan',type:'select',value:'1',options:labels.map((label,i)=>({label,value:String(i)}))},
  ...[['contract','Kontrak dapat ditelusuri',true],['invoice','Rincian tagihan tersedia',false],['acceptance','Berita acara tersedia',true],['retest','Uji ulang independen lulus',false]].map(([id,label,value])=>({id,label,value,type:'checkbox'}))
 ],
 evaluate({stage=1,contract=true,invoice=false,acceptance=true,retest=false}={}){
  const count=[contract,invoice,acceptance].filter(Boolean).length;
  const complete=count===3, close=complete&&retest;
  const focusDetails=['Tentukan tujuan penelusuran dan dokumen minimum sebelum memilih sampel.','Padankan kontrak, tagihan, dan berita acara pada satu pekerjaan.','Jelaskan batas bukti; jangan menyimpulkan nilai salah jika keterlacakan belum cukup.','Periksa uji ulang atas perbaikan sebelum menutup rekomendasi.'];
  return {metrics:[{label:'Dokumen inti',value:count+' / 3'},{label:'Status rekomendasi',value:close?'Terverifikasi':complete?'Siap diuji ulang':'Terbuka'}],chartTitle:'Kelengkapan dokumen dan verifikasi',bars:[{label:'Dokumen sumber',value:count,max:3},{label:'Verifikasi tindak lanjut',value:Number(close),max:1}],table:{headers:['Bukti simulasi','Status','Fungsi'],rows:[['Kontrak',contract?'Ada':'Belum ada','Menetapkan lingkup'],['Rincian tagihan',invoice?'Ada':'Belum ada','Mengaitkan biaya dengan pekerjaan'],['Berita acara',acceptance?'Ada':'Belum ada','Membuktikan penerimaan pekerjaan'],['Uji ulang',retest?'Lulus':'Belum lulus','Memeriksa perbaikan']]},steps:labels.map((label,i)=>({label,detail:focusDetails[i],status:i===Number(stage)?'Fokus aktif':i===3?(close?'Terverifikasi':'Belum terverifikasi'):'Tahap audit'})),guidance:focusDetails[Number(stage)]+' '+(close?'Dokumen lengkap dan uji ulang lulus. Rekomendasi dapat ditutup.':complete?'Dokumen lengkap, tetapi rekomendasi belum boleh ditutup sebelum uji ulang lulus.':'Minta dokumen yang belum tersedia. Uji ulang tidak menggantikan bukti inti yang hilang.')};
 }
};
