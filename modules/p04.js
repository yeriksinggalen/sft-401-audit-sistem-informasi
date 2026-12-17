const data=[
 ['Registrasi',4,4,1],['Akses rekam medis',4,5,2],['Penjadwalan',3,3,1],['Rujukan',3,5,1]
];
export default {
 id:'04',title:'Audit Berbasis Risiko',focus:'Bandingkan risiko bawaan dan residual pada layanan kesehatan. Skor latihan adalah simulasi, bukan penilaian risiko NHS.',
 source:{label:'National Audit Office • NHS (2017)',url:'https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/',fact:'NAO mendokumentasikan gangguan layanan dan belum adanya mekanisme formal untuk menilai kesiapan organisasi NHS setempat sebelum insiden.'},
 controls:[
 {id:'target',label:'Layanan yang diubah',type:'select',value:'1',options:data.map((r,i)=>({value:String(i),label:r[0]}))},
 {id:'likelihood',label:'Kemungkinan layanan terpilih',type:'range',value:4,min:1,max:5,step:1},
 {id:'impact',label:'Dampak layanan terpilih',type:'range',value:5,min:1,max:5,step:1},
 {id:'tested',label:'Kendali layanan terpilih telah diuji',type:'checkbox',value:false},
 {id:'capacity',label:'Kapasitas penugasan audit',type:'range',value:2,min:1,max:3,step:1}
 ],
 evaluate({target=1,likelihood=4,impact=5,tested=false,capacity=2}={}){
  const rows=data.map(([label,L,I,m],i)=>{
   const selected=i===Number(target);
   const l=selected?Number(likelihood):L, imp=selected?Number(impact):I;
   const reduced=selected&&tested?Math.max(1,l-m):l;
   return {label,l,imp,reduced,before:l*imp,after:reduced*imp,status:selected&&tested?'Teruji':'Belum teruji'};
  }).sort((a,b)=>b.after-a.after||b.imp-a.imp);
  const n=Number(capacity);
  return {metrics:[{label:'Risiko residual tertinggi',value:rows[0].after+' / 25'},{label:'Layanan prioritas',value:n+' / '+rows.length}],chartTitle:'Perbandingan skor bawaan dan residual',bars:rows.flatMap(r=>[{label:r.label+' · bawaan',value:r.before,max:25},{label:r.label+' · residual',value:r.after,max:25}]),table:{headers:['Layanan','Kemungkinan','Dampak','Bawaan','Kemungkinan residual','Residual','Bukti','Alokasi audit'],rows:rows.map((r,i)=>[r.label,r.l,r.imp,r.before,r.reduced,r.after,r.status,i<n?'Prioritas '+(i+1):'Antrean'])},guidance:'Prioritaskan '+rows.slice(0,n).map(r=>r.label).join(', ')+'. Risiko = kemungkinan × dampak. Kurangi kemungkinan hanya jika efektivitas kendali dibuktikan; nilai residual bukan jaminan keamanan.'};
 }
};
