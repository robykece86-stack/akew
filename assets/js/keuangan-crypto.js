/* ==========================================================
   ai-tool-flow · keuangan-crypto.js — DompetFlow: Investasi crypto
   - Exchange (Binance, Gate, dst.) dengan deposit, withdraw, update saldo
   - Saldo otomatis: + deposit, − withdraw, lalu ditimpa saat update saldo
   - Win/Lose = saldo sekarang + total withdraw − total deposit
   - Warna: minus/rugi MERAH, untung/plus HITAM
   - Input nominal bisa hitungan: "10.000.000 + 7jt + 10,3jt"
   - Tempel catatan teks (SALDO SEKARANG / DEPOSIT / WITHDRAW) langsung terbaca
   Data ikut tersimpan di objek DompetFlow (D.crypto), jadi ikut Backup/Restore.
   ========================================================== */
(function(){
"use strict";
var A=null;                    // API dari keuangan.js
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function L(id,e){return A.L(id,e)}
function el(t,c,x){return A.el(t,c,x)}
var filterEx='all',editId=null;

var PRESET={binance:'#F0B90B',gate:'#2354E6','gate.io':'#2354E6',indodax:'#1F5CAA',tokocrypto:'#0D1B3E',bybit:'#F7A600',okx:'#111111',pintu:'#0A68F4',kucoin:'#23AF91',bitget:'#00C2C2',mexc:'#1972E2',reku:'#6C3CE9',pluang:'#0B57D0',ajaib:'#1E3A8A',triv:'#E11D48'};
var PRESET_NAMES=['Binance','Gate','Indodax','Tokocrypto','Bybit','OKX','Pintu','KuCoin','Bitget','MEXC'];
var FALLBACK=['#7B5CFF','#FF4FA3','#2FD3E0','#FF8A3D','#3DDC97','#4C8DFF','#C77DFF'];

/* ---------- format ---------- */
function nf(n){return new Intl.NumberFormat('id-ID',{maximumFractionDigits:0}).format(Math.abs(Math.round(n||0)))}
function rp(n){return (n<0?'−':'')+'Rp'+nf(n)}
function rpS(n){return (n>0?'+':n<0?'−':'')+'Rp'+nf(n)}          // bertanda
function cls(n){return n<0?'neg':n>0?'pos':'zero'}
function pct(n){return (n>0?'+':n<0?'−':'')+Math.abs(n).toFixed(1).replace('.',A.en()?'.':',')+'%'}
function dateLbl(ds,short){var p=ds.split('-');return new Intl.DateTimeFormat(A.en()?'en-US':'id-ID',short?{day:'numeric',month:'short'}:{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date(+p[0],+p[1]-1,+p[2]))}
function pretty(n){n=String(n).trim().replace(/\s+/g,' ');if(!n)return n;if(n.length<=4&&/^[a-z]+$/i.test(n)&&n===n.toUpperCase()&&/^(okx|mexc|htx|ftx)$/i.test(n))return n.toUpperCase();
  var k=n.toLowerCase();if(k==='kucoin')return 'KuCoin';return n.charAt(0).toUpperCase()+n.slice(1).toLowerCase()}

/* ---------- pembaca angka & hitungan ---------- */
function clean(s){return String(s==null?'':s).replace(/[​-‏‪-‮⁠﻿]/g,'').replace(/[−–—]/g,'-')}
function parseNum(t){
  t=String(t).toLowerCase().replace(/rp\.?/g,'').replace(/idr/g,'').replace(/\s+/g,'');if(!t)return null;
  var mult=1,m=t.match(/(miliar|milyar|juta|ribu|jt|rb|k|m|b)$/);
  if(m){var u=m[1];mult=(u==='jt'||u==='juta'||u==='m')?1e6:(u==='rb'||u==='ribu'||u==='k')?1e3:1e9;t=t.slice(0,-u.length)}
  if(!/^\d[\d.,]*$/.test(t))return null;
  var hasD=t.indexOf('.')>=0,hasC=t.indexOf(',')>=0,n;
  if(hasD&&hasC){n=t.lastIndexOf(',')>t.lastIndexOf('.')?parseFloat(t.replace(/\./g,'').replace(',','.')):parseFloat(t.replace(/,/g,''))}
  else if(hasD||hasC){var parts=t.split(hasD?'.':',');
    if(parts.length>2||(mult===1&&parts[parts.length-1].length===3))n=parseFloat(parts.join(''));else n=parseFloat(parts.join('.'))}
  else n=parseFloat(t);
  return isFinite(n)?Math.round(n*mult):null}
// "10.000.000 + 7jt - 2.050.000" → {list:[{sign,v,explicit}], sum, abs}
function terms(expr){
  expr=clean(expr).split('=')[0];var out=[],re=/([+\-])?([^+\-]*)/g,m,bad=null,guard=0;
  while((m=re.exec(expr))&&guard++<500){if(m[0]===''){re.lastIndex++;continue}
    var raw=m[2].trim();if(!raw)continue;var v=parseNum(raw);if(v==null){bad=raw;break}
    out.push({sign:m[1]==='-'?-1:1,v:v,explicit:!!m[1]})}
  var sum=0,abs=0;out.forEach(function(t){sum+=t.sign*t.v;abs+=t.v});
  return {list:out,sum:sum,abs:abs,bad:bad}}

/* ---------- data ---------- */
function C(){var d=A.data();if(!d.crypto||!Array.isArray(d.crypto.en))d.crypto={ex:[],en:[]};if(!Array.isArray(d.crypto.ex))d.crypto.ex=[];seed(d.crypto);return d.crypto}
/* Data awal milik pemilik akun (per 26 Nov 2026). Dimasukkan sekali saja ke akun yang data crypto-nya masih kosong.
   Kalau nanti dihapus, tidak dimasukkan lagi. */
var SEED_DATE='2026-11-26',SEED=[
  ['Binance',{dep:[10000000,7000000,10300000,10100000,10100000],wd:[10257000,6001000,2050000,5000000],bal:15132000}],
  ['Gate',{dep:[4000000,12000000,2050000],wd:[3236000,4532000,11732000],bal:0}]];
var seeding=false;
function seed(c,force){if(seeding||(!force&&c.en.length))return;var k=(A.key||'atf_fin')+'_cxseed';
  try{if(!force&&localStorage.getItem(k))return;localStorage.setItem(k,'1')}catch(e){if(!force)return}
  seeding=true;var res={order:[],ex:{}};SEED.forEach(function(x){var id=x[0].toLowerCase();res.order.push(id);res.ex[id]={name:x[0],dep:x[1].dep,wd:x[1].wd,bal:x[1].bal}});
  addRes(c,res,SEED_DATE);seeding=false;A.save()}
function addRes(c,res,date){var base=Date.now(),i=0;
  res.order.forEach(function(k){var e=res.ex[k],ex=addEx(e.name);
    e.dep.forEach(function(v){c.en.push({id:A.uid(),ex:ex.id,type:'dep',amount:v,date:date,note:'',ts:base+i++})});
    e.wd.forEach(function(v){c.en.push({id:A.uid(),ex:ex.id,type:'wd',amount:v,date:date,note:'',ts:base+i++})})});
  res.order.forEach(function(k){var e=res.ex[k];if(e.bal==null)return;var ex=addEx(e.name);c.en.push({id:A.uid(),ex:ex.id,type:'bal',amount:e.bal,date:date,note:'',ts:base+i++})})}
function exById(id){var e=C().ex;for(var i=0;i<e.length;i++)if(e[i].id===id)return e[i];return{id:id,name:'?',color:'#999'}}
function exByName(n){n=String(n).trim().toLowerCase();var e=A.data().crypto.ex;for(var i=0;i<e.length;i++)if(e[i].name.toLowerCase()===n)return e[i];return null}
function colorFor(name){var k=String(name).trim().toLowerCase();if(PRESET[k])return PRESET[k];var used=A.data().crypto.ex.map(function(x){return x.color});
  for(var i=0;i<FALLBACK.length;i++)if(used.indexOf(FALLBACK[i])<0)return FALLBACK[i];return FALLBACK[A.data().crypto.ex.length%FALLBACK.length]}
function addEx(name){var ex=exByName(name);if(ex)return ex;ex={id:A.uid(),name:pretty(name),color:colorFor(name)};A.data().crypto.ex.push(ex);return ex}
// transaksi harian kategori Investasi ikut jadi deposit (pengeluaran ke bursa) / withdraw (pemasukan dari bursa)
function txEn(){var d=A.data();return (d.tx||[]).filter(function(t){return t.cat==='Investasi'&&t.ex&&(t.type==='out'||t.type==='in')}).map(function(t){
  return{id:'tx:'+t.id,tx:t.id,ex:t.ex,type:t.type==='out'?'dep':'wd',amount:t.amount,date:t.date,note:t.note||'',ts:t.ts||0,wallet:t.wallet}})}
function allEn(){return C().en.concat(txEn())}
function sortEn(list){return list.slice().sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:(a.ts||0)-(b.ts||0)})}
// hitung saldo & win/lose dari daftar entri (urut tanggal): deposit menambah saldo, withdraw mengurangi, update saldo menimpa
function stats(exId,list){
  var s={bal:0,dep:0,wd:0,nDep:0,nWd:0,nBal:0,lastBal:null,lastDate:null,afterBal:0};
  sortEn(list||allEn()).forEach(function(e){if(exId&&e.ex!==exId)return;
    if(e.type==='dep'){s.bal+=e.amount;s.dep+=e.amount;s.nDep++;if(s.lastBal)s.afterBal+=e.amount}
    else if(e.type==='wd'){s.bal-=e.amount;s.wd+=e.amount;s.nWd++;if(s.lastBal)s.afterBal-=e.amount}
    else if(e.type==='bal'){s.bal=e.amount;s.nBal++;s.lastBal=e;s.afterBal=0}
    s.lastDate=e.date});
  s.pl=s.bal+s.wd-s.dep;s.net=s.dep-s.wd;s.roi=s.dep?s.pl/s.dep*100:0;return s}
function totalStats(list){var t={bal:0,dep:0,wd:0,nDep:0,nWd:0,pl:0,net:0,roi:0,per:[]};
  C().ex.forEach(function(x){var s=stats(x.id,list);s.ex=x;t.per.push(s);t.bal+=s.bal;t.dep+=s.dep;t.wd+=s.wd;t.nDep+=s.nDep;t.nWd+=s.nWd});
  t.pl=t.bal+t.wd-t.dep;t.net=t.dep-t.wd;t.roi=t.dep?t.pl/t.dep*100:0;return t}
function timeline(){var en=sortEn(allEn()),dates=[];en.forEach(function(e){if(dates.indexOf(e.date)<0)dates.push(e.date)});
  return dates.map(function(d){var sub=en.filter(function(e){return e.date<=d});return{date:d,pl:totalStats(sub).pl}})}

/* ---------- view switch ---------- */
function setView(v,push){var fin=$('.fin');if(!fin)return;fin.setAttribute('data-view',v);$('#viewCrypto').hidden=v!=='crypto';
  $$('.vtabs [role=tab]').forEach(function(b){b.setAttribute('aria-selected',String(b.getAttribute('data-view')===v))});
  try{localStorage.setItem('atf_fin_view',v)}catch(e){}
  if(push!==false){try{history.replaceState(null,'',v==='crypto'?'#crypto':location.pathname+location.search)}catch(e){}}
  if(v==='crypto')render()}
function view(){var f=$('.fin');return f?f.getAttribute('data-view'):'daily'}

/* ---------- render ---------- */
function setAmt(node,n,signed){node.textContent=signed?rpS(n):rp(n);node.classList.remove('neg','pos','zero');node.classList.add(cls(n));node._v=n}
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(node,to,signed){var from=node._v==null?0:node._v;node.classList.remove('neg','pos','zero');node.classList.add(cls(to));
  if(RM||from===to||document.hidden){setAmt(node,to,signed);return}
  var t0=null,dur=750;cancelAnimationFrame(node._raf);node._v=to;
  function f(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-k,3),v=from+(to-from)*e;node.textContent=signed?rpS(v):rp(v);if(k<1)node._raf=requestAnimationFrame(f);else node.textContent=signed?rpS(to):rp(to)}
  node._raf=requestAnimationFrame(f)}
