const records = [
 ['RG-01','Rutin','5 Juli','5 Juli',true,'Rp4.500.000','Rp4.500.000',true],
 ['RG-02','Rutin','5 Juli','7 Juli',true,'Rp4.750.000','Rp4.750.000',true],
 ['RG-03','Koreksi','9 Juli','9 Juli',false,'Rp600.000','Rp400.000',true],
 ['RG-04','Koreksi','9 Juli','9 Juli',true,'Rp800.000','Rp800.000',false]
];
const options = (pairs) => pairs.map(([value,label])=>({value,label}));
export default {
 id:'01', title:'Pengantar Audit Sistem Informasi',
 focus:'Bedakan tujuan, cakupan, kriteria, dan bukti audit penggajian. Seluruh transaksi, nilai, tanggal, dan kriteria di bawah adalah data latihan, bukan data Phoenix.',
 source:{label:'Auditor General of Canada • Sistem Penggajian Phoenix (2018)',url:'https://publications.gc.ca/collections/collection_2018/bvg-oag/FA1-27-2018-1-1-eng.pdf',fact:'Auditor Kanada menemukan bahwa sistem penggajian Phoenix belum diuji sebagai satu kesatuan sebelum diterapkan dan uji coba di satu departemen dibatalkan.'},
 controls:[
  {id:'objective',label:'Tujuan pemeriksaan',type:'select',value:'accuracy',options:options([['accuracy','Menilai ketepatan nominal'],['timing','Menilai ketepatan waktu']])},
  {id:'scope',label:'Cakupan transaksi',type:'select',value:'all',options:options([['all','Semua transaksi latihan'],['Rutin','Gaji rutin'],['Koreksi','Koreksi gaji']])},
  {id:'proof',label:'Bukti yang boleh diperiksa',type:'select',value:'both',options:options([['both','Dokumen acuan dan bukti pelaksanaan'],['plan','Dokumen acuan saja']])}
 ],
 evaluate({objective='accuracy',scope='all',proof='both'}={}){
  const timing=objective==='timing', states=['Memenuhi','Tidak memenuhi','Belum terverifikasi'];
  const rows=records.filter(r=>scope==='all'||r[1]===scope).map(([id,kind,date,targetDate,dateProof,value,targetValue,valueProof])=>{
   const expected=timing?date:value, actual=timing?targetDate:targetValue;
   const found=proof==='both'&&(timing?dateProof:valueProof);
   return [id,kind,expected,found?actual:'Belum terbukti',found?(timing?'Catatan penyelesaian bank':'Rekonsiliasi pembayaran'):'Dokumen acuan saja',states[found?Number(expected!==actual):2]];
  });
  const counts=states.map(s=>rows.filter(r=>r[5]===s).length);
  return {
   metrics:[{label:'Transaksi dalam cakupan',value:rows.length},{label:'Bukti cukup',value:counts[0]+counts[1]},{label:'Penyimpangan terverifikasi',value:counts[1]}],
   chartTitle:'Simpulan dalam cakupan terpilih',
   bars:states.map((label,i)=>({label,value:counts[i],max:rows.length||1})),
   table:{headers:['ID latihan','Jenis','Kriteria '+(timing?'tanggal':'nominal'),'Kondisi','Bukti','Simpulan'],rows},
   guidance:(timing?'Untuk ketepatan waktu, bandingkan tanggal gaji terjadwal dengan catatan penyelesaian bank. ':'Untuk ketepatan nominal, bandingkan nilai yang disetujui dengan bukti pembayaran. ')+(counts[2]?'Dokumen acuan menetapkan kriteria, bukan bukti pelaksanaan. Minta bukti tambahan sebelum menarik simpulan.':counts[1]?'Telusuri penyebab penyimpangan yang terbukti. Simpulan terbatas pada transaksi yang diperiksa.':'Tidak ada penyimpangan yang terbukti dalam cakupan ini; jangan perluas simpulan ke transaksi lain.')
  };
 }
};
