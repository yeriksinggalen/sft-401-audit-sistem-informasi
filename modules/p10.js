const records = [['P1','Pengadaan',4,4],['P2','Pengadaan',2,4],['P3','Perubahan',3,4],['P4','Tindak lanjut',1,4]];
export default {
  id:'10', title:'Audit Tata Kelola dan Manajemen TI dengan COBIT',
  focus:'Bandingkan cakupan bukti dengan target latihan; cakupan bukan tingkat kapabilitas COBIT.',
  source:{label:'ISACA · Pengadaan IESO',url:'https://www.isaca.org/resources/news-and-trends/industry-news/2014/improving-the-rfp-and-contracts-process-with-cobit-5',fact:'IESO menggunakan COBIT 5 untuk mendukung pengadaan layanan TI dan pengelolaan kontrak. Data latihan di bawah bukan hasil dari IESO atau penilaian COBIT.'},
  controls:[{id:'process',label:'Proses yang ditinjau',type:'select',value:'Semua',options:['Semua','Pengadaan','Perubahan','Tindak lanjut'].map(value=>({value,label:value}))},{id:'target',label:'Ambang cakupan latihan',type:'select',value:'75',options:['50','75','100'].map(value=>({value,label:value+'%'}))}],
  evaluate({process='Semua',target=75}={}) {
    const dataset=records.filter(r=>process==='Semua'||r[1]===process), goal=Number(target);
    const sum=dataset.reduce((a,r)=>a+r[2],0), total=dataset.reduce((a,r)=>a+r[3],0);
    const pct=total?Math.round(sum/total*100):0;
    return {chartTitle:'Cakupan bukti vs ambang simulasi',
      metrics:[{label:'Cakupan bukti',value:pct+'%'},{label:'Kriteria belum terbukti',value:total-sum}],
      bars:[{label:'Cakupan bukti',value:pct,max:100},{label:'Ambang kelas',value:goal,max:100}],
      table:{headers:['ID sintetis','Proses','Terbukti','Diperiksa'],rows:dataset},
      guidance:pct<goal?'Catat kriteria yang belum terbukti dan jenis bukti yang dibutuhkan. Kekurangan bukti belum berarti kontrol gagal.':'Cakupan latihan mencapai ambang. Jangan tafsirkan persentase ini sebagai tingkat kapabilitas atau opini tata kelola.'};
  }
};
