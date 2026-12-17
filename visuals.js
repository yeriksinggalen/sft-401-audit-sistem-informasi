const specs={
'01':['scope','Lingkup','Kriteria','Bukti'],
'02':['stages','Rencana','Uji','Tindak lanjut'],
'03':['balance','Independensi','Kerahasiaan','Keputusan'],
'04':['matrix','Kemungkinan','Dampak','Prioritas'],
'05':['stages','Tujuan','Program uji','Bukti siap'],
'06':['reconcile','Persetujuan','Log rilis','Pengecualian'],
'07':['reconcile','Input','Pemrosesan','Keluaran'],
'10':['scope','Sasaran','Kontrol','Bukti'],
'11':['reconcile','Data awal','Pembanding','Selisih'],
'12':['document','Sumber','Prosedur','Jejak uji'],
'13':['matrix','Kemungkinan','Dampak','Temuan'],
'14':['stages','Rencana','Pelaksanaan','Efektivitas'],
'15':['document','Ringkasan','Bukti inti','Keputusan']};
const ns='http://www.w3.org/2000/svg';
export function topicVisual(id){
 const [kind,A,B,C]=specs[id]||specs['01'];
 const svg=document.createElementNS(ns,'svg');
 for(const [k,v] of Object.entries({viewBox:'0 0 555 275',role:'img','aria-label':'Bagan '+A+', '+B+', dan '+C}))svg.setAttribute(k,v);
 const item=(name,attrs={},txt,parent=svg)=>{const e=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(txt!==undefined)e.textContent=txt;parent.append(e);return e;};
 const box=(x,y,w,h,c,r=12)=>item('rect',{x,y,width:w,height:h,rx:r,fill:c});
 const line=(x1,y1,x2,y2,color='#ae643b',dash='')=>item('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2.4,'stroke-dasharray':dash,'stroke-linecap':'round'});
 const label=(x,y,label,size=14,color='#352a23',strong=650,anchor='middle')=>item('text',{x,y,fill:color,'font-family':'system-ui, sans-serif','font-weight':strong,'font-size':size,'text-anchor':anchor},label);
 const dot=(x,y,r,color)=>item('circle',{cx:x,cy:y,r,fill:color});
 const ink='#7f361c', gold='#c77b4f', sand='#ead1b6', cream='#fff9ef', dark='#9c4221', teal='#496b61';
 box(1,1,553,273,'#eee0cf',26);label(26,28,'P'+id+' · DIAGRAM PEMBELAJARAN',11,'#6d4d39',700,'start');
 if(kind==='matrix'){
  box(91,48,370,168,cream,14);
  for(let x=0;x<5;x++)for(let y=0;y<4;y++)box(151+x*52,68+y*29,48,26,(x+(3-y)>=6)?'#c66f4a':x+(3-y)>=4?'#dda482':'#eed8c2',5);
  box(151+3*52,68+1*29,48,26,dark,5);label(151+3*52+24,68+1*29+18,'●',12,cream);
  label(269,202,A+' →',13);const t=label(125,126,B+' →',13);t.setAttribute('transform','rotate(-90 125 126)');label(277,244,C+' bergantung pada dua dimensi',16,ink);
 }else if(kind==='stages'){
  const pts=[[107,145],[277,118],[449,88]];line(107,145,277,118,ink,'6 5');line(277,118,449,88,ink,'6 5');
  pts.forEach(([x,y],i)=>{dot(x,y,39,cream);dot(x,y,24,i===2?dark:sand);label(x,y+6,String(i+1),16,i===2?cream:ink,750);label(x,200,[A,B,C][i],16);});
  label(277,243,'Periksa syarat sebelum berpindah tahap',14,ink);
 }else if(kind==='reconcile'){
  box(52,67,160,130,cream);box(343,67,160,130,cream);
  label(132,91,A);label(423,91,B);
  [112,136,160].forEach((y,i)=>{box(76,y,113-i*10,11,i===1?sand:gold,5);box(367,y,113-i*10,11,i===1?'#c8dbd5':teal,5);});
  line(212,130,343,130,ink,'5 5');dot(277,130,28,dark);label(277,137,'≠',22,cream,750);
  label(277,227,C+' perlu ditelusuri',17,ink);
 }else if(kind==='balance'){
  item('path',{d:'M277 64v114m-54 4h108m-140-70h172m-152 0-37 68h74l-37-68m132 0-37 68h74l-37-68',stroke:ink,fill:'none','stroke-width':4,'stroke-linejoin':'round'});
  dot(277,110,12,gold);label(175,206,A,15);label(378,206,B,15);label(277,245,C+' terdokumentasi',16,ink);
 }else if(kind==='document'){
  box(145,50,265,162,cream,14);box(171,79,210,14,gold,5);box(171,113,170,8,sand,4);box(171,136,190,8,sand,4);box(171,159,135,8,sand,4);
  [93,131,169].forEach((y,i)=>{dot(415,y,14,i===2?dark:teal);label(415,y+5,'✓',14,cream);label(441,y+5,[A,B,C][i],13,ink,650,'start');});
  label(277,243,'Dokumen yang dapat ditelusuri',16,ink);
 }else{
  [A,B,C].forEach((word,i)=>{const x=85+i*72,y=55+i*43;box(x,y,350-i*43,59,i===2?dark:i===1?sand:cream);label(x+23,y+38,String(i+1).padStart(2,'0'),15,i===2?cream:ink,750,'start');label(x+67,y+38,word,18,i===2?cream:ink,650,'start');});
  label(277,239,'Hubungkan tujuan dengan dasar simpulan',15,ink);
 }
 return svg;
}