function pctOf(v,b){return b?(v/b*100).toFixed(1).replace('.',A.en()?'.':',')+'%':'—'}
// bar "ke mana uangmu": sudah ditarik + masih di exchange + rugi = total deposit (kalau untung: ada bagian lebih dari modal)
function flowEl(s,compact){
  var loss=s.pl<0,bal=Math.max(s.bal,0),base=loss?s.dep:(s.wd+bal);if(base<=0)return null;
  var segs=[{v:s.wd,l:L('Sudah ditarik','Withdrawn'),c:'seg-wd'},{v:bal,l:L('Belum ditarik','Not withdrawn'),c:'seg-bal'}];
  if(loss)segs.push({v:-s.pl,l:L('Hilang (rugi)','Lost'),c:'seg-loss'});
  var w=el('div','flow'+(compact?' compact':'')),bar=el('div','flow-bar');
  segs.forEach(function(g){if(g.v<=0)return;var i=el('i',g.c);i.style.width=(g.v/base*100)+'%';i.title=g.l+': '+rp(g.v);bar.appendChild(i)});
  if(!loss&&s.pl>0&&s.dep>0){var at=s.dep/base*100;var ov=el('span','flow-profit');ov.style.left=at+'%';ov.style.width=(100-at)+'%';bar.appendChild(ov);
    var mk=el('span','flow-mark');mk.style.left=at+'%';mk.appendChild(el('em',null,L('modal','capital')));bar.appendChild(mk)}
  w.appendChild(bar);
  var lg=el('div','flow-lg');
  segs.forEach(function(g){var r=el('div','fl-row');r.appendChild(el('i',g.c));r.appendChild(el('span',null,g.l));var b=el('b',g.c==='seg-loss'?'neg':'',(g.c==='seg-loss'?'−':'')+rp(g.v));r.appendChild(b);
    if(!compact)r.appendChild(el('small',null,pctOf(g.v,s.dep)));lg.appendChild(r)});
  if(!loss&&s.pl>0){var r=el('div','fl-row');r.appendChild(el('i','seg-profit'));r.appendChild(el('span',null,L('Untung (lebih dari modal)','Profit (above capital)')));r.appendChild(el('b','pos','+'+rp(s.pl)));if(!compact)r.appendChild(el('small',null,pctOf(s.pl,s.dep)));lg.appendChild(r)}
  w.appendChild(lg);return w}
