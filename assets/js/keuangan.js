/* ==========================================================
   ai-tool-flow · keuangan.js — DompetFlow (/keuangan/)
   Pencatat keuangan: transaksi, dompet, kategori, anggaran,
   grafik SVG, insight otomatis, export/backup/restore.
   Data disimpan per akun di localStorage (kunci atf_fin_<email>).
   ========================================================== */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

/* ---------- bahasa ---------- */
function en(){return (window.ATF_LANG&&window.ATF_LANG()==='en')}
function L(id,e){return en()?e:id}
var CAT_EN={"Kebutuhan":"Needs","Makan & Minum":"Food & Drinks","Transportasi":"Transport","Belanja":"Shopping","Tagihan & Utilitas":"Bills & Utilities","Hiburan":"Entertainment","Kesehatan":"Health","Pendidikan":"Education","Modal Usaha":"Business Capital","Iklan & Promosi":"Ads & Promotion","Lainnya":"Other","Gaji":"Salary","Penjualan":"Sales","Bonus":"Bonus","Investasi":"Investment","Tunai":"Cash","Bank":"Bank","E-Wallet":"E-Wallet","Transfer":"Transfer"};
function nm(s){return en()&&CAT_EN[s]?CAT_EN[s]:s}
var ICON={"Kebutuhan":"🧺","Makan & Minum":"🍜","Transportasi":"🛵","Belanja":"🛍️","Tagihan & Utilitas":"💡","Hiburan":"🎬","Kesehatan":"💊","Pendidikan":"📚","Modal Usaha":"📦","Iklan & Promosi":"📣","Lainnya":"✨","Gaji":"💼","Penjualan":"🛒","Bonus":"🎁","Investasi":"📈"};
var COLORS=["#FF4FA3","#7B5CFF","#2FD3E0","#FFB547","#3DDC97","#FF5C5C","#4C8DFF","#FF8A3D","#C77DFF","#A89FB6"];

/* ---------- format ---------- */
function rp(n,sign){var s=new Intl.NumberFormat('id-ID',{maximumFractionDigits:0}).format(Math.abs(Math.round(n||0)));return (sign&&n>0?'+':'')+(n<0?'−':'')+'Rp'+s}
function rpShort(n){var a=Math.abs(n);if(a>=1e9)return (n/1e9).toFixed(1).replace('.0','')+(en()?'B':'M');if(a>=1e6)return (n/1e6).toFixed(1).replace('.0','')+(en()?'M':'jt');if(a>=1e3)return Math.round(n/1e3)+(en()?'K':'rb');return String(Math.round(n))}
function parseAmt(s){return parseInt(String(s||'').replace(/\D/g,''),10)||0}
function fmtInput(el){var v=el.value,pos=el.selectionStart==null?v.length:el.selectionStart,old=el._prev||'',dg=function(x){return x.replace(/\D/g,'')};
  if(v.length===old.length-1&&dg(v)===dg(old)&&pos>0){v=v.slice(0,pos-1)+v.slice(pos);pos--} // hapus titik → hapus angka sebelumnya
  var k=dg(v.slice(0,pos)).length,n=parseAmt(v),out=n?new Intl.NumberFormat('id-ID').format(n):'';el.value=out;
  if(document.activeElement===el){var c=0,i=0;for(;i<out.length&&c<k;i++)if(/\d/.test(out[i]))c++;try{el.setSelectionRange(i,i)}catch(e){}}el._prev=out}
