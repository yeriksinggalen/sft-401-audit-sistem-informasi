const records=[['E1',100,100],['E2',125,100],['E3',88,80],['E4',140,null],['E5',96,108]];
export default {
  id:'11',title:'Bukti Audit dan Analitik Data',
  focus:'Ubah sumber pembanding dan toleransi; perhatikan perbedaan antara selisih, data hilang, dan kesalahan yang telah dibuktikan.',
  source:{label:'Post Office Horizon IT Inquiry · Dokumen bukti',url:'https://www.postofficehorizoninquiry.org.uk/evidence',fact:'Arsip resmi penyelidikan memuat materi dari berbagai fase, termasuk operasi dan pengawasan Horizon. Angka latihan bukan catatan Horizon.'},
  controls:[{id:'comparison',label:'Sumber bukti',type:'select',value:'compare',options:[{value:'log',label:'Log saja'},{value:'compare',label:'Log dan dokumen pembanding'}]},{id:'threshold',label:'Toleransi selisih',type:'select',value:'10',options:['0','10','25'].map(value=>({value,label:value+' unit'}))}],
  evaluate({comparison='compare',threshold=10}={}) {
    const compare=comparison==='compare', limit=Number(threshold), missing=records.filter(r=>r[2]===null).length;
    const matched=records.filter(r=>r[2]!==null).map(([id,log,doc])=>[id,log-doc]);
    const over=matched.filter(r=>Math.abs(r[1])>limit).length;
    const signed=n=>n>0?'+'+n:String(n);
    return {chartTitle:compare?'Besar selisih (log dikurangi dokumen)':'Belum ada pembanding',
      metrics:[{label:'Melebihi toleransi',value:compare?over:'Belum dapat dinilai'},{label:'Dokumen hilang',value:compare?missing:'Belum diperiksa'}],
      bars:compare?matched.map(([id,delta])=>({label:id+' · '+signed(delta)+' unit',value:Math.abs(delta),max:25})):[],
      table:{headers:['ID sintetis','Log','Dokumen pembanding','Selisih','Tindak lanjut'], rows:records.map(([id,log,doc])=>[id,log,compare?(doc??'Tidak tersedia'):'Tidak digunakan',compare&&doc!==null?signed(log-doc):'—',!compare?'Perlu pembanding':doc===null?'Telusuri dokumen':Math.abs(log-doc)>limit?'Telusuri selisih':'Dalam toleransi'])},
      guidance:compare?'Selisih yang melampaui toleransi perlu ditelusuri, bukan langsung dinyatakan kesalahan. Dokumen yang hilang tidak boleh diperlakukan sebagai nol.':'Log saja menunjukkan nilai yang tercatat, bukan kebenarannya. Tambahkan sumber pembanding independen sebelum menyimpulkan.'};
  }
};