function render(){
  if(!A||!$('#viewCrypto'))return;var c=C(),empty=!c.ex.length&&!allEn().length;
  $('#cxEmpty').hidden=!empty;$('#cxBody').hidden=empty;if(empty)return;
  var t=totalStats();
  var hero=$('#cxHero');hero.classList.remove('is-neg','is-pos');hero.classList.add(t.pl<0?'is-neg':'is-pos');
  var last=sortEn(allEn()).slice(-1)[0];
  $('#cxMeta').textContent=(last?L('Per ','As of ')+dateLbl(last.date,true)+' · ':'')+c.ex.length+' exchange';
  $('#cxPLlbl').textContent=t.pl<0?L('Total kerugian','Total loss'):t.pl>0?L('Total keuntungan','Total profit'):L('Impas','Break-even');
  countUp($('#cxPL'),t.pl,true);
  var roi=$('#cxROI');roi.textContent=(t.pl<0?'▼ ':t.pl>0?'▲ ':'')+pct(t.roi)+' ROI';roi.className='roi '+cls(t.pl);
  var win=t.per.filter(function(s){return s.pl>0}).length,lose=t.per.filter(function(s){return s.pl<0}).length;
  $('#cxPLsub').textContent=L(win+' exchange untung · '+lose+' rugi',win+' in profit · '+lose+' at a loss');
  $('#cxFlowT').textContent=t.dep?(t.pl<0?L('Ke mana uang '+rp(t.dep)+' kamu?','Where did your '+rp(t.dep)+' go?'):L('Modal '+rp(t.dep)+' sekarang jadi '+rp(t.wd+Math.max(t.bal,0)),'Your '+rp(t.dep)+' is now '+rp(t.wd+Math.max(t.bal,0)))):'';
  var fb=$('#cxFlow');fb.innerHTML='';var fe=flowEl(t,false);if(fe)fb.appendChild(fe);else fb.appendChild(el('p','muted-p',L('Catat deposit dulu supaya grafik ini muncul.','Record a deposit first to see this chart.')));
  countUp($('#cxBal'),t.bal);$('#cxBalD').textContent=t.per.map(function(s){return s.ex.name+' '+rp(s.bal)}).join(' · ');
  countUp($('#cxDep'),t.dep);$('#cxDepD').textContent=t.nDep+'× '+L('deposit','deposits');
  countUp($('#cxWd'),t.wd);$('#cxWdD').textContent=t.nWd+'× withdraw';
  countUp($('#cxNet'),t.net);$('#cxNetD').textContent=L('total deposit − total withdraw','total deposits − total withdrawals');
  var fm=$('#cxFormula');fm.innerHTML='';fm.appendChild(el('span','f-lbl',L('Rumus','Formula')));
  [[L('Saldo ','Balance '),rp(t.bal)],[' + WD ',rp(t.wd)],[' − '+L('Deposit ','Deposits '),rp(t.dep)]].forEach(function(p){fm.appendChild(document.createTextNode(p[0]));fm.appendChild(el('b',null,p[1]))});
  fm.appendChild(document.createTextNode(' = '));fm.appendChild(el('b',cls(t.pl),rpS(t.pl)));
  renderCards(t);renderTable(t);renderBars(t);renderLine();renderHist();
}
function exLogo(x){var d=el('span','ex-logo',x.name.charAt(0).toUpperCase());d.style.background=x.color;if(/^#(F0B90B|F7A600|FFD|FFB)/i.test(x.color))d.style.color='#111';return d}
function renderCards(t){
  var box=$('#cxEx');var open={};$$('details.exc-det',box).forEach(function(d){if(d.open)open[d.getAttribute('data-k')]=1});box.innerHTML='';
  var en=sortEn(allEn());
  t.per.forEach(function(s){var x=s.ex,card=el('article','exc paper '+(s.pl<0?'is-neg':s.pl>0?'is-pos':''));card.style.setProperty('--c',x.color);
    var h=el('div','exc-h');h.appendChild(exLogo(x));var nmw=el('div','exc-nm');nmw.appendChild(el('b',null,x.name));
    nmw.appendChild(el('small',null,s.lastBal?L('Saldo diupdate ','Balance updated ')+dateLbl(s.lastBal.date,true):L('Belum update saldo','Balance not updated yet')));h.appendChild(nmw);
    h.appendChild(el('span','pill '+cls(s.pl),(s.pl<0?L('RUGI ','LOSS '):s.pl>0?L('UNTUNG ','PROFIT '):L('IMPAS ','EVEN '))+pct(s.roi)));card.appendChild(h);
    var duo=el('div','exc-duo');
    var d1=el('div');d1.appendChild(el('span',null,L('Saldo belum ditarik','Balance not withdrawn')));var b1=el('b',s.bal<0?'neg':'',rp(s.bal));d1.appendChild(b1);duo.appendChild(d1);
    var d2=el('div','wl '+cls(s.pl));d2.appendChild(el('span',null,s.pl<0?L('Kerugian','Loss'):s.pl>0?L('Keuntungan','Profit'):'Win/Lose'));d2.appendChild(el('b',cls(s.pl),rpS(s.pl)));duo.appendChild(d2);
    card.appendChild(duo);
    if(s.lastBal&&s.afterBal)card.appendChild(el('p','exc-note',L('Saldo termasuk ','Balance includes ')+rpS(s.afterBal)+L(' otomatis dari deposit/withdraw setelah update terakhir.',' auto from deposits/withdrawals after the last update.')));
    else if(!s.lastBal&&(s.nDep||s.nWd))card.appendChild(el('p','exc-note',L('Saldo dihitung otomatis (deposit − withdraw). Klik "Update saldo" kalau beda dengan exchange.','Balance is auto-calculated (deposits − withdrawals). Tap "Update balance" if it differs.')));
    if(s.bal<0)card.appendChild(el('p','exc-note neg',L('Saldo minus: update saldo ke angka asli di exchange.','Negative balance: update it to the real exchange figure.')));
    var fe=flowEl(s,true);if(fe)card.appendChild(fe);
    ['dep','wd'].forEach(function(k){var items=en.filter(function(e){return e.ex===x.id&&e.type===k});
      var d=document.createElement('details');d.className='exc-det';d.setAttribute('data-k',x.id+k);if(open[x.id+k])d.open=true;
      var sm=document.createElement('summary');var l=el('span',null,(k==='dep'?'⬇️ '+L('Total deposit','Total deposits'):'⬆️ '+L('Total withdraw','Total withdrawals')));l.appendChild(el('small',null,items.length+'×'));sm.appendChild(l);
      sm.appendChild(el('b',null,rp(k==='dep'?s.dep:s.wd)));d.appendChild(sm);
      var ch=el('div','det-chips');if(!items.length)ch.appendChild(el('em',null,L('Belum ada','None yet')));
      items.forEach(function(e,i){var c2=el('button','det-chip',rp(e.amount));c2.type='button';c2.title=dateLbl(e.date,true)+(e.note?' · '+e.note:'');c2.prepend(el('small',null,'#'+(i+1)));c2.onclick=function(){openCx(e)};ch.appendChild(c2)});
      d.appendChild(ch);card.appendChild(d)});
    var nr=el('div','exc-row');var nl=el('span',null,L('Modal bersih','Net capital'));nl.appendChild(el('small',null,L('deposit − withdraw','deposits − withdrawals')));nr.appendChild(nl);nr.appendChild(el('b',s.net<0?'neg':'',rp(s.net)));card.appendChild(nr);
    card.appendChild(el('p','exc-f',nf(s.bal)+' + '+nf(s.wd)+' − '+nf(s.dep)+' = '+(s.pl<0?'−':s.pl>0?'+':'')+nf(s.pl)));
    var btns=el('div','exc-btns');
    [['dep','＋ Deposit'],['wd','− Withdraw'],['bal',L('↻ Update saldo','↻ Update balance')]].forEach(function(b){var bt=el('button','mini-btn'+(b[0]==='bal'?' strong':''),b[1]);bt.type='button';bt.onclick=function(){openCx(null,b[0],x.id)};btns.appendChild(bt)});
    card.appendChild(btns);box.appendChild(card)});
}
function renderTable(t){
  var box=$('#cxTable');box.innerHTML='';var wrap=el('div','tbl-wrap'),tb=el('table','cx-tbl');
  var hd=el('tr');['Exchange',L('Saldo','Balance'),'Deposit','Withdraw','Win/Lose','ROI'].forEach(function(h){hd.appendChild(el('th',null,h))});var th=el('thead');th.appendChild(hd);tb.appendChild(th);
  var bd=el('tbody');
  t.per.forEach(function(s){var tr=el('tr');var n=el('td','nm');n.appendChild(exLogo(s.ex));n.appendChild(document.createTextNode(' '+s.ex.name));tr.appendChild(n);
    tr.appendChild(el('td',cls(s.bal)==='neg'?'neg':'',rp(s.bal)));tr.appendChild(el('td',null,rp(s.dep)));tr.appendChild(el('td',null,rp(s.wd)));
    tr.appendChild(el('td','b '+cls(s.pl),rpS(s.pl)));tr.appendChild(el('td',cls(s.pl),pct(s.roi)));bd.appendChild(tr)});
  tb.appendChild(bd);var ft=el('tfoot'),fr=el('tr');fr.appendChild(el('td','nm','Total'));
  fr.appendChild(el('td',t.bal<0?'neg':'',rp(t.bal)));fr.appendChild(el('td',null,rp(t.dep)));fr.appendChild(el('td',null,rp(t.wd)));fr.appendChild(el('td','b '+cls(t.pl),rpS(t.pl)));fr.appendChild(el('td',cls(t.pl),pct(t.roi)));
  ft.appendChild(fr);tb.appendChild(ft);wrap.appendChild(tb);box.appendChild(wrap);
  // keuntungan / kerugian ala catatan
  var wl=$('#cxWL');wl.innerHTML='';
  [['pos',L('Keuntungan','Profit'),function(s){return s.pl>0}],['neg',L('Kerugian','Loss'),function(s){return s.pl<0}]].forEach(function(g){
    var col=el('div','wl-col wl-'+g[0]);col.appendChild(el('h4',null,g[1]));var sum=0;
    t.per.forEach(function(s){var v=g[2](s)?Math.abs(s.pl):0;sum+=v;var r=el('div','wl-row');r.appendChild(el('span',null,s.ex.name));r.appendChild(el('b',v?g[0]:'zero',v?(g[0]==='neg'?'−':'')+'Rp'+nf(v):'Rp0'));col.appendChild(r)});
    var tt=el('div','wl-row tot');tt.appendChild(el('span',null,'Total'));tt.appendChild(el('b',sum?g[0]:'zero',(sum&&g[0]==='neg'?'−':'')+'Rp'+nf(sum)));col.appendChild(tt);wl.appendChild(col)});
}
function renderBars(t){
  var box=$('#cxBars');box.innerHTML='';var max=Math.max.apply(null,t.per.map(function(s){return Math.abs(s.pl)}).concat([1]));
  t.per.slice().sort(function(a,b){return b.pl-a.pl}).forEach(function(s){var r=el('div','dv-row');r.appendChild(el('span','dv-nm',s.ex.name));
    var tr=el('div','dv-track');var neg=el('div','dv-half l'),pos=el('div','dv-half r');var bar=el('i');bar.style.width=(Math.abs(s.pl)/max*100)+'%';
    (s.pl<0?neg:pos).appendChild(bar);tr.appendChild(neg);tr.appendChild(pos);r.appendChild(tr);r.appendChild(el('b','dv-v '+cls(s.pl),rpS(s.pl)));box.appendChild(r)});
  var lg=el('div','dv-lg');lg.appendChild(el('span','neg','◀ '+L('rugi','loss')));lg.appendChild(el('span','pos',L('untung','profit')+' ▶'));box.appendChild(lg);
}
function renderLine(){
  var box=$('#cxLine');box.innerHTML='';var tl=timeline();
  if(tl.length<2){box.appendChild(el('p','muted-p',L('Grafik muncul setelah ada catatan di 2 tanggal berbeda. Update saldo rutin (mis. tiap minggu) supaya perjalanan untung/ruginya kelihatan.','The chart appears once you have entries on 2 different dates. Update balances regularly (e.g. weekly) to see how profit/loss moves.')));return}
  var NS='http://www.w3.org/2000/svg',W=340,H=150,P=8,svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+(H+20));
  var vals=tl.map(function(p){return p.pl}),mx=Math.max.apply(null,vals.concat([0])),mn=Math.min.apply(null,vals.concat([0])),rg=(mx-mn)||1;
  function X(i){return P+i*(W-2*P)/(tl.length-1)}function Y(v){return P+(mx-v)/rg*(H-2*P)}
  var z=document.createElementNS(NS,'line');z.setAttribute('x1',0);z.setAttribute('x2',W);z.setAttribute('y1',Y(0));z.setAttribute('y2',Y(0));z.setAttribute('stroke','#D9D2E3');z.setAttribute('stroke-dasharray','4 4');svg.appendChild(z);
  for(var i=1;i<tl.length;i++){var ln=document.createElementNS(NS,'line');ln.setAttribute('x1',X(i-1));ln.setAttribute('y1',Y(vals[i-1]));ln.setAttribute('x2',X(i));ln.setAttribute('y2',Y(vals[i]));
    ln.setAttribute('stroke',vals[i]<0?'#D7263D':'#0E0C12');ln.setAttribute('stroke-width',2.5);ln.setAttribute('stroke-linecap','round');svg.appendChild(ln)}
  tl.forEach(function(p,i){var c=document.createElementNS(NS,'circle');c.setAttribute('cx',X(i));c.setAttribute('cy',Y(p.pl));c.setAttribute('r',4);c.setAttribute('fill',p.pl<0?'#D7263D':'#0E0C12');
    var ti=document.createElementNS(NS,'title');ti.textContent=dateLbl(p.date,true)+': '+rpS(p.pl);c.appendChild(ti);svg.appendChild(c)});
  [0,tl.length-1].forEach(function(i){var tx=document.createElementNS(NS,'text');tx.setAttribute('x',X(i));tx.setAttribute('y',H+16);tx.setAttribute('font-size','11');tx.setAttribute('fill','#6B6478');tx.setAttribute('font-family','Inter');
    tx.setAttribute('text-anchor',i?'end':'start');tx.textContent=dateLbl(tl[i].date,true);svg.appendChild(tx)});
  box.appendChild(svg);
}
var TY={dep:['⬇️','Deposit'],wd:['⬆️','Withdraw'],bal:['↻','Update saldo']};
function renderHist(){
  var ch=$('#cxFilter');ch.innerHTML='';var c=C();if(filterEx!=='all'&&!c.ex.some(function(x){return x.id===filterEx}))filterEx='all';
  [{id:'all',name:L('Semua','All')}].concat(c.ex).forEach(function(x){var b=el('button','chip'+(filterEx===x.id?' on':''),x.name);b.type='button';b.onclick=function(){filterEx=x.id;renderHist()};ch.appendChild(b)});
  var box=$('#cxHist');box.innerHTML='';
  // saldo sebelum tiap update, untuk menampilkan selisih
  var run={},diff={},after={};sortEn(allEn()).forEach(function(e){var b=run[e.ex]||0;if(e.type==='dep')b+=e.amount;else if(e.type==='wd')b-=e.amount;else{diff[e.id]=e.amount-b;b=e.amount}run[e.ex]=b;after[e.id]=b});
  var list=sortEn(allEn()).reverse().filter(function(e){return filterEx==='all'||e.ex===filterEx});
  if(!list.length){var em=el('div','empty-l');em.appendChild(el('b',null,L('Belum ada riwayat','No history yet')));em.appendChild(el('span',null,L('Klik "＋ Catat" untuk deposit, withdraw, atau update saldo.','Click "＋ Record" for a deposit, withdrawal, or balance update.')));box.appendChild(em);return}
  var day=null;
  list.forEach(function(e){if(e.date!==day){day=e.date;box.appendChild(el('div','h-day',dateLbl(day)))}
    var x=exById(e.ex),r=el('div','h-row t-'+e.type);r.tabIndex=0;r.setAttribute('role','button');
    var ic=el('span','h-ic',TY[e.type][0]);ic.style.setProperty('--c',x.color);r.appendChild(ic);
    var mid=el('div','h-mid');mid.appendChild(el('b',null,(e.type==='bal'?L('Update saldo','Balance update'):TY[e.type][1])+' · '+x.name));
    if(e.tx)e=Object.assign({},e,{note:L('dari Keuangan harian · ','from Daily finances · ')+A.walName(e.wallet)+(e.note?' · '+e.note:'')});
    var sub=(e.type!=='bal'&&after[e.id]>=0?L('Saldo jadi ','Balance → ')+rp(after[e.id]):'')+(e.note?(e.type!=='bal'&&after[e.id]>=0?' · ':'')+e.note:'');if(e.type==='bal'&&diff[e.id]!=null)sub=(diff[e.id]?L('Perubahan ','Change ')+rpS(diff[e.id]):L('Tidak berubah','No change'))+(e.note?' · '+e.note:'');
    if(sub){var sm=el('small',e.type==='bal'?cls(diff[e.id]||0):'',sub);mid.appendChild(sm)}r.appendChild(mid);
    var amt=el('b','h-amt '+(e.type==='bal'?cls(e.amount):e.type),e.type==='dep'?'+'+rp(e.amount):e.type==='wd'?'−'+rp(e.amount):rp(e.amount));r.appendChild(amt);
    r.onclick=function(){openCx(e)};r.onkeydown=function(ev){if(ev.key==='Enter')openCx(e)};box.appendChild(r)});
}

/* ---------- modal catat ---------- */
/* titik ribuan otomatis saat mengetik (500000 → 500.000), tetap aman untuk rumus "10.000.000 + 7jt + 10,3jt" */
function liveDots(inp,e){var v=inp.value,pos=inp.selectionStart==null?v.length:inp.selectionStart,old=inp._prev||'';
  var strip=function(x){return x.replace(/\./g,'')};
  // menghapus titik → hapus juga angka di sebelahnya (kalau tidak, titiknya muncul lagi)
  if(v.length===old.length-1&&strip(v)===strip(old)){var fw=e&&e.inputType==='deleteContentForward';
    if(fw&&pos<v.length){v=v.slice(0,pos)+v.slice(pos+1)}else if(!fw&&pos>0){v=v.slice(0,pos-1)+v.slice(pos);pos--}}
  var keep=v.slice(0,pos).replace(/\./g,'').length;
  var out=v.replace(/\d[\d.]*(,\d*)?/g,function(m,dec,off,str){
    if(/^\s*[a-z]/i.test(str.slice(off+m.length)))return m;          // ada satuan (jt/rb/k) → biarkan
    var ip=m.split(',')[0];if(/^\d{1,3}\.\d{0,2}$/.test(ip))return m;   // kemungkinan desimal yang sedang diketik (1.5)
    ip=ip.replace(/\./g,'').replace(/^0+(?=\d)/,'');var g=ip.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return g+(dec||'')});
  if(out!==inp.value){inp.value=out;var n=0,i=0;for(;i<out.length&&n<keep;i++)if(out[i]!=='.')n++;try{inp.setSelectionRange(i,i)}catch(x){}}
  inp._prev=inp.value}
var F;
function ctype(){return F.querySelector('input[name=ctype]:checked').value}
function fillEx(sel){var s=F.ex;s.innerHTML='';C().ex.forEach(function(x){s.appendChild(new Option(x.name,x.id))});s.appendChild(new Option(L('＋ Exchange baru…','＋ New exchange…'),'__new'));
  if(sel)s.value=sel;if(!s.value)s.selectedIndex=0;$('#cxNewWrap').hidden=s.value!=='__new'}
function openCx(e,type,exId){
  if(e&&e.tx){A.openTx(e.tx);return}
  editId=e?e.id:null;F.reset();F.cwalOn._t=null;F.amount._prev='';$('#cxMsg').textContent='';fillEx(e?e.ex:exId||(filterEx!=='all'?filterEx:''));
  var t=e?e.type:(type||'dep');F.querySelector('input[name=ctype][value='+t+']').checked=true;
  $('#cxTitle').textContent=e?L('Edit catatan','Edit entry'):L('Catat crypto','Record crypto');$('#cxDel').hidden=!e;
  if(e){F.amount.value=nf(e.amount);F.date.value=e.date;F.note.value=e.note||''}else F.date.value=A.todayStr();
  F.amount._auto=false;typeUI();A.openM('#cxModal');setTimeout(function(){var f=F.ex.value==='__new'?F.exname:F.amount;f.focus();if(F.amount._auto)F.amount.select()},40);
}
function prefill(){if(editId)return;var t=ctype(),id=curExId();
  if(t==='bal'&&id&&(!F.amount.value||F.amount._auto)){F.amount.value=nf(stats(id).bal);F.amount._auto=true}
  else if(t!=='bal'&&F.amount._auto){F.amount.value='';F.amount._auto=false}}
function typeUI(){var t=ctype();prefill();fillWal();
  $('#cxAmtLbl').textContent=t==='bal'?L('Saldo sekarang di exchange','Current balance on the exchange'):t==='dep'?L('Nominal deposit','Deposit amount'):L('Nominal withdraw','Withdrawal amount');
  F.amount.placeholder='';
  preview()}
/* Saldo harian: withdraw → uang masuk ke Saldo, deposit → uang diambil dari Saldo (dicatat sebagai transaksi Investasi) */
var SPREF=function(t){return A.key+'_cxsal_'+t};
function defOn(t){var v=null;try{v=localStorage.getItem(SPREF(t))}catch(e){}return v===null?t==='wd':v==='1'}
function fillWal(){var t=ctype(),wrap=$('#cxWalWrap'),ws=A.wallets(),s=F.cwal;wrap.hidden=t==='bal'||!ws.length;if(wrap.hidden)return;
  s.innerHTML='';s.appendChild(new Option('-',ws[0].id));s.appendChild(new Option('-',''));
  if(F.cwalOn._t!==t){F.cwalOn.checked=editId?false:defOn(t);F.cwalOn._t=t}
  s.value=F.cwalOn.checked?ws[0].id:'';
  $('#cxWalLbl').textContent=t==='wd'?L('Masukkan ke Saldo','Add to Balance'):L('Ambil dari Saldo','Take from Balance');
  $('#cxWalSub').textContent=L('Saldo kamu sekarang ','Your balance now ')+rp(A.walBal(ws[0].id));wrap.classList.toggle('on',F.cwalOn.checked)}
function curExId(){return F.ex.value==='__new'?null:F.ex.value}
function baseList(){return allEn().filter(function(x){return x.id!==editId})}
function build(){ // → {entries:[], err}
  var t=ctype(),T=terms(F.amount.value),exId=curExId()||'__tmp',date=F.date.value||A.todayStr();
  if(T.bad)return{err:L('Tidak terbaca: "','Can\'t read: "')+T.bad+'"'};if(!T.list.length)return{err:null,entries:[]};
  if(t==='bal'){var v=T.sum;if(T.list[0].explicit){var before=stats(exId,baseList().filter(function(x){return x.date<=date})).bal;v=before+T.sum}
    return{entries:[{type:'bal',amount:Math.round(v),rel:T.list[0].explicit,date:date,ex:exId}]}}
  if(editId)return{entries:[{type:t,amount:T.abs,date:date,ex:exId}],T:T};
  return{entries:T.list.map(function(x){return{type:t,amount:x.v,date:date,ex:exId}}),T:T}}
function preview(){
  var box=$('#cxPrev');box.innerHTML='';var b=build(),t=ctype();
  if(b.err){box.appendChild(el('p','neg',b.err+L('. Contoh: 10.000.000 + 7jt',' . Example: 10.000.000 + 7m')));return}
  if(!b.entries.length){box.appendChild(el('p','hint',t==='bal'?L('Isi saldo sesuai yang tampil di exchange. Win/Lose langsung dihitung ulang.','Enter the balance shown on the exchange. Win/Lose recalculates instantly.'):L('Bisa isi beberapa sekaligus, pisahkan dengan + (atau −). Tiap angka dicatat sebagai transaksi sendiri.','You can enter several at once, separated by + (or −). Each number is saved as its own entry.')));return}
  var exId=curExId()||'__tmp',exName=curExId()?exById(exId).name:(F.exname.value.trim()||L('exchange baru','new exchange'));
  var now=stats(exId,baseList()),list=baseList().concat(b.entries.map(function(x,i){return{id:'p'+i,type:x.type,amount:x.amount,date:x.date,ex:exId,ts:Date.now()+i}})),nx=stats(exId,list);
  if(t!=='bal'&&b.entries.length>1){var chips=el('div','pv-chips');b.entries.forEach(function(x){chips.appendChild(el('span',null,rp(x.amount)))});box.appendChild(chips);
    box.appendChild(el('p','pv-sum',b.entries.length+'× '+(t==='dep'?'deposit':'withdraw')+' · total '+rp(b.T.abs)))}
  else if(t!=='bal'&&editId&&b.T&&b.T.list.length>1)box.appendChild(el('p','pv-sum','= '+rp(b.T.abs)));
  if(t==='bal'&&b.entries[0].rel)box.appendChild(el('p','pv-sum',L('Saldo tercatat ','Recorded balance ')+rp(now.bal)+(b.entries[0].amount-now.bal>=0?' + ':' − ')+rp(Math.abs(b.entries[0].amount-now.bal))+' = '+rp(b.entries[0].amount)));
  var g=el('div','pv-grid');
  function line(l,a,c){var r=el('div','pv-row');r.appendChild(el('span',null,l));var bb=el('span','pv-v');
    var x1=el('b',cls(a)==='neg'?'neg':'',rp(a));var x2=el('b',cls(c)==='neg'?'neg':'',rp(c));bb.appendChild(x1);bb.appendChild(document.createTextNode(' → '));bb.appendChild(x2);r.appendChild(bb);g.appendChild(r)}
  line(L('Saldo ','Balance ')+exName,now.bal,nx.bal);
  var r2=el('div','pv-row');r2.appendChild(el('span',null,'Win/Lose '+exName));var v2=el('span','pv-v');v2.appendChild(el('b',cls(now.pl),rpS(now.pl)));v2.appendChild(document.createTextNode(' → '));v2.appendChild(el('b',cls(nx.pl),rpS(nx.pl)));r2.appendChild(v2);g.appendChild(r2);
  var wid=t!=='bal'&&F.cwal.value;if(wid){var wb=A.walBal(wid),tot=b.entries.reduce(function(a,x){return a+x.amount},0);
    line(L('Saldo kamu','Your balance'),wb,wb+(t==='wd'?tot:-tot))}
  box.appendChild(g);
  if(wid)box.appendChild(el('p','hint',t==='wd'?L('Uang withdraw langsung masuk ke Saldo kamu (tercatat sebagai pemasukan Investasi di Keuangan harian).','The withdrawn money goes straight into your Balance (recorded as Investment income in Daily finances).'):L('Uang deposit diambil dari Saldo kamu (tercatat sebagai pengeluaran Investasi di Keuangan harian).','The deposit is taken from your Balance (recorded as Investment expense in Daily finances).')));
  else if(t!=='bal')box.appendChild(el('p','hint',t==='dep'?L('Deposit menambah saldo dan modal, jadi Win/Lose tidak berubah. Untung/rugi kelihatan saat kamu update saldo.','A deposit adds to both balance and capital, so Win/Lose stays the same. Profit/loss shows when you update the balance.'):L('Withdraw mengurangi saldo, Win/Lose tetap. Kalau saldo jadi minus, update saldo ke angka asli.','A withdrawal lowers the balance; Win/Lose stays. If the balance goes negative, update it to the real figure.')));
  if(nx.bal<0)box.appendChild(el('p','neg',L('⚠ Saldo jadi minus.','⚠ Balance goes negative.')));
}
function submitCx(ev){
  ev.preventDefault();var msg=$('#cxMsg');msg.textContent='';var b=build();
  if(b.err){msg.textContent=b.err;return}if(!b.entries.length){msg.textContent=L('Isi nominal dulu.','Enter an amount.');F.amount.focus();return}
  if(ctype()!=='bal'&&b.entries.some(function(x){return x.amount<=0})){msg.textContent=L('Nominal harus lebih dari 0.','Amount must be above 0.');return}
  if(ctype()==='bal'&&b.entries[0].amount<0){msg.textContent=L('Saldo di exchange tidak bisa minus.','An exchange balance can\'t be negative.');return}
  var exId=curExId();if(!exId){var n=F.exname.value.trim();if(!n){msg.textContent=L('Isi nama exchange baru.','Enter the new exchange name.');F.exname.focus();return}exId=addEx(n).id}
  var c=C(),base=Date.now(),wid=ctype()!=='bal'?F.cwal.value:'';
  if(ctype()!=='bal'){try{localStorage.setItem(SPREF(ctype()),wid?'1':'0')}catch(e){}}
  if(wid){ // catat lewat Keuangan harian → otomatis jadi deposit/withdraw di sini (satu sumber data)
    var D0=A.data();if(editId)c.en=c.en.filter(function(e){return e.id!==editId});
    if(D0.cats.in.indexOf('Investasi')<0)D0.cats.in.push('Investasi');if(D0.cats.out.indexOf('Investasi')<0)D0.cats.out.push('Investasi');
    b.entries.forEach(function(x,i){D0.tx.push({id:A.uid(),type:x.type==='wd'?'in':'out',amount:x.amount,cat:'Investasi',wallet:wid,to:'',ex:exId,date:x.date,note:F.note.value.trim(),ts:base+i})});
    A.save();A.closeM($('#cxModal'));render();A.refresh();var s0=stats(exId),tot=b.entries.reduce(function(a,x){return a+x.amount},0);
    A.toast((ctype()==='wd'?L('Withdraw ','Withdrawal ')+rp(tot)+L(' masuk ke Saldo',' added to Balance'):L('Deposit ','Deposit ')+rp(tot)+L(' diambil dari Saldo',' taken from Balance'))+' ✓ · '+exById(exId).name+' Win/Lose '+rpS(s0.pl));return}
  if(editId){var x=b.entries[0];c.en=c.en.map(function(e){return e.id===editId?{id:e.id,ex:exId,type:x.type,amount:x.amount,date:x.date,note:F.note.value.trim(),ts:e.ts}:e})}
  else b.entries.forEach(function(x,i){c.en.push({id:A.uid(),ex:exId,type:x.type,amount:x.amount,date:x.date,note:F.note.value.trim(),ts:base+i})});
  A.save();A.closeM($('#cxModal'));render();A.refresh();
  var s=stats(exId);A.toast(editId?L('Catatan diperbarui ✓','Entry updated ✓'):(b.entries.length>1?b.entries.length+L(' transaksi dicatat ✓',' entries saved ✓'):L('Tercatat ✓','Saved ✓'))+' · '+exById(exId).name+' Win/Lose '+rpS(s.pl));
}

/* ---------- tempel catatan ---------- */
function secOf(h){h=h.toLowerCase();
  if(/win\s*\/?\s*lose|win.?loss/.test(h))return 'wl';
  if(/kerugian|\brugi\b|\bloss\b/.test(h))return 'loss';
  if(/keuntungan|\buntung\b|profit|cuan/.test(h))return 'profit';
  if(/saldo|balance/.test(h))return 'bal';
  if(/withdraw|\bwd\b|penarikan|\btarik|uang keluar/.test(h))return 'wd';
  if(/deposit|\bdepo\b|uang masuk|top ?up|setor/.test(h))return 'dep';
  if(/investasi|crypto|kripto/.test(h))return 'none';
  return null}
function parseNotes(txt){
  var res={ex:{},order:[],warn:[],claims:{},n:0},sec=null;
  function E(name){var k=name.trim().toLowerCase();if(!res.ex[k]){res.ex[k]={name:pretty(name),dep:[],wd:[],bal:null};res.order.push(k)}return res.ex[k]}
  clean(txt).split(/\r?\n/).forEach(function(raw){var line=raw.trim();if(!line)return;
    var ci=line.indexOf(':'),head=(ci<0?line:line.slice(0,ci)).trim(),rest=ci<0?'':line.slice(ci+1);
    if(!/\d/.test(rest)){var s=secOf(head);if(s)sec=s;return}
    if(!sec||sec==='none'||sec==='wl'){var s2=secOf(head);if(s2&&s2!=='none'){sec=s2;return}res.warn.push(L('Dilewati (belum ada judul bagian): ','Skipped (no section heading yet): ')+line);return}
    var parts=rest.split('='),T=terms(parts[0]),claim=parts[1]!=null?terms(parts[1]):null;
    if(T.bad){res.warn.push(L('Angka tidak terbaca di baris: ','Unreadable number in line: ')+line);return}
    if(!T.list.length)return;var name=head.replace(/^[-•*\d.)\s]+/,'').trim();if(!name)return;
    if(sec==='profit'||sec==='loss'){var k=name.toLowerCase();res.claims[k]=res.claims[k]||{};res.claims[k][sec]=T.abs;return}
    var ex=E(name);
    if(sec==='bal'){ex.bal=T.sum;res.n++;return}
    T.list.forEach(function(x){ex[sec].push(x.v);res.n++});
    if(claim&&claim.list.length&&!claim.bad&&Math.abs(Math.abs(claim.sum)-T.abs)>=1){
      res.warn.push((sec==='dep'?'Deposit ':'Withdraw ')+ex.name+': '+L('di catatan tertulis = ','your note says = ')+(claim.sum<0?'−':'')+nf(claim.sum)+L(', tapi jumlah ',', but the ')+T.list.length+L(' angka = ',' numbers add up to ')+nf(T.abs)+L('. Dipakai ','. Using ')+nf(T.abs)+'.')}
  });
  return res}