function loc(){return en()?'en-US':'id-ID'}
function ym(d){return d.slice(0,7)}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function monthLabel(key,short){var p=key.split('-');return new Intl.DateTimeFormat(loc(),short?{month:'short'}:{month:'long',year:'numeric'}).format(new Date(+p[0],+p[1]-1,1))}
function addMonth(key,n){var p=key.split('-');var d=new Date(+p[0],+p[1]-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function dayLabel(ds){var p=ds.split('-');return new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long'}).format(new Date(+p[0],+p[1]-1,+p[2]))}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}

/* ---------- data ---------- */
var KEY,D,cur=todayStr().slice(0,7),editId=null;
function defaults(){return{v:3,wallets:[{id:'w1',name:'Saldo',init:0}],
  cats:{out:["Kebutuhan","Investasi"],in:["Gaji","Penjualan","Bonus","Investasi","Lainnya"]},
  budgets:{},tx:[]}}
function load(){try{var j=JSON.parse(localStorage.getItem(KEY)||'null');D=j&&j.v?j:defaults()}catch(e){D=defaults()}migrate();snapshot()}
/* ---------- cadangan otomatis & kembalikan data ---------- */
function snapKey(){return KEY+'_snaps'}
function getSnaps(){try{var a=JSON.parse(localStorage.getItem(snapKey())||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function sumOf(d){var tx=(d&&d.tx)||[],init=((d&&d.wallets)||[]).reduce(function(a,w){return a+(+w.init||0)},0),bal=init;
  tx.forEach(function(t){if(t.type==='in')bal+=t.amount;else if(t.type==='out')bal-=t.amount});return{bal:bal,init:init,tx:tx.length,cx:(d&&d.crypto&&d.crypto.en)?d.crypto.en.length:0}}
function hasData(d){var x=sumOf(d);return x.tx>0||x.init!==0||x.cx>0}
function snapshot(force){if(!D||!hasData(D))return;var list=getSnaps(),j=JSON.stringify(D),now=Date.now();if(list.length&&list[list.length-1].j===j)return;
  // paling banyak satu cadangan per jam (kondisi awal jam itu), simpan 10 terakhir
  if(!force&&list.length&&now-list[list.length-1].t<36e5)return;list.push({t:now,j:j});while(list.length>10)list.shift();
  for(var k=0;k<4;k++){try{localStorage.setItem(snapKey(),JSON.stringify(list));return}catch(e){if(list.length<=1)return;list.shift()}}}
function backups(){var out=[];try{var b=localStorage.getItem(KEY+'_bak_v2');if(b)out.push({t:0,old:true,j:b})}catch(e){}
  getSnaps().forEach(function(x){out.push({t:x.t,j:x.j})});var cj=JSON.stringify(D);
  return out.map(function(x){try{x.d=JSON.parse(x.j)}catch(e){return null}x.s=sumOf(x.d);return x}).filter(function(x){return x&&hasData(x.d)&&x.j!==cj}).reverse()}
function bkLabel(x){return x.old?L('Sebelum update "satu Saldo"','Before the "single Balance" update'):new Intl.DateTimeFormat(loc(),{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(x.t))}
function bkInfo(x){return L('Saldo ','Balance ')+rp(x.s.bal)+' · '+x.s.tx+L(' transaksi',' transactions')+(x.s.cx?' · '+x.s.cx+L(' catatan crypto',' crypto entries'):'')}
function doRecover(x){snapshot(true);var d=JSON.parse(x.j);d.v=d.v||1;d.cats=d.cats||defaults().cats;d.budgets=d.budgets||{};d.tx=d.tx||[];d.wallets=d.wallets||defaults().wallets;D=d;migrate();save();
  cur=todayStr().slice(0,7);closeM($('#recModal'));$('#restoreBar').hidden=true;render();toast(L('Data dikembalikan ✓ · Saldo ','Data restored ✓ · Balance ')+rp(sumOf(D).bal))}
function openRecover(){var box=$('#recList');box.innerHTML='';var list=backups();
  if(!list.length){box.appendChild(el('div','rec-empty',L('Belum ada cadangan lain di browser ini. Kalau punya file backup (.json), pakai ♻️ Restore. Saldo bisa diisi ulang lewat "Atur saldo awal".','No other backups in this browser yet. If you have a backup file (.json), use ♻️ Restore. You can re-enter your balance via "Set opening balance".')))}
  list.forEach(function(x){var r=el('div','rec-item');var t=el('div','rec-t');t.appendChild(el('b',null,bkLabel(x)));t.appendChild(el('small',null,bkInfo(x)));
    var btn=el('button','btn btn-primary btn-sm',L('Kembalikan','Restore'));btn.type='button';btn.onclick=function(){confirmDlg(L('Kembalikan data ini?','Restore this data?'),bkInfo(x)+'. '+L('Data sekarang dicadangkan dulu, jadi masih bisa dibalikin lagi.','Your current data is backed up first, so you can switch back.')).then(function(ok){if(ok)doRecover(x)})};
    r.append(t,btn);box.appendChild(r)});
  if(window.DF_CRYPTO&&window.DF_CRYPTO.reseed){var cr=el('div','rec-item rec-cx');var ct=el('div','rec-t');ct.appendChild(el('b',null,L('📈 Data crypto kamu (Binance & Gate)','📈 Your crypto data (Binance & Gate)')));ct.appendChild(el('small',null,L('Masukkan lagi catatan deposit, withdraw & saldo per 26 Nov.','Re-add the deposit, withdrawal & balance notes as of 26 Nov.')));
    var cb=el('button','btn btn-ghost btn-sm',L('Masukkan','Add'));cb.type='button';cb.onclick=function(){window.DF_CRYPTO.reseed();closeM($('#recModal'));render()};cr.append(ct,cb);box.appendChild(cr)}
  openM('#recModal')}
function checkLost(){var bar=$('#restoreBar');if(!bar)return;var me=sumOf(D),list=backups();if(me.tx>0||me.init!==0){bar.hidden=true;return}
  var best=list.filter(function(x){return x.s.tx>0||x.s.init!==0})[0];var dis=null;try{dis=localStorage.getItem(KEY+'_rbdis')}catch(e){}
  if(!best||dis===String(best.t)+best.s.tx){bar.hidden=true;return}
  $('#rbInfo').textContent=bkLabel(best)+' · '+bkInfo(best);bar.hidden=false;bar._best=best}
// v2: kategori pengeluaran cuma "Kebutuhan" + "Investasi" (ke bursa). Kategori lama digabung jadi Kebutuhan.
function migrate(){if(D.v<2){D.cats=D.cats||{};D.cats.out=["Kebutuhan","Investasi"];D.cats.in=D.cats.in||defaults().cats.in;if(D.cats.in.indexOf('Investasi')<0)D.cats.in.splice(Math.max(0,D.cats.in.length-1),0,'Investasi');
  (D.tx||[]).forEach(function(t){if(t.type==='out'&&D.cats.out.indexOf(t.cat)<0)t.cat='Kebutuhan'});
  var b=0;Object.keys(D.budgets||{}).forEach(function(k){if(k!=='Investasi')b+=D.budgets[k]||0});D.budgets=b?{Kebutuhan:b}:{};D.v=2}
  if(D.v<3)toOne();save()}
// v3: tidak ada lagi Tunai/Bank/E-Wallet → semua dilebur jadi satu "Saldo" (jumlah uang tetap sama, transfer antar-dompet dibuang)
function toOne(){try{localStorage.setItem(KEY+'_bak_v2',JSON.stringify(D))}catch(e){}
  var ws=D.wallets&&D.wallets.length?D.wallets:[{id:'w1',init:0}],id=ws[0].id,init=ws.reduce(function(a,w){return a+(+w.init||0)},0);
  D.wallets=[{id:id,name:'Saldo',init:init}];D.tx=(D.tx||[]).filter(function(t){return t.type!=='transfer'});D.tx.forEach(function(t){t.wallet=id;t.to=''});D.v=3}
function isInv(t){return t.cat==='Investasi'&&(t.type==='out'||t.type==='in')}
function exNm(id){return id&&window.DF_CRYPTO?window.DF_CRYPTO.exName(id):''}
function save(){snapshot();try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){toast(L('Gagal menyimpan. Penyimpanan browser penuh?','Save failed. Is browser storage full?'))}}
function wal(id){for(var i=0;i<D.wallets.length;i++)if(D.wallets[i].id===id)return D.wallets[i];return{name:'?'}}
function monthTx(key){return D.tx.filter(function(t){return ym(t.date)===key})}
function totals(list){var r={in:0,out:0};list.forEach(function(t){if(t.type==='in')r.in+=t.amount;else if(t.type==='out')r.out+=t.amount});return r}
function walletBal(w){var b=+w.init||0;D.tx.forEach(function(t){if(t.type==='in'&&t.wallet===w.id)b+=t.amount;if(t.type==='out'&&t.wallet===w.id)b-=t.amount;
  if(t.type==='transfer'){if(t.wallet===w.id)b-=t.amount;if(t.to===w.id)b+=t.amount}});return b}

/* ---------- UI util ---------- */
function toast(m){var t=$('#toastF');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},2400)}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function openM(id){var m=$(id);m.hidden=false;var f=m.querySelector('input:not([type=radio]),select,button.btn-primary');if(f)setTimeout(function(){f.focus()},30)}
function closeM(m){m.hidden=true}
function confirmDlg(text,sub,ok){return new Promise(function(res){$('#cfText').textContent=text;$('#cfSub').textContent=sub||'';$('#cfOk').textContent=ok||L('Ya, hapus','Yes, delete');openM('#cfModal');
  $('#cfOk').onclick=function(){closeM($('#cfModal'));res(true)};$('#cfModal')._cancel=function(){res(false)}})}

/* ---------- render ---------- */
function render(){
  var mp=cur.split('-'),md=new Date(+mp[0],+mp[1]-1,1);$('#mLabel').textContent=new Intl.DateTimeFormat(loc(),{month:'long'}).format(md);$('#mYear').textContent=mp[0];
  $('#mPick').value=cur;$('#mToday').hidden=cur===todayStr().slice(0,7);$('#mToday').textContent=L('↺ Bulan ini','↺ This month');
  var mt=monthTx(cur),t=totals(mt),pt=totals(monthTx(addMonth(cur,-1)));
  var bal=D.wallets.reduce(function(a,w){return a+walletBal(w)},0);
  $('#sBal').textContent=rp(bal);$('#sBal').style.color=bal<0?'var(--error)':'';var cxb=window.DF_CRYPTO?window.DF_CRYPTO.totalBal():0;
  $('#sWal').textContent=cxb?L('+ di crypto ','+ in crypto ')+rp(cxb):L('uang kamu sekarang','your money now');
  $('#sIn').textContent=rp(t.in);$('#sOut').textContent=rp(t.out);
  $('#sInD').textContent=mt.filter(function(x){return x.type==='in'}).length+' '+L('transaksi','transactions');
  $('#sOutD').textContent=pt.out?((t.out>=pt.out?'▲ ':'▼ ')+Math.abs(Math.round((t.out-pt.out)/pt.out*100))+'% '+L('vs bulan lalu','vs last month')):mt.filter(function(x){return x.type==='out'}).length+' '+L('transaksi','transactions');
  var inv=mt.filter(function(x){return x.type==='out'&&x.cat==='Investasi'}).reduce(function(a,x){return a+x.amount},0);if(inv)$('#sOutD').textContent+=' · '+L('investasi ','investing ')+rpShort(inv);
  var net=t.in-t.out;$('#sNet').textContent=rp(net,true);$('#sNet').style.color=net<0?'var(--error)':net>0?'var(--success)':'';
  $('#sRate').textContent=t.in?L('Rasio tabungan ','Savings rate ')+Math.round(net/t.in*100)+'%':L('Belum ada pemasukan','No income yet');
  renderFilters();renderList(mt);renderDonut(mt);renderBudgets(mt);renderWallets();renderBars();renderInsights(mt,t,pt);
  if(window.DF_CRYPTO)window.DF_CRYPTO.render();
}
function renderFilters(){var s=$('#fcat'),v=s.value||'all';s.innerHTML='';s.appendChild(new Option(L('Semua kategori','All categories'),'all'));
  D.cats.out.concat(D.cats.in.filter(function(c){return D.cats.out.indexOf(c)<0})).forEach(function(c){s.appendChild(new Option(nm(c),c))});s.value=v;if(s.value!==v)s.value='all'}
function renderList(mt){
  var box=$('#txList');box.innerHTML='';var q=$('#fq').value.trim().toLowerCase(),ft=$('#ftype').value,fc=$('#fcat').value;
  var list=mt.filter(function(t){if(ft!=='all'&&t.type!==ft)return false;if(fc!=='all'&&t.cat!==fc)return false;
    if(q){var hay=(t.note+' '+t.cat+' '+nm(t.cat)+' '+wal(t.wallet).name).toLowerCase();if(hay.indexOf(q)<0)return false}return true})
    .sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:(b.ts||0)-(a.ts||0)});
  if(!list.length){var e=el('div','empty');e.appendChild(el('b',null,mt.length?L('Tidak ada yang cocok','No matches'):L('Belum ada transaksi bulan ini','No transactions this month')));
    e.appendChild(el('span',null,mt.length?L('Coba ubah filter atau kata kunci.','Try changing the filters or keyword.'):L('Klik "＋ Transaksi" untuk mulai mencatat.','Click "＋ Transaction" to start tracking.')));box.appendChild(e);return}
  var day=null,dayBox;
  list.forEach(function(t){
    if(t.date!==day){day=t.date;var h=el('div','tx-day');h.appendChild(el('span',null,dayLabel(day)));
      var dt=totals(list.filter(function(x){return x.date===day}));h.appendChild(el('span',null,(dt.out?'−'+rpShort(dt.out):'')+(dt.in?'  +'+rpShort(dt.in):'')));box.appendChild(h)}
    var r=el('div','tx');r.tabIndex=0;r.setAttribute('role','button');
    var tr=t.type==='transfer',col=tr?'#A89FB6':t.type==='in'?'#3DDC97':COLORS[Math.max(0,D.cats.out.indexOf(t.cat))%COLORS.length];
    var ic=el('div','ic',tr?'🔁':(ICON[t.cat]||(t.type==='in'?'💰':'💸')));ic.style.background=col+'22';
    var mid=el('div');mid.appendChild(el('div','t1',t.note||(tr?L('Transfer','Transfer'):isInv(t)&&t.ex?(t.type==='out'?L('Deposit ke ','Deposit to '):L('Withdraw dari ','Withdraw from '))+exNm(t.ex):nm(t.cat))));
    mid.appendChild(el('div','t2',tr?(nm(wal(t.wallet).name)+' → '+nm(wal(t.to).name)):isInv(t)&&t.ex?((t.type==='out'?L('Investasi → ','Investment → '):L('Investasi ← ','Investment ← '))+exNm(t.ex)):(t.note?nm(t.cat):(t.type==='in'?L('Pemasukan','Income'):L('Pengeluaran','Expense')))));
    var a=el('div','amt '+(tr?'tr':t.type),(t.type==='out'?'−':t.type==='in'?'+':'')+rp(t.amount));
    r.append(ic,mid,a);r.onclick=function(){openTx(t)};r.onkeydown=function(ev){if(ev.key==='Enter')openTx(t)};box.appendChild(r)});
}
function renderDonut(mt){
  var box=$('#donut');box.innerHTML='';var by={};mt.forEach(function(t){if(t.type==='out')by[t.cat]=(by[t.cat]||0)+t.amount});
  var arr=Object.keys(by).map(function(k){return{k:k,v:by[k]}}).sort(function(a,b){return b.v-a.v}),tot=arr.reduce(function(a,b){return a+b.v},0);
  if(!tot){box.appendChild(el('p','muted',L('Belum ada pengeluaran bulan ini.','No spending this month.')));box.style.display='block';return}box.style.display='';
  if(arr.length>7){var rest=arr.slice(6).reduce(function(a,b){return a+b.v},0);arr=arr.slice(0,6).concat([{k:'Lainnya',v:rest,grp:true}])}
  var R=60,C=2*Math.PI*R,off=0,NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 160 160');
  var bg=document.createElementNS(NS,'circle');bg.setAttribute('cx',80);bg.setAttribute('cy',80);bg.setAttribute('r',R);bg.setAttribute('fill','none');bg.setAttribute('stroke','#2E2939');bg.setAttribute('stroke-width',22);svg.appendChild(bg);
  var ul=el('ul');
  arr.forEach(function(s,i){var col=COLORS[i%COLORS.length],len=s.v/tot*C;var c=document.createElementNS(NS,'circle');
    c.setAttribute('cx',80);c.setAttribute('cy',80);c.setAttribute('r',R);c.setAttribute('fill','none');c.setAttribute('stroke',col);c.setAttribute('stroke-width',22);
    c.setAttribute('stroke-dasharray',Math.max(0,len-1.5)+' '+(C-len+1.5));c.setAttribute('stroke-dashoffset',-off);c.setAttribute('transform','rotate(-90 80 80)');svg.appendChild(c);off+=len;
    var li=el('li');var dot=el('i');dot.style.background=col;li.append(dot,el('span',null,nm(s.k)),el('span',null,Math.round(s.v/tot*100)+'%'));ul.appendChild(li)});
  var t1=document.createElementNS(NS,'text');t1.setAttribute('x',80);t1.setAttribute('y',76);t1.setAttribute('text-anchor','middle');t1.setAttribute('fill','#A89FB6');t1.setAttribute('font-size','11');t1.setAttribute('font-family','Inter');t1.textContent=L('Total keluar','Total spent');
  var t2=document.createElementNS(NS,'text');t2.setAttribute('x',80);t2.setAttribute('y',96);t2.setAttribute('text-anchor','middle');t2.setAttribute('fill','#fff');t2.setAttribute('font-size','17');t2.setAttribute('font-weight','800');t2.setAttribute('font-family','Poppins');t2.textContent=rpShort(tot);
  svg.append(t1,t2);box.append(svg,ul);
}
function renderBudgets(mt){
  var box=$('#budgets');box.innerHTML='';var by={};mt.forEach(function(t){if(t.type==='out')by[t.cat]=(by[t.cat]||0)+t.amount});
  var ks=Object.keys(D.budgets).filter(function(k){return D.budgets[k]>0});
  if(!ks.length){box.appendChild(el('p','muted',L('Belum ada anggaran. Klik "Atur" untuk menentukan batas per kategori.','No budgets yet. Click "Set" to add category limits.')));return}
  ks.forEach(function(k){var used=by[k]||0,lim=D.budgets[k],pct=used/lim*100;var d=el('div','bud');var top=el('div','bud-top');
    top.append(el('span',null,(ICON[k]||'•')+' '+nm(k)),el('span',null,rp(used)+' / '+rp(lim)));
    var bar=el('div','bud-bar'),i=el('i',pct>100?'over':pct>=80?'warn':'');i.style.width=Math.min(100,pct)+'%';bar.appendChild(i);d.append(top,bar);box.appendChild(d)});
}
function renderWallets(){var box=$('#wallets');box.innerHTML='';var w=D.wallets[0],ti=0,to=0;D.tx.forEach(function(t){if(t.type==='in')ti+=t.amount;else if(t.type==='out')to+=t.amount});
  var row=function(l,v,c){var r=el('div','wal'+(c?' '+c:''));var b=el('b',null,v);r.append(el('span',null,l),b);box.appendChild(r);return b};
  row(L('Saldo awal','Opening balance'),rp(+w.init||0));row(L('Total pemasukan','Total income'),'+'+rp(ti));row(L('Total pengeluaran','Total expenses'),'−'+rp(to));
  var b=walletBal(w),v=row(L('Saldo sekarang','Balance now'),rp(b),'wal-tot');if(b<0)v.style.color='var(--error)'}
function renderBars(){
  var box=$('#bars');box.innerHTML='';var ms=[];for(var i=5;i>=0;i--)ms.push(addMonth(cur,-i));
  var data=ms.map(function(m){return totals(monthTx(m))}),max=Math.max.apply(null,data.map(function(d){return Math.max(d.in,d.out)}).concat([1]));
  var NS='http://www.w3.org/2000/svg',W=320,H=150,svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+(H+22));
  var gw=W/6;
  ms.forEach(function(m,i){var d=data[i],x=i*gw+gw/2,bw=13;
    [[d.in,'#3DDC97',-bw-1],[d.out,'#FF4FA3',1]].forEach(function(p){var h=p[0]/max*(H-10);var r=document.createElementNS(NS,'rect');
      r.setAttribute('x',x+p[2]);r.setAttribute('y',H-h);r.setAttribute('width',bw);r.setAttribute('height',Math.max(h,p[0]?2:0));r.setAttribute('rx',4);r.setAttribute('fill',p[1]);
      var ti=document.createElementNS(NS,'title');ti.textContent=rp(p[0]);r.appendChild(ti);svg.appendChild(r)});
    var t=document.createElementNS(NS,'text');t.setAttribute('x',x);t.setAttribute('y',H+16);t.setAttribute('text-anchor','middle');t.setAttribute('font-size','11');t.setAttribute('font-family','Inter');
    t.setAttribute('fill',m===cur?'#fff':'#A89FB6');t.setAttribute('font-weight',m===cur?'700':'400');t.textContent=monthLabel(m,true);svg.appendChild(t)});
  var base=document.createElementNS(NS,'line');base.setAttribute('x1',0);base.setAttribute('x2',W);base.setAttribute('y1',H);base.setAttribute('y2',H);base.setAttribute('stroke','#2E2939');svg.appendChild(base);
  box.appendChild(svg);
}
function renderInsights(mt,t,pt){
  var ul=$('#insights');ul.innerHTML='';var out=[];
  if(!mt.length){out.push(L('Belum ada transaksi bulan ini. Mulai catat dari tombol "＋ Transaksi".','No transactions this month. Start with the "＋ Transaction" button.'))}
  else{
    var by={};mt.forEach(function(x){if(x.type==='out')by[x.cat]=(by[x.cat]||0)+x.amount});
    var top=Object.keys(by).sort(function(a,b){return by[b]-by[a]})[0];
    if(top)out.push(L('Pengeluaran terbesar: '+nm(top)+' ('+rp(by[top])+', '+Math.round(by[top]/t.out*100)+'% dari total).','Biggest spending: '+nm(top)+' ('+rp(by[top])+', '+Math.round(by[top]/t.out*100)+'% of total).'));
    if(t.in){var rate=Math.round((t.in-t.out)/t.in*100);
      if(rate>=20)out.push(L('Mantap! Kamu menyisihkan '+rate+'% dari pemasukan bulan ini. 🎉','Nice! You kept '+rate+'% of this month\'s income. 🎉'));
      else if(rate>=0)out.push(L('Rasio tabungan '+rate+'%. Coba targetkan minimal 20%.','Savings rate is '+rate+'%. Try aiming for at least 20%.'));
      else out.push(L('Pengeluaran melebihi pemasukan sebesar '+rp(t.out-t.in)+'.','Spending exceeded income by '+rp(t.out-t.in)+'.'))}
    var over=Object.keys(D.budgets).filter(function(k){return D.budgets[k]>0&&(by[k]||0)>D.budgets[k]});
    if(over.length)out.push(L('Anggaran terlewati: ','Over budget: ')+over.map(nm).join(', ')+'.');
    if(pt.out&&t.out){var ch=Math.round((t.out-pt.out)/pt.out*100);out.push(ch>0?L('Pengeluaran naik '+ch+'% dibanding bulan lalu.','Spending is up '+ch+'% from last month.'):ch<0?L('Pengeluaran turun '+(-ch)+'% dibanding bulan lalu. 👍','Spending is down '+(-ch)+'% from last month. 👍'):L('Pengeluaran sama seperti bulan lalu.','Spending matches last month.'))}
    var days=cur===todayStr().slice(0,7)?new Date().getDate():new Date(+cur.slice(0,4),+cur.slice(5,7),0).getDate();
    if(t.out)out.push(L('Rata-rata pengeluaran harian: '+rp(t.out/days)+'.','Average daily spending: '+rp(t.out/days)+'.'));
  }
  out.forEach(function(s){ul.appendChild(el('li',null,s))});
}

/* ---------- modal transaksi ---------- */
var F;
function fillSelects(type){
  var cs=F.cat,cv=cs.value;cs.innerHTML='';(type==='in'?D.cats.in:D.cats.out).forEach(function(c){cs.appendChild(new Option((ICON[c]||'')+' '+nm(c),c))});if(cv)cs.value=cv;if(!cs.value)cs.selectedIndex=0;
  [F.wallet,F.to].forEach(function(s){var v=s.value;s.innerHTML='';D.wallets.forEach(function(w){s.appendChild(new Option(nm(w.name),w.id))});if(v)s.value=v;if(!s.value&&s.options.length)s.selectedIndex=0});
  var tr=type==='transfer';$('#catWrap').hidden=tr;$('#toWrap').hidden=!tr;$('#walRow').hidden=D.wallets.length<2&&!tr;$('#walLbl').textContent=tr?L('Dari dompet','From wallet'):L('Dompet','Wallet');
  if(tr&&F.to.value===F.wallet.value&&F.to.options.length>1)F.to.selectedIndex=F.wallet.selectedIndex===0?1:0;
  exUI(type);
}
function exUI(type){type=type||F.querySelector('input[name=type]:checked').value;var inv=type!=='transfer'&&F.cat.value==='Investasi';$('#exWrap').hidden=!inv;
  if(inv){var s=F.ex,v=s.value;s.innerHTML='';(window.DF_CRYPTO?window.DF_CRYPTO.exchanges():[]).forEach(function(x){s.appendChild(new Option(x.name,x.id))});s.appendChild(new Option(L('＋ Bursa baru…','＋ New exchange…'),'__new'));if(v)s.value=v;if(!s.value)s.selectedIndex=0;
    $('#exLbl').textContent=type==='out'?L('Ke bursa (otomatis jadi deposit)','To exchange (auto deposit)'):L('Dari bursa (otomatis jadi withdraw)','From exchange (auto withdrawal)');
    $('#walLbl').textContent=type==='out'?L('Dari dompet','From wallet'):L('Masuk ke dompet','Into wallet')}
  else if(type!=='transfer')$('#walLbl').textContent=L('Dompet','Wallet');
  $('#exNewWrap').hidden=!inv||F.ex.value!=='__new'}
function openTx(t){
  editId=t?t.id:null;F.reset();$('#txMsg').textContent='';
  $('#txTitle').textContent=t?L('Edit transaksi','Edit transaction'):L('Tambah transaksi','Add transaction');$('#txDel').hidden=!t;
  var type=t?t.type:'out';F.querySelector('input[name=type][value='+type+']').checked=true;fillSelects(type);
  if(t){F.amount.value=new Intl.NumberFormat('id-ID').format(t.amount);F.cat.value=t.cat||F.cat.value;F.wallet.value=t.wallet;if(t.to)F.to.value=t.to;F.date.value=t.date;F.note.value=t.note||'';exUI(type);if(t.ex)F.ex.value=t.ex;exUI(type)}
  else{var td=todayStr();F.date.value=ym(td)===cur?td:cur+'-01'}
  openM('#txModal');setTimeout(function(){F.amount.focus()},40);
}
function submitTx(e){
  e.preventDefault();var type=F.querySelector('input[name=type]:checked').value,amount=parseAmt(F.amount.value),msg=$('#txMsg');
  if(!amount){msg.textContent=L('Isi nominal dulu.','Enter an amount.');F.amount.focus();return}
  if(!F.date.value){msg.textContent=L('Pilih tanggal.','Pick a date.');return}
  if(type==='transfer'&&F.to.value===F.wallet.value){msg.textContent=L('Dompet asal dan tujuan harus berbeda.','Source and destination wallets must differ.');return}
  var cat=type==='transfer'?'Transfer':F.cat.value,exId='';
  if(type!=='transfer'&&cat==='Investasi'){exId=F.ex.value;if(exId==='__new'){var nn=F.exname.value.trim();if(!nn){msg.textContent=L('Isi nama bursa baru.','Enter the new exchange name.');F.exname.focus();return}exId=window.DF_CRYPTO.addEx(nn).id}
    if(!exId){msg.textContent=L('Pilih bursanya dulu.','Pick an exchange.');return}}
  var old=editId?D.tx.filter(function(x){return x.id===editId})[0]:null;
  var rec={id:editId||uid(),type:type,amount:amount,cat:cat,wallet:F.wallet.value,to:type==='transfer'?F.to.value:'',ex:exId,date:F.date.value,note:F.note.value.trim(),ts:old&&old.ts||Date.now()};
  if(editId){D.tx=D.tx.map(function(x){return x.id===editId?rec:x})}else D.tx.push(rec);
  save();closeM($('#txModal'));if(ym(rec.date)!==cur)cur=ym(rec.date);render();toast((editId?L('Transaksi diperbarui ✓','Transaction updated ✓'):L('Transaksi dicatat ✓','Transaction saved ✓'))+(rec.ex?(rec.type==='out'?L(' · masuk deposit ',' · added as deposit to '):L(' · tercatat withdraw ',' · recorded as withdrawal from '))+exNm(rec.ex):''));
}

/* ---------- anggaran & dompet ---------- */
function openBudget(){var box=$('#budFields');box.innerHTML='';D.cats.out.forEach(function(c){var l=el('label');l.appendChild(el('span',null,(ICON[c]||'')+' '+nm(c)));
  var i=document.createElement('input');i.inputMode='numeric';i.name=c;i.placeholder='0';i.value=D.budgets[c]?new Intl.NumberFormat('id-ID').format(D.budgets[c]):'';i.oninput=function(){fmtInput(i)};l.appendChild(i);box.appendChild(l)});openM('#budModal')}
function openWallets(){var inp=$('#initBal'),w=D.wallets[0];inp.value=w.init?new Intl.NumberFormat('id-ID').format(w.init):'';inp._prev=inp.value;openM('#walModal');setTimeout(function(){inp.focus();inp.select()},40)}
function saveInit(){D.wallets[0].init=parseAmt($('#initBal').value);save();closeM($('#walModal'));render();toast(L('Saldo awal disimpan ✓','Opening balance saved ✓'))}

/* ---------- data: export / backup / restore ---------- */
function download(name,content,type){var b=new Blob([content],{type:type});
  if(window.claude&&window.claude.use){window.claude.use('downloads').then(function(d){if(d)return d.save({filename:name,data:b});throw 0}).catch(function(){plain()});return}plain();
  function plain(){var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},3000)}}
