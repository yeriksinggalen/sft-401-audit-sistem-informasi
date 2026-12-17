const rows=[
 ['ET-01','Laporan dugaan belum terverifikasi','Terbatas','Catat dan verifikasi secara independen'],
 ['ET-02','Log memuat identitas','Rahasia','Lindungi salinan asli; samarkan identitas pada ringkasan'],
 ['ET-03','Koreksi status hasil pemeriksaan','Terbatas','Dahulukan koreksi transparan kepada pihak berwenang'],
 ['ET-04','Deklarasi konflik kepentingan','Internal','Alihkan penelaahan jika independensi terdampak']
];
const options=(pairs)=>pairs.map(([value,label])=>({value,label}));
export default {
 id:'03',title:'Etika Auditor Sistem Informasi',focus:'Pilih langkah penanganan bukti dengan menjaga integritas, kerahasiaan, dan objektivitas. Seluruh kode dan dokumen di bawah adalah simulasi.',
 source:{label:'U.S. SEC • Ernst & Young LLP (2022)',url:'https://www.sec.gov/newsroom/press-releases/2022-114',fact:'SEC mengumumkan perkara kecurangan ujian etika dan penahanan bukti saat penyelidikan.'},
 controls:[
 {id:'item',label:'Jenis bukti',type:'select',value:'0',options:rows.map((r,i)=>({value:String(i),label:r[1]}))},
 {id:'role',label:'Penerima informasi',type:'select',value:'review',options:options([['review','Penelaah berwenang'],['team','Tim audit dengan kebutuhan kerja'],['public','Publik']])},
 {id:'action',label:'Tindakan',type:'select',value:'verify',options:options([['verify','Amankan dan verifikasi'],['escalate','Eskalasi melalui jalur resmi'],['summary','Bagikan ringkasan tersamar'],['raw','Bagikan bukti utuh']])}
 ],
 evaluate({item=0,role='review',action='verify'}={}){
  const i=Number(item), r=rows[i]||rows[0], raw=action==='raw';
  const allowed=role!=='public'&&(!raw||role==='review')&&(action!=='escalate'||role==='review');
  const preventive=action==='verify', handling=preventive||action==='escalate';
  const status=preventive?'Verifikasi internal':!allowed?'Tahan, cek otorisasi':action==='escalate'?'Eskalasi terbatas':action==='summary'?'Ringkasan tersamar':'Akses penuh terkendali';
  const summary=action==='summary'&&allowed?r[0]+' • identitas disamarkan':'Tidak ada ringkasan yang dibagikan';
  const principle=[preventive||action==='escalate'||action==='summary',preventive||allowed, i!==3||handling];
  return {metrics:[{label:'Keputusan',value:status},{label:'Klasifikasi',value:r[2]}],chartTitle:'Pemeriksaan prinsip pada langkah yang dipilih',bars:['Jejak integritas','Kontrol kerahasiaan','Pemeriksaan objektivitas'].map((label,j)=>({label,value:Number(principle[j]),max:1})),table:{headers:['Kode','Bukti simulasi','Klasifikasi','Tindakan yang perlu dipertimbangkan'],rows},steps:[{label:'Dokumen dipilih',detail:r[0]+' • '+r[1]},{label:'Jalur penanganan',detail:status},{label:'Pratinjau ringkasan',detail:summary}],guidance:preventive?r[3]+'. Simpan salinan asli dan dokumentasikan langkah yang diambil.':!allowed?'Jangan kirim bukti. Tinjau kewenangan penerima dan gunakan jalur resmi.':r[3]+'. Batasi akses pada kebutuhan kerja dan catat keputusan.'};
 }
};