function pastePreview(){
  var box=$('#pastePrev');box.innerHTML='';var res=parseNotes($('#pasteTxt').value);$('#pasteGo').disabled=!res.order.length;
  if(!res.order.length){if($('#pasteTxt').value.trim())box.appendChild(el('p','neg',L('Belum ada data yang terbaca. Pastikan ada judul bagian (SALDO SEKARANG / DEPOSIT / WITHDRAW) dan baris "NAMA : angka".','Nothing readable yet. Make sure there are section headings (SALDO SEKARANG / DEPOSIT / WITHDRAW) and lines like "NAME : amount".')));return}
  var wrap=el('div','tbl-wrap'),tb=el('table','cx-tbl small');var hd=el('tr');['Exchange','Deposit','Withdraw',L('Saldo','Balance'),'Win/Lose'].forEach(function(h){hd.appendChild(el('th',null,h))});var th=el('thead');th.appendChild(hd);tb.appendChild(th);
  var bd=el('tbody'),tot={dep:0,wd:0,bal:0,pl:0};
  res.order.forEach(function(k){var e=res.ex[k],dep=e.dep.reduce(function(a,b){return a+b},0),wd=e.wd.reduce(function(a,b){return a+b},0),bal=e.bal!=null?e.bal:dep-wd,pl=bal+wd-dep;
    tot.dep+=dep;tot.wd+=wd;tot.bal+=bal;tot.pl+=pl;
    var tr=el('tr');tr.appendChild(el('td','nm',e.name));tr.appendChild(el('td',null,rp(dep)+' ('+e.dep.length+'×)'));tr.appendChild(el('td',null,rp(wd)+' ('+e.wd.length+'×)'));
    tr.appendChild(el('td',bal<0?'neg':'',rp(bal)+(e.bal==null?' *':'')));var pc=el('td','b '+cls(pl),rpS(pl));
    var cl=res.claims[k];if(cl){var ok=(cl.profit==null||Math.abs(Math.max(pl,0)-cl.profit)<1)&&(cl.loss==null||Math.abs(Math.max(-pl,0)-cl.loss)<1);
      pc.appendChild(el('small',ok?'ok':'warn',ok?L(' ✓ cocok dengan catatan',' ✓ matches your note'):L(' ⚠ catatan: ',' ⚠ note: ')+(cl.profit?L('untung ','profit ')+nf(cl.profit):'')+(cl.loss?L(' rugi ',' loss ')+nf(cl.loss):'')))}
    tr.appendChild(pc);bd.appendChild(tr)});
  tb.appendChild(bd);var ft=el('tfoot'),fr=el('tr');fr.appendChild(el('td','nm','Total'));fr.appendChild(el('td',null,rp(tot.dep)));fr.appendChild(el('td',null,rp(tot.wd)));fr.appendChild(el('td',tot.bal<0?'neg':'',rp(tot.bal)));fr.appendChild(el('td','b '+cls(tot.pl),rpS(tot.pl)));ft.appendChild(fr);tb.appendChild(ft);
  wrap.appendChild(tb);box.appendChild(wrap);
  if(res.order.some(function(k){return res.ex[k].bal==null}))box.appendChild(el('p','hint',L('* saldo belum diisi, dihitung dari deposit − withdraw.','* balance not given, calculated from deposits − withdrawals.')));
  res.warn.forEach(function(w){box.appendChild(el('p','warn','⚠ '+w))});
  box.appendChild(el('p','hint',res.n+L(' catatan siap diimpor.',' entries ready to import.')));
  box._res=res}