function exportCsv(){
  var rows=[[L('Tanggal','Date'),L('Jenis','Type'),L('Kategori','Category'),L('Dompet','Wallet'),L('Ke dompet','To wallet'),L('Nominal','Amount'),L('Catatan','Note')]];
  var TY={in:L('Pemasukan','Income'),out:L('Pengeluaran','Expense'),transfer:'Transfer'};
  D.tx.slice().sort(function(a,b){return a.date<b.date?-1:1}).forEach(function(t){rows.push([t.date,TY[t.type],nm(t.cat)+(t.ex?' ('+exNm(t.ex)+')':''),nm(wal(t.wallet).name),t.to?nm(wal(t.to).name):'',t.type==='out'?-t.amount:t.amount,t.note||''])});
  var csv='sep=;\r\n'+rows.map(function(r){return r.map(function(v){v=String(v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(';')}).join('\r\n');
  download('dompetflow-'+todayStr()+'.csv','﻿'+csv,'text/csv;charset=utf-8');toast(L('CSV diunduh ✓','CSV downloaded ✓'))}
function backup(){download('dompetflow-backup-'+todayStr()+'.json',JSON.stringify(D,null,1),'application/json');toast(L('Backup diunduh ✓','Backup downloaded ✓'))}
function restore(file){var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);if(!j||!Array.isArray(j.tx)||!Array.isArray(j.wallets))throw 0;
  confirmDlg(L('Ganti data dengan backup?','Replace data with this backup?'),L('Data sekarang akan ditimpa oleh '+j.tx.length+' transaksi dari file backup.','Your current data will be replaced by '+j.tx.length+' transactions from the backup.'),L('Ya, restore','Yes, restore')).then(function(ok){if(!ok)return;
    j.v=j.v||1;j.cats=j.cats||defaults().cats;j.budgets=j.budgets||{};D=j;migrate();save();render();toast(L('Data berhasil direstore ✓','Data restored ✓'))})}
  catch(e){toast(L('File backup tidak valid.','Invalid backup file.'))}};r.readAsText(file)}

