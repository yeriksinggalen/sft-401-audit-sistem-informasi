const records=[['T1','TI',20,18,28],['T2','Operasi',30,25,null],['T3','Keuangan',45,null,null],['T4','Kepatuhan',40,37,52]];
export default {
  id:'14',title:'Rekomendasi dan Tindak Lanjut Audit',
  focus:'Geser waktu tinjauan untuk membedakan kelengkapan bukti pelaksanaan dan verifikasi efektivitas tindakan.',
  source:{label:'FHFA-OIG · Tinjauan kepatuhan',url:'https://www.fhfaoig.gov/frequently-asked-questions',fact:'FHFA-OIG menjelaskan bahwa penutupan rekomendasi tidak selalu cukup untuk memastikan tindakan mengatasi kekurangan awal; efektivitas dapat ditinjau pada sampel rekomendasi yang telah ditutup. Catatan latihan bukan data FHFA.'},
  controls:[{id:'day',label:'Hari tinjauan sejak rekomendasi',type:'range',value:30,min:15,max:60,step:1},{id:'criterion',label:'Dasar keputusan penutupan',type:'select',value:'verified',options:[{value:'documented',label:'Dokumentasi pelaksanaan'},{value:'verified',label:'Efektivitas terverifikasi'}]}],
  evaluate({day=30,criterion='verified'}={}) {
    day=Number(day);
    const data=records.map(([id,owner,due,doc,val])=>{
      const documented=doc!==null&&doc<=day, verified=val!==null&&val<=day;
      const completed=criterion==='verified'?verified:documented;
      return {id,owner,due,documented,verified,completed,late:!completed&&day>due};
    });
    const num=key=>data.filter(r=>r[key]).length;
    return {chartTitle:'Kemajuan bukti tindak lanjut (4 tindakan sintetis)',
      metrics:[{label:'Memenuhi dasar penutupan',value:num('completed')+' / '+data.length},{label:'Lewat tenggat dan belum memenuhi',value:num('late')}],
      bars:[{label:'Dokumen belum cukup',value:data.length-num('documented'),max:4},{label:'Terdokumentasi, belum terverifikasi',value:num('documented')-num('verified'),max:4},{label:'Efektivitas terverifikasi',value:num('verified'),max:4}],
      table:{headers:['ID sintetis','Penanggung jawab','Tenggat (hari)','Status bukti','Dasar penutupan','Tenggat'],rows:data.map(r=>[r.id,r.owner,r.due,r.verified?'Efektivitas terverifikasi':r.documented?'Terdokumentasi':'Dokumen belum cukup',r.completed?'Memenuhi':'Belum memenuhi',r.late?'Lewat':'—'])},
      guidance:criterion==='verified'?'Pertahankan status terbuka bila tindakan belum teruji. Catat bukti uji ulang dan nilai risiko yang masih tersisa.':'Dokumen dapat memenuhi dasar administratif latihan, tetapi belum membuktikan masalah awal terselesaikan atau risikonya turun.'};
  }
};