function openPaste(){$('#pasteDate').value=A.todayStr();$('#pasteMode').value=C().en.length?'replace':'add';$('#pasteMode').closest('label').hidden=!C().en.length;pastePreview();A.openM('#pasteModal');setTimeout(function(){$('#pasteTxt').focus()},40)}
function doImport(){
  var res=$('#pastePrev')._res;if(!res||!res.order.length)return;var date=$('#pasteDate').value||A.todayStr(),mode=$('#pasteMode').value,c=C();
  function go(){if(mode==='replace'&&c.en.length){c.en=[]}
    addRes(c,res,date);
    A.save();A.closeM($('#pasteModal'));$('#pasteTxt').value='';filterEx='all';render();A.refresh();
    var t=totalStats();A.toast(L('Catatan diimpor ✓ Total Win/Lose ','Notes imported ✓ Total Win/Lose ')+rpS(t.pl))}
  if(mode==='replace'&&c.en.length){A.closeM($('#pasteModal'));A.confirmDlg(L('Ganti semua data crypto?','Replace all crypto data?'),L('Riwayat crypto sekarang ('+c.en.length+' catatan) diganti dengan isi catatan yang ditempel.','Your current crypto history ('+c.en.length+' entries) will be replaced by the pasted notes.'),L('Ya, ganti','Yes, replace')).then(function(ok){if(ok)go()})}
  else go()}