/* ---------- init ---------- */
function init(u){
  KEY='atf_fin_'+(u.email||'user').toLowerCase();load();F=$('#txForm');
  ['#txList','#donut','#budgets','#wallets','#bars','#insights','#fcat','#txForm select','#budFields','#walFields','#cfModal','#toastF','#txTitle','#walLbl','#exLbl','#sOutD','#sRate'].forEach(function(s){$$(s).forEach(function(x){x.setAttribute('data-no-i18n','')})});
  $('#mPrev').onclick=function(){cur=addMonth(cur,-1);render()};$('#mNext').onclick=function(){cur=addMonth(cur,1);render()};
  $('#mToday').onclick=function(){cur=todayStr().slice(0,7);render()};
  $('#mPick').onchange=function(){if(/^\d{4}-\d{2}$/.test(this.value)){cur=this.value;render()}};
  $('#mMid').onclick=function(){var p=$('#mPick');try{p.showPicker();return}catch(e){}var v=prompt(L('Bulan (YYYY-MM)','Month (YYYY-MM)'),cur);if(v&&/^\d{4}-\d{2}$/.test(v.trim())){cur=v.trim();render()}};
  $('#recoverBtn').onclick=openRecover;$('#rbYes').onclick=function(){var b=$('#restoreBar')._best;if(b)confirmDlg(L('Kembalikan data lama?','Restore your old data?'),bkInfo(b)).then(function(ok){if(ok)doRecover(b)})};
  $('#rbNo').onclick=function(){var b=$('#restoreBar')._best;try{if(b)localStorage.setItem(KEY+'_rbdis',String(b.t)+b.s.tx)}catch(e){}$('#restoreBar').hidden=true};
  $('#addTx').onclick=function(){openTx(null)};
  ['#fq','#ftype','#fcat'].forEach(function(s){$(s).addEventListener('input',function(){renderList(monthTx(cur))})});
  $$('input[name=type]',F).forEach(function(r){r.onchange=function(){fillSelects(r.value)}});
  F.amount.addEventListener('input',function(){fmtInput(F.amount)});F.cat.addEventListener('change',function(){exUI()});F.ex.addEventListener('change',function(){exUI();if(F.ex.value==='__new')F.exname.focus()});F.wallet.onchange=function(){fillSelects(F.querySelector('input[name=type]:checked').value)};
  F.addEventListener('submit',submitTx);
  $('#txDel').onclick=function(){var id=editId;closeM($('#txModal'));confirmDlg(L('Hapus transaksi ini?','Delete this transaction?'),L('Tindakan ini tidak bisa dibatalkan.','This can\'t be undone.')).then(function(ok){
    if(ok){D.tx=D.tx.filter(function(x){return x.id!==id});save();render();toast(L('Transaksi dihapus','Transaction deleted'))}})};
  $('#editBudget').onclick=openBudget;$('#editWallets').onclick=openWallets;
  $('#budForm').onsubmit=function(e){e.preventDefault();$$('#budFields input').forEach(function(i){var v=parseAmt(i.value);if(v)D.budgets[i.name]=v;else delete D.budgets[i.name]});save();closeM($('#budModal'));render();toast(L('Anggaran disimpan ✓','Budgets saved ✓'))};
  $('#initBal').addEventListener('input',function(){fmtInput($('#initBal'))});$('#initBal').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();saveInit()}});$('#initSave').onclick=saveInit;
  $('#expCsv').onclick=exportCsv;$('#backup').onclick=backup;$('#restoreBtn').onclick=function(){$('#restoreFile').click()};
  $('#restoreFile').onchange=function(e){if(e.target.files[0])restore(e.target.files[0]);e.target.value=''};
  // tutup modal
  $$('.modal').forEach(function(m){m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-close]')){closeM(m);if(m._cancel){m._cancel();m._cancel=null}}})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')$$('.modal').forEach(function(m){if(!m.hidden){closeM(m);if(m._cancel){m._cancel();m._cancel=null}}});
    if(e.key==='n'&&!$$('.modal').some(function(m){return !m.hidden})&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();if(window.DF_CRYPTO&&window.DF_CRYPTO.view()==='crypto')window.DF_CRYPTO.add();else openTx(null)}});
  document.addEventListener('atf:lang',function(){render();if(!$('#txModal').hidden)fillSelects(F.querySelector('input[name=type]:checked').value)});
  if(window.DF_CRYPTO)window.DF_CRYPTO.init({key:KEY,data:function(){return D},save:save,toast:toast,L:L,en:en,el:el,uid:uid,todayStr:todayStr,openM:openM,closeM:closeM,confirmDlg:confirmDlg,download:download,refresh:function(){render()},openTx:function(id){var t=D.tx.filter(function(x){return x.id===id})[0];if(t)openTx(t)},walName:function(id){return nm(wal(id).name)},wallets:function(){return D.wallets},walBal:function(id){return walletBal(wal(id))}});
  render();checkLost();
}
if(!window.ATF_AUTH)return;
var ROOT=document.body.getAttribute('data-root')||'';
$$('[data-year]').forEach(function(y){y.textContent=new Date().getFullYear()});
window.ATF_AUTH.require(ROOT,document.body.getAttribute('data-next')||'').then(function(u){if(!u)return;document.documentElement.classList.remove('auth-pending');
  var ub=$('#userBox');if(ub){$('#userAv').textContent=(u.name||'?').charAt(0).toUpperCase();$('#userName').textContent=u.name||u.email;ub.hidden=false;
    $('#logoutBtn').onclick=function(){window.ATF_AUTH.signOut().then(function(){location.href=ROOT+'masuk/index.html'})}}
  init(u)});
})();
