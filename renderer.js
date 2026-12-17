import {chapters,moduleUrl} from './catalog.js';
import {topicVisual} from './visuals.js';
const $=id=>document.getElementById(id);
function elt(tag,value='',cls=''){const e=document.createElement(tag);e.textContent=String(value??'');if(cls)e.className=cls;return e;}
function clear(e){e.replaceChildren();}
const q=new URLSearchParams(location.search);
const numberId=q.get('p')??location.hash.replace(/^#p/,'');
const chapter=chapters.find(([id])=>id===numberId);
const safeURL=u=>{try{const x=new URL(u);return x.protocol==='https:'?x.href:null;}catch{return null;}};
const finite=(v)=>{const n=Number(v);return Number.isFinite(n)?n:0;};
const human=v=>typeof v==='number'?new Intl.NumberFormat('id-ID',{maximumFractionDigits:2}).format(v):String(v??'');
function error(msg){$('loading').textContent=msg;$('loading').classList.add('err');}
async function init(){
 if(!chapter){error('Pertemuan tidak ditemukan. Pilih pertemuan reguler melalui menu.');return;}
 if(chapter[0]==='09'){location.replace(moduleUrl('09'));return;}
 let m;try{m=(await import('./modules/p'+chapter[0]+'.js')).default;}catch{error('Simulasi Pertemuan '+chapter[0]+' sedang disiapkan. Silakan kembali ke daftar pertemuan.');return;}
 if(!m||String(m.id).padStart(2,'0')!==chapter[0]||!Array.isArray(m.controls)||typeof m.evaluate!=='function'){error('Konfigurasi modul belum dapat ditampilkan.');return;}
 const launch=$('loading'), body=$('module'), controls=$('form');
 launch.classList.add('hidden'); body.classList.remove('hidden');
 $('topicVisual').append(topicVisual(chapter[0]));
 $('eyebrow').textContent='Laboratorium · Pertemuan '+chapter[0];
 $('title').textContent=m.title||chapter[1];$('focus').textContent=m.focus||chapter[2];document.title='SFT 401 · '+$('title').textContent;
 $('sourceLabel').textContent=m.source?.label??'Rujukan kasus';$('sourceFact').textContent=m.source?.fact??'';
 const source=safeURL(m.source?.url);if(source)$('sourceUrl').href=source;else $('sourceUrl').classList.add('hidden');
 const defaults=Object.fromEntries(m.controls.map(c=>[c.id,c.value]));let state={...defaults};
 const bindings=[];
 for(const [i,c] of m.controls.entries()){
  const id='control-'+i,label=elt('label',c.label), wrap=elt('div'), input=elt(c.type==='select'?'select':'input');label.htmlFor=id;input.id=id;
  if(c.type==='checkbox'){input.type='checkbox';label.className='opt';label.replaceChildren(input,document.createTextNode(String(c.label)));wrap.append(label);}
  else if(c.type==='range'){input.type='range';input.min=String(c.min);input.max=String(c.max);input.step=String(c.step??1);const out=elt('output');out.htmlFor=id;out.id=id+'-value';input.setAttribute('aria-describedby',out.id);wrap.append(label,input,out);bindings.push([c,input,out]);}
  else{for(const o of c.options??[]){const op=elt('option',o.label);op.value=String(o.value);input.append(op);}wrap.append(label,input);}
  if(c.type!=='range')bindings.push([c,input,null]);
  const change=()=>{state[c.id]=c.type==='checkbox'?input.checked:c.type==='range'?Number(input.value):(c.options??[]).find(o=>String(o.value)===input.value)?.value;const match=bindings.find(entry=>entry[1]===input);if(match?.[2])match[2].textContent=human(state[c.id]);render();};
  input.addEventListener(c.type==='range'?'input':'change',change);controls.append(wrap);
 }
 function displayControls(){for(const [c,input,out] of bindings){if(c.type==='checkbox')input.checked=Boolean(state[c.id]);else input.value=String(state[c.id]);if(out)out.textContent=human(state[c.id]);}}
 function render(){
  let o;try{o=m.evaluate({...state});}catch{$('guidance').textContent='Hasil tidak dapat dihitung pada pilihan ini. Coba atur ulang.';return;}
  if(!o||typeof o!=='object')return;
  const metrics=$('metrics');clear(metrics);(o.metrics||[]).forEach(x=>{const w=elt('div','','metric');w.append(elt('dt',x.label),elt('dd',human(x.value)));metrics.append(w);});
  const bars=$('bars');clear(bars);const cs=$('chartTitle');cs.textContent=o.chartTitle||'Grafik hasil simulasi';cs.classList.toggle('hidden',!(o.bars||[]).length);for(const x of o.bars||[]){const a=elt('div','','bar'), lab=elt('span',x.label), lane=elt('span','','lane'), mark=elt('i');const tone=['gap','warn','danger','orange','risk'].includes(x.tone)?'gap':['unknown','muted','blue','neutral'].includes(x.tone)?'unknown':'ok';mark.className=tone;const qty=finite(x.value), max=finite(x.max);mark.style.width=String(max>0?Math.max(0,Math.min(100,qty/max*100)):0)+'%';lane.setAttribute('aria-hidden','true');lane.append(mark);a.append(lab,lane,elt('b',human(x.value)+' / '+human(x.max)));bars.append(a);}
  const st=$('steps'), sb=$('stepBlock');clear(st);
  const first=o.metrics?.[0], optionsText=m.controls.map(c=>{const current=state[c.id];const option=(c.options??[]).find(x=>String(x.value)===String(current));return c.label+': '+(c.type==='checkbox'?(current?'Ya':'Tidak'):human(option?.label??current));}).join(' · ');
  const steps=o.steps?.length?o.steps:[{label:'Pilihan saat ini',detail:optionsText},{label:'Tinjau hasil',detail:first?first.label+': '+human(first.value):'Bandingkan grafik atau catatan di bawah.'}];
  sb.classList.toggle('hidden',!steps.length);steps.forEach((x,i)=>{const r=elt('li');r.append(elt('span',i+1,'dot'),elt('b',x.label),elt('p',x.detail));if(x.status)r.append(elt('span',x.status,'tag'));st.append(r);});
  const box=$('table');clear(box);box.classList.toggle('hidden',!(o.table?.headers?.length&&o.table?.rows?.length));if(o.table?.headers?.length&&o.table?.rows?.length){const table=elt('table'),head=elt('thead'),hr=elt('tr'),bd=elt('tbody');for(const v of o.table.headers){const h=elt('th',v);h.scope='col';hr.append(h);}head.append(hr);for(const row of o.table.rows){const tr=elt('tr');for(const cell of row)tr.append(elt('td',human(cell)));bd.append(tr);}table.append(head,bd);box.append(table);}
  $('guidance').textContent=o.guidance??'Periksa keterbatasan bukti sebelum mengambil simpulan.';
 }
 $('reset').addEventListener('click',()=>{state={...defaults};displayControls();render();});displayControls();render();
}
init();