/* ---------- kelola exchange ---------- */
function openEx(){
  var box=$('#exFields');box.innerHTML='';
  if(!C().ex.length)box.appendChild(el('p','muted',L('Belum ada exchange. Tambah di bawah atau pilih yang populer.','No exchanges yet. Add one below or pick a popular one.')));
  C().ex.forEach(function(x){var r=el('div','ex-row');var col=document.createElement('input');col.type='color';col.value=x.color;col.setAttribute('aria-label',L('Warna','Color'));
    col.onchange=function(){x.color=col.value;A.save();render()};
    var n=document.createElement('input');n.value=x.name;n.maxLength=24;n.setAttribute('aria-label',L('Nama exchange','Exchange name'));n.onchange=function(){var v=n.value.trim();if(v){x.name=v;A.save();render()}};
    var cnt=allEn().filter(function(e){return e.ex===x.id}).length;
    var del=el('button','btn btn-ghost btn-sm danger',L('Hapus','Delete'));del.type='button';
    del.onclick=function(){A.closeM($('#exModal'));A.confirmDlg(L('Hapus '+x.name+'?','Delete '+x.name+'?'),cnt?L(cnt+' catatan deposit/withdraw/saldo di exchange ini ikut terhapus.','Its '+cnt+' deposit/withdrawal/balance entries will be deleted too.'):'').then(function(ok){
      if(ok){var c=C();c.ex=c.ex.filter(function(y){return y!==x});c.en=c.en.filter(function(e){return e.ex!==x.id});(A.data().tx||[]).forEach(function(t){if(t.ex===x.id)t.ex=''});A.save();render();A.refresh();A.toast(L('Exchange dihapus','Exchange deleted'))}})};
    r.appendChild(col);r.appendChild(n);r.appendChild(el('small',null,cnt+'×'));r.appendChild(del);box.appendChild(r)});
  var sb=el('button','btn btn-ghost btn-sm seed-btn',L('📥 Masukkan data saya (Binance & Gate, 26 Nov)','📥 Load my data (Binance & Gate, 26 Nov)'));sb.type='button';
  sb.onclick=function(){A.closeM($('#exModal'));var c=C();
    function go(){c.en=[];seed(c,true);filterEx='all';render();A.refresh();A.toast(L('Data Binance & Gate dimasukkan ✓ Total Win/Lose ','Binance & Gate data loaded ✓ Total Win/Lose ')+rpS(totalStats().pl))}
    if(c.en.length)A.confirmDlg(L('Ganti data crypto sekarang?','Replace current crypto data?'),L('Riwayat crypto sekarang ('+c.en.length+' catatan) diganti dengan data Binance & Gate kamu.','Your current crypto history ('+c.en.length+' entries) will be replaced with your Binance & Gate data.'),L('Ya, ganti','Yes, replace')).then(function(ok){if(ok)go()});else go()};
  box.appendChild(sb);
  var pr=$('#exPresets');pr.innerHTML='';pr.appendChild(el('span',null,L('Populer:','Popular:')));
  PRESET_NAMES.filter(function(n){return !exByName(n)}).forEach(function(n){var b=el('button','chip',n);b.type='button';b.onclick=function(){addEx(n);A.save();openEx();render()};pr.appendChild(b)});
  A.openM('#exModal')}

