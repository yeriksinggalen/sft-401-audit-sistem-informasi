const records=[['R1','Pencatatan persetujuan','Tinggi',true,'Disetujui',true],['R2','Peninjauan berkala','Sedang',true,'Menunggu',false],['R3','Arsip bukti','Sedang',true,'Disetujui',false],['R4','Dugaan duplikasi','Rendah',false,'Belum diminta',true]];
export default {
  id:'15',title:'Pelaporan dan Komunikasi Hasil Audit',
  focus:'Ganti audiens dan perhatikan cara laporan mempertahankan simpulan tanpa membuka rincian yang tidak diperlukan.',
  source:{label:'U.S. GAO · IRS Financial Reporting (FY 2024)',url:'https://www.gao.gov/products/gao-25-107930',fact:'GAO menerbitkan laporan publik, mencantumkan tanggapan IRS, dan menyampaikan rincian sensitif secara terpisah. Rincian skenario latihan bukan data IRS.'},
  controls:[{id:'audience',label:'Audiens laporan',type:'select',value:'leaders',options:[{value:'leaders',label:'Pimpinan · ringkasan'},{value:'team',label:'Tim pelaksana berwenang · internal'}]},{id:'response',label:'Tampilkan tanggapan manajemen',type:'checkbox',value:true}],
  evaluate({audience='leaders',response=true}={}) {
    const internal=audience==='team', showResponse=response===true||response==='true';
    const confirmed=records.filter(r=>r[3]), pending=records.length-confirmed.length, restricted=internal?0:confirmed.filter(r=>r[5]).length;
    return {chartTitle:'Temuan dan item yang masih perlu validasi',
      metrics:[{label:'Temuan terverifikasi',value:confirmed.length},{label:'Item belum menjadi temuan',value:pending},{label:'Temuan dengan rincian dibatasi',value:restricted}],
      bars:[{label:'Temuan terverifikasi',value:confirmed.length,max:4},{label:'Item perlu validasi',value:pending,max:4}],
      table:{headers:['ID sintetis','Isi untuk audiens ini','Prioritas','Status bukti',...(showResponse?['Tanggapan manajemen']:[])],rows:records.map(([id,issue,priority,verified,status,sensitive])=>[id,!verified?'Item untuk validasi (tidak masuk simpulan)':sensitive&&!internal?'Kontrol prioritas; rincian internal dibatasi':issue,verified?priority:'—',verified?'Terverifikasi':'Perlu bukti tambahan',...(showResponse?[verified?status:'—']:[])])},
      guidance:internal?'Berikan rincian yang relevan untuk tindak lanjut tanpa mencampur item belum terverifikasi ke dalam simpulan. Persetujuan manajemen bukan bukti penutupan.':'Pertahankan simpulan dan prioritas, batasi rincian sensitif, dan bedakan tanggapan yang belum diterima dari tindakan yang belum selesai.'};
  }
};