/* ---------- CSV ---------- */
function csv(){
  var TYN={dep:'Deposit',wd:'Withdraw',bal:L('Update saldo','Balance update')},rows=[[L('Tanggal','Date'),'Exchange',L('Jenis','Type'),L('Nominal','Amount'),L('Catatan','Note')]];
  sortEn(allEn()).forEach(function(e){rows.push([e.date,exById(e.ex).name,TYN[e.type],e.type==='wd'?-e.amount:e.amount,e.note||''])});
  rows.push([]);rows.push(['Exchange',L('Saldo','Balance'),'Deposit','Withdraw','Win/Lose','ROI %']);var t=totalStats();
  t.per.forEach(function(s){rows.push([s.ex.name,s.bal,s.dep,s.wd,s.pl,s.roi.toFixed(2)])});rows.push(['Total',t.bal,t.dep,t.wd,t.pl,t.roi.toFixed(2)]);
  var out='sep=;\r\n'+rows.map(function(r){return r.map(function(v){v=String(v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(';')}).join('\r\n');
  A.download('dompetflow-crypto-'+A.todayStr()+'.csv','﻿'+out,'text/csv;charset=utf-8');A.toast(L('CSV diunduh ✓','CSV downloaded ✓'))}

/* ---------- init ---------- */
function init(api){
  A=api;F=$('#cxForm');if(!F)return;
  $$('.vtabs [role=tab]').forEach(function(b){b.onclick=function(){setView(b.getAttribute('data-view'))}});
  $('#addCx').onclick=function(){openCx(null)};$('#cxPaste').onclick=openPaste;$('#cxPaste2').onclick=openPaste;$('#cxManage').onclick=openEx;$('#cxAddEx').onclick=openEx;$('#cxCsv').onclick=csv;
  $$('input[name=ctype]',F).forEach(function(r){r.onchange=function(){typeUI();if(F.amount._auto){F.amount.focus();F.amount.select()}}});
  F.cwalOn.onchange=function(){fillWal();preview()};
  F.ex.onchange=function(){$('#cxNewWrap').hidden=F.ex.value!=='__new';if(F.ex.value==='__new')F.exname.focus();prefill();preview()};
  F.amount.addEventListener('keydown',function(){F.amount._prev=F.amount.value});F.amount.addEventListener('beforeinput',function(){F.amount._prev=F.amount.value});F.amount.addEventListener('input',function(e){liveDots(F.amount,e);F.amount._auto=false;preview()});F.exname.addEventListener('input',preview);F.date.addEventListener('change',preview);
  F.amount.addEventListener('blur',function(){var T=terms(F.amount.value);if(!T.bad&&T.list.length===1&&!T.list[0].explicit&&/^[\d.,\s]+$/.test(clean(F.amount.value).replace(/rp/i,'')))F.amount.value=nf(T.list[0].v)});
  F.addEventListener('submit',submitCx);
  $('#cxDel').onclick=function(){var id=editId;A.closeM($('#cxModal'));A.confirmDlg(L('Hapus catatan ini?','Delete this entry?'),L('Saldo dan Win/Lose dihitung ulang otomatis.','Balance and Win/Lose will be recalculated.')).then(function(ok){
    if(ok){C().en=C().en.filter(function(e){return e.id!==id});A.save();render();A.refresh();A.toast(L('Catatan dihapus','Entry deleted'))}})};
  $('#pasteTxt').addEventListener('input',pastePreview);$('#pasteGo').onclick=doImport;
  $('#exAdd').onsubmit=function(e){e.preventDefault();var n=e.target.name.value.trim();if(!n)return;if(exByName(n)){A.toast(L('Exchange itu sudah ada.','That exchange already exists.'));return}addEx(n);e.target.reset();A.save();openEx();render();A.toast(L('Exchange ditambahkan ✓','Exchange added ✓'))};
  var v='daily';try{v=localStorage.getItem('atf_fin_view')||'daily'}catch(e){}if(location.hash==='#crypto')v='crypto';else if(location.hash==='#harian')v='daily';
  setView(v,false);
}
window.DF_CRYPTO={reseed:function(){var c=C();if(c.en.length){A.toast(L('Data crypto kamu masih ada, tidak perlu dimasukkan lagi ✓','Your crypto data is still here ✓'));return}seed(c,true);A.save();render();A.toast(L('Data crypto dimasukkan ✓','Crypto data added ✓'))},exchanges:function(){return A?C().ex:[]},addEx:function(n){var x=addEx(n);A.save();return x},exName:function(id){return A?exById(id).name:''},init:init,render:render,view:view,add:function(){openCx(null)},totalBal:function(){return A?totalStats().bal:0},
  _terms:terms,_parse:parseNotes,_stats:function(){return totalStats()}};
})();
