'use strict';
const app=document.getElementById('root'),status=document.getElementById('state');
const key='historia-druga-pieczec-v1';
const fresh=()=>({solved:[],draft:{},repeat:[],fixed:[],retryMistakes:[],last:0});
const indexes=n=>Array.from({length:n},(_,i)=>i);
const valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
const unique=(xs,n)=>[...new Set(Array.isArray(xs)?xs.filter(v=>valid(v,n)):[])];
let db=fresh();
try{
 const before=JSON.parse(localStorage.getItem(key));
 if(before&&Array.isArray(before.solved)){
   for(const name of ['solved','fixed','repeat','retryMistakes'])db[name]=unique(before[name],name==='solved'?16:name==='repeat'?16:7);
   if(valid(before.last,8))db.last=before.last;
   if(before.draft&&typeof before.draft==='object'&&!Array.isArray(before.draft))db.draft=before.draft;
 }
}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(db));}
 catch{status.textContent='Pamięć przeglądarki jest wyłączona. Możesz grać do zamknięcia strony.'}
}
const menu=['mapa','notes','review','finisz'];
const positions=[[13,72],[27,44],[38,20],[53,44],[67,65],[83,41],[91,74],[44,85]];
const short=n=>String(n+1).padStart(2,'0');
const won=i=>db.solved.includes(i*2)&&db.solved.includes(i*2+1);
const count=()=>indexes(7).filter(won).length;
const unlocked=()=>count()===7;
const missed=()=>[...new Set(db.repeat.map(x=>Math.floor(x/2)).filter(i=>i<7))].filter(i=>!db.fixed.includes(i));
const independent=()=>db.solved.filter(x=>!db.repeat.includes(x)).length;
const firstOpen=()=>!won(db.last)&&(db.last!==7||unlocked())?db.last:indexes(8).find(i=>!won(i))??7;
const seal=(letter,done=false)=>`<span aria-hidden="true" class="seal${done?' full':''}">${done?letter:'·'}</span>`;
const button=(caption,op,cls='',attrs='')=>`<button type="button" class="${cls}" data-op="${op}" ${attrs}>${caption}</button>`;
const marker=t=>`<div class="marker">${t}</div>`;
const nav=(right='notes')=>`<div class="subnav">${button('← Mapa śledztwa','mapa','link')}${right==='notes'?button('Notatnik · '+count()+'/7','notes','ghost'):right}</div>`;
// Decorative engravings. The game labels remain plain text for assistive tech.
const engravings=[
 '<path d="M5 10 16 4l11 6v3H5zM7 25h18M5 28h22M9 15v8m5-8v8m4-8v8m5-8v8"/>',
 '<rect x="6" y="6" width="17" height="21" rx="1"/><path d="M23 11h4v13q0 3-4 3M10 10h9v5h-9zm0 9h9m-9 4h9"/>',
 '<circle cx="16" cy="17" r="10"/><path d="M16 11v6l4 2M12 5h8m-4 0v2m-8 18-2 3m18-3 2 3"/>',
 '<path d="M7 4h15l4 4v20H7zm15 0v5h4M11 12h10m-10 4h6"/><path d="M23 22a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-5.8 2.9L16 29l3-1 2 1-.2-4"/>',
 '<path d="m4 8 7-3 10 3 7-3v20l-7 3-10-3-7 3zm7-3v20M21 8v20m-14-7 3-4 6 2 8-7" stroke-linejoin="round"/>',
 '<path d="M6 4h20v24H6zm4 5h12m-12 5h12m-12 5h12m-12 5h6M10 1v6m12-6v6"/>',
 '<path d="M4 20l5-3 7 3 7-3 5 3V7l-4-1-8 3-8-3-4 1zm12 0V9M4 24l12 4 12-4m-23-9 5-2 3 1m6 0 3-1 5 2"/>',
 '<rect x="5" y="13" width="22" height="15" rx="2"/><path d="M10 13V9a6 6 0 1 1 12 0v4m-6 7v4"/><circle cx="16" cy="19" r="2"/>'
];
const engraving=i=>'<svg class="engraving" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+engravings[i]+'</svg>';
const blank=()=>'<span aria-hidden="true">·</span>';
function show(markup){
 app.innerHTML=markup;
 app.querySelector('h1')?.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function jump(hash){
 if(location.hash==='#'+hash)router();
 else location.hash=hash;
}
function stir(n){
 const ids=indexes(n);
 for(let i=n-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [ids[i],ids[j]]=[ids[j],ids[i]];
 }
 if(ids.every((v,i)=>v===i))ids.push(ids.shift());
 return ids;
}
let stage=0,num=0,c,q,d,part,panel='mapa',reviewIndex=0;
function map(){
 panel='mapa';
 const nx=firstOpen(),all=won(7);
 const path=positions.map(([x,y],i)=>`<${i===0?'M':'L'}${x*9.6} ${y*6.3}`).join(' ').replaceAll('<','');
 const pins=positions.map(([x,y],i)=>button(i===7?'✦':won(i)?'✓':i+1,'case:'+i,'pin '+(i===7?'final ':'')+(won(i)?'done':nx===i?'current':''),
 `style="--x:${x}%;--y:${y}%" aria-label="${i===7?'Finał':'Teczka '+(i+1)}: ${cases[i].title}${won(i)?', ukończono':''}" ${i===7&&!unlocked()?'disabled':''}`)).join('');
 const intro=all?'Obie pieczęcie wróciły na miejsce. Otwórz wystawę lub wróć do trudnych tropów.':'Dwa dokumenty obiecują chłopom ziemię, ale mają różne daty. Czy w muzeum pomylono podpisy? Zbierz siedem pieczęci i otwórz gablotę.';
 const choice=all?'Zobacz wystawę':nx===7?'Otwórz gablotę':db.solved.length||Object.keys(db.draft).length?'Kontynuuj śledztwo':'Otwórz teczkę 01';
 const rack=indexes(7).map(i=>seal(cases[i].token,won(i))).join('');
 const links=cases.map((item,i)=>button(`<span class="relic relic-${i}" aria-hidden="true">${engraving(i)}<b>${i===7?'✦':short(i)}</b></span><span>${item.title}<small>${i===7?unlocked()?'Finał · sala wystawy':'Finał · zbierz 7 pieczęci':item.station+' · '+(won(i)?'zbadano':db.solved.includes(i*2)?'1 z 2':'2 tropy')}</small></span><i>${won(i)?'✓':i===7&&!unlocked()?'·':'→'}</i>`,'case:'+i,'case '+(won(i)?'ok':i===nx?'ct':''),i===7&&!unlocked()?'disabled':'')).join('');
 show(`<section class="welcome"><div class="archive-intro">${marker('Powstanie styczniowe · Historia 7')}<h1 tabindex="-1">Druga pieczęć</h1><p>${intro}</p><div class="hero-action">${button(choice+' →',all?'finisz':'case:'+nx,'primary')}</div><div class="collection"><div class="rack">${rack}</div><div class="counter small">${count()} / 7 pieczęci</div></div></div><div class="archive-art" aria-hidden="true"></div></section>
  <div class="layout"><div><section class="scene"><div class="city"><div class="atlas-caption" aria-hidden="true"><span>PLAN ŚLEDZTWA</span><strong>Warszawa</strong></div><div class="atlas-compass" aria-hidden="true">✧</div><svg class="route" viewBox="0 0 960 630" aria-hidden="true"><path d="${path}"/></svg>${pins}</div>
  <div class="pad"><div>${marker(all?'Sprawa zamknięta':'Warszawa · szlak gry')}<h3>${all?'Dwa dokumenty':nx===7?'Finał':short(nx)+' · '+cases[nx].title}</h3></div><span class="atlas-code" aria-hidden="true">ARKUSZ 01</span></div></section>
  <div class="row mar">${button('Notatnik · '+count()+'/7','notes','ghost')}${won(7)&&missed().length?button('Wróć do błędów · '+missed().length,'review','ghost'):''}</div></div>
  <div class="file">${marker('Spis akt · możesz wybrać kolejność')}${links}</div></div>`);
}
function draft(t){
 const b=cases[Math.floor(t/2)].tasks[t%2],n=b.pieces?.length||3,old=db.draft[t]||{};
 const order=unique(old.order,n);
 const orderOK=order.length===n;
 const initial=b.type==='sort'?Array(n).fill(-1):b.type==='dial'?[0,0,0]:[];
 let a=initial;
 if(orderOK&&Array.isArray(old.a)){
  if(b.type==='sort'){a=initial.map((_,i)=>valid(old.a[i],b.bins.length)?old.a[i]:-1);}
  else if(b.type==='dial'){a=initial.map((v,i)=>valid(old.a[i],b.wheels[i].length)?old.a[i]:0);}
  else{a=unique(old.a,n);}
 }
 return {order:orderOK?order:stir(n),a,focus:valid(old.focus,n)?old.focus:0,help:false,solved:!!old.solved&&db.solved.includes(t),bad:[]};
}
function loadTask(t,again=false){
 if(!valid(t,16)||t>13&&!unlocked()||t%2&&!db.solved.includes(t-1))return map();
 panel='game';num=t;stage=Math.floor(t/2);part=t%2;
 db.last=stage;c=cases[stage];q=c.tasks[part];
 if(again)delete db.draft[t];
 d=db.draft[t]=draft(t);
 save();
 const stamp=stage===7?'Finał':'Akta '+short(stage);
 show(`${nav(stage===7&&!db.repeat.includes(num)?'<span class="marker">Finał · bez notatek</span>':'notes')}
  <div class="casebar"><div>${marker(stamp+' · '+c.station+' · trop '+(part+1)+'/2')}<h1 tabindex="-1">${q.title}</h1><p>${q.job}</p></div>${seal(c.token||'✦',won(stage))}</div>
  <div class="article task-${q.type}"><aside class="paper evidence evidence-${stage}"><div class="evidence-top"><div class="marker">${stage===7?'Etykieta do uzupełnienia':'Ślad '+short(stage)+' / '+(part?'B':'A')}</div><span class="relic relic-${stage}">${engraving(stage)}</span></div><blockquote>${q.sheet}</blockquote><div class="postmark">AKTA · 1863<span>${c.station}</span></div></aside><section class="panel pad"><div id="play"></div><div id="response" aria-live="polite"></div><div id="buttons"></div></section></div>`);
 redraw();
 if(d.solved)success(false);
}
function place(key){return document.getElementById(key)}
function redraw(){
 const focus=document.activeElement?.dataset.op;
 const locked=d.solved?'disabled':'';
 const chosen=i=>d.a.includes(i);
 let inside='';
 if(q.type==='sort'){
  const pos=d.order[d.focus];
  const set=d.order.filter(i=>d.a[i]!==-1);
  const completed=set.length===d.order.length;
  const nums=d.order.map((v,i)=>button(i+1,'focus:'+i,(d.a[v]!==-1?'filled ':'')+(d.bad.includes(v)?'tried':''),`aria-label="Karta ${i+1}${d.a[v]>=0?': '+q.bins[d.a[v]]:''}" aria-current="${d.focus===i}"`)).join('');
  const bins=q.bins.map((b,i)=>button(b,'stamp:'+i,'',`aria-pressed="${d.a[pos]===i}" ${locked}`)).join('');
  const listings=completed?`<div class="sortlog">${d.order.map((v,i)=>button(`<span>${q.pieces[v]}</span><span class="tag">${q.bins[d.a[v]]}</span>`,'focus:'+i,d.bad.includes(v)?'tried':'',locked)).join('')}</div>`:'';
  inside=`<div class="nums">${nums}</div><div class="clipping"><p>${q.pieces[pos]}</p></div><div class="bins">${bins}</div><div class="small mar">${completed?'Karty opisane. Możesz dotknąć wpisu i poprawić stempel.':'Opisano '+set.length+' z '+d.order.length+'. Zmiana karty: dotknij numeru.'}</div>${listings}`;
 }else if(q.type==='dial'){
  inside=`<div class="wheels">${q.wheels.map((wheel,i)=>{
    const label=['Dzień','Miesiąc','Rok'][i];
    return `<div class="wheel"><small>${label}</small>${button('▲','wheel:'+i+':-1','',`aria-label="${label}: poprzednia wartość" ${locked}`)}<div class="val" aria-live="polite">${wheel[d.a[i]]}</div>${button('▼','wheel:'+i+':1','',`aria-label="${label}: następna wartość" ${locked}`)}</div>`;
  }).join('')}</div>`;
 }else if(q.type==='map'){
  const points=[[16,32],[44,52],[70,16],[81,49],[41,84]];
  inside=`<figure><div class="geography"><svg viewBox="0 0 408 300" aria-hidden="true"><rect width="408" height="300" fill="#b9d1c5"/><path d="M0 0H120L142 44 185 50 177 88 134 99 108 147 115 189 65 235 0 225Z" fill="#b3cde5" stroke="#688196" stroke-width="2"/><path d="M65 235L115 189 164 219 222 218 263 196 326 207 365 250 408 254V300H0V225Z" fill="#eed29d" stroke="#957858" stroke-width="2"/><path d="M115 189L108 147 134 99 177 88 185 50 215 36 238 48 231 93 244 124 257 145 263 196 222 218 164 219Z" fill="#fff1ce" stroke="#a05542" stroke-width="3"/><g fill="none" stroke="#e9f2f6" stroke-dasharray="4 5"><path d="M25 14V290M97 14V290M169 14V290M241 14V290M313 14V290M385 14V290M12 48H398M12 121H398M12 194H398M12 267H398"/></g><path d="M405 105L309 89 281 105 232 95" stroke="#587565" stroke-width="2" stroke-dasharray="4 4" fill="none"/><path d="M26 40L30 12 34 40 30 34Z" fill="#33485c"/></svg>${points.map(([x,y],i)=>button(q.pieces[i],'take:'+i,'',`aria-pressed="${chosen(i)}" style="--x:${x}%;--y:${y}%" ${locked}`)).join('')}</div>
  <figcaption class="mar">Schemat orientacyjny · wybrane obszary · zaznaczono ${d.a.length} z 3.</figcaption></figure>`;
 }else if(q.type==='code'){
  inside=`<div class="tray">${indexes(7).map((_,i)=>`${button(d.a[i]!==undefined?q.pieces[d.a[i]]:blank(),'remove:'+i,'in',d.a[i]===undefined?'disabled':locked||'aria-label="Usuń '+q.pieces[d.a[i]]+'"')}`).join('')}</div><div class="tray">${d.order.map(i=>button(q.pieces[i],'take:'+i,'',(chosen(i)?'disabled':locked))).join('')}</div><p class="small mar">Dotknij litery u góry, aby ją odłożyć.</p>`;
 }else{
  const time=q.type==='order';
  inside=`<div class="pieces">${d.order.map(i=>button(`<span class="no">${!chosen(i)?'·':time?d.a.indexOf(i)+1:'×'}</span><span>${q.pieces[i]}</span>`,'take:'+i,'pick '+(time?'':'struck'),`aria-pressed="${chosen(i)}" ${locked}`)).join('')}</div>
    <p class="small mar">${time?'Kolejność':'Skreślono'}: ${d.a.length} z ${time?q.n||q.pieces.length:q.key.length}. ${time?'Liczby pokazują położenie pasków na osi czasu.':'Dotknij ponownie, by cofnąć.'}</p>`;
 }
 place('play').innerHTML=inside;
 place('buttons').innerHTML=d.solved?'':`${d.help?`<div class="hint">${q.hint}</div>`:''}<div class="foot top">${button('Wyczyść','clear','link')}<div class="row">${button(d.help?'Ukryj trop':'Wskazówka','help','ghost')}${button(q.type==='dial'?'Odbij datę':'Sprawdź','check','primary')}</div></div>`;
 const old=[...app.querySelectorAll('button')].find(x=>x.dataset.op===focus);
 if(old&&!old.disabled)old.focus({preventScroll:true});
}
function reply(text,ok=false){
 const r=place('response');r.innerHTML=`<div tabindex="-1" class="reply ${ok?'good':''}">${text}</div>`;
 r.firstElementChild.focus({preventScroll:true});
 r.firstElementChild.scrollIntoView({block:'nearest'});
}
function strike(){
 if(!db.solved.includes(num)&&!db.repeat.includes(num))db.repeat.push(num);
}
function check(){
 let right=false,err='',incomplete=false;
 d.bad=[];
 if(q.type==='sort'){
   incomplete=d.a.includes(-1);
   d.bad=incomplete?[]:indexes(d.a.length).filter(i=>d.a[i]!==q.key[i]);
   right=!incomplete&&!d.bad.length;
   if(d.bad.length){
    d.focus=d.order.indexOf(d.bad[0]);
    err='Nie pasują stemple na kartach: '+d.bad.map(i=>d.order.indexOf(i)+1).sort().join(', ')+'. Zmień je u góry. ';
   }
 }else if(q.type==='dial'){
   right=d.a.every((v,i)=>q.key[i]===v);
   err='Nie zgadza się: '+['dzień','miesiąc','rok'].filter((_,i)=>d.a[i]!==q.key[i]).join(', ')+'. ';
 }else if(q.type==='order'){
   incomplete=d.a.length!==(q.n||q.pieces.length);
   right=!incomplete&&d.a.every((v,i)=>v===i);
   if(!incomplete&&!right)err='Sprawdź pasek nr '+(d.a.findIndex((v,i)=>i!==v)+1)+' w swojej kolejności. ';
 }else if(q.type==='code'){
   incomplete=d.a.length!==7;
   right=!incomplete&&d.a.map(i=>q.pieces[i]).join('')==='CHŁOPOM';
 }else{
   incomplete=d.a.length!==q.key.length;
   right=!incomplete&&d.a.every(i=>q.key.includes(i));
   if(!incomplete&&!right)err=`Pasujące zaznaczenia: ${d.a.filter(i=>q.key.includes(i)).length} z ${q.key.length}. `;
 }
 if(incomplete){
  reply(q.type==='sort'?'Pozostały karty bez stempla. Dotknij jasnego numeru.':'Dokończ układ zgodnie z poleceniem. Możesz jeszcze zmienić wybór.');
  return;
 }
 if(!right){
  strike();save();redraw();
  reply(`<strong>Sprawdź jeszcze raz</strong>${err}${q.hint}`);
  return;
 }
 success(true);
}
function success(update){
 d.solved=true;
 if(update&&!db.solved.includes(num))db.solved.push(num);
 save();
 redraw();
 const caption=part?(stage===7?'Otwórz wystawę':unlocked()?'Do finału':'Następna teczka'):'Drugi trop';
 reply(`<strong>${!part?'Trop potwierdzony':stage===7?'Opisy są gotowe!':'Pieczęć „'+c.token+'” zdobyta'}</strong>${q.why}<div class="row">${button(caption+' →','next','primary')}${button('Mapa','mapa','link')}</div>`,true);
}
function manipulate(op,a,b){
 if(op==='next'&&d.solved){
  if(!part)return jump('trop-'+(num+2));
  if(stage===7)return jump('finisz');
  return jump('akta-'+(firstOpen()+1));
 }
 if(op==='focus'&&valid(a,d.order.length)){
  d.focus=a;
  redraw();place('play').scrollIntoView({block:'nearest'});return;
 }
 if(d.solved)return;
 place('response').innerHTML='';
 if(op==='clear'){
  d.a=q.type==='sort'?Array(d.order.length).fill(-1):q.type==='dial'?[0,0,0]:[];d.focus=0;d.bad=[];
 }else if(op==='help'){
  d.help=!d.help;if(d.help)strike();
 }else if(op==='check'){check();return;}
 else if(op==='stamp'){
  const id=d.order[d.focus];
  d.a[id]=a;d.bad=d.bad.filter(i=>i!==id);
  const first=d.order.findIndex(i=>d.a[i]<0);
  d.focus=first!==-1?first:d.bad.length?d.order.indexOf(d.bad[0]):d.focus;
 }else if(op==='wheel'){
  const n=q.wheels[a].length;
  d.a[a]=(d.a[a]+b+n)%n;
 }else if(op==='remove'){
  d.a.splice(a,1);
 }else if(op==='take'){
  const at=d.a.indexOf(a);
  const limit=q.type==='order'?q.n||q.pieces.length:q.type==='code'?7:q.key.length;
  if(at!==-1)d.a.splice(at,1);
  else if(d.a.length<limit)d.a.push(a);
  else{reply('Nie ma już miejsca. Dotknij jednego z zaznaczeń, aby je cofnąć.');return;}
 }
 save();redraw();
 if(op==='stamp'&&d.a.includes(-1))place('play').querySelector('.clipping').setAttribute('role','status');
}
function notes(){
 panel='notes';
 const entries=indexes(7).map(i=>`<div class="panel pad review-row">${seal(cases[i].token,won(i))}<div><h2>${short(i)} · ${cases[i].title}</h2><p>${won(i)?cases[i].note:'Zbadaj oba tropy, by odsłonić tę notatkę.'}</p>${button(won(i)?'Rozegraj ponownie →':'Otwórz teczkę →',won(i)?'replay:'+i:'case:'+i,'link')}</div></div>`).join('');
 show(`<section class="recap">${nav(won(7)?button('Wystawa','finisz','ghost'):'')}<h1 tabindex="-1">Notatnik śledztwa</h1><p>${count()} / 7 pieczęci. Powtórka nie usuwa wyniku ani zebranych pieczęci.</p>${entries}${unlocked()?button('Odtwórz finał →','replay:7','primary'):''}</section>`);
}
function exhibit(){
 if(!won(7))return map();
 panel='finisz';
 const x=missed().length;
 show(`<section class="recap">${nav()}<div class="poster mar"><h1 tabindex="-1">Dwa dokumenty. Jedna sprawa.</h1></div>
  <p class="mar">${cases[7].note}</p><div class="result mar">
    <article class="paper"><div class="marker">A · 22 stycznia 1863</div><h2>Manifest i dekrety</h2><blockquote>Władze powstańcze ogłosiły uwłaszczenie. Ogłoszenie decyzji nie dowodzi, że udało się ją wprowadzić w każdej wsi.</blockquote></article>
    <article class="paper"><div class="marker">B · 2 marca 1864</div><h2>Ukaz cara</h2><blockquote>Aleksander II przyznał chłopom w Królestwie prawo własności do ziemi. Osłabiło to znaczenie wcześniejszej obietnicy powstańców.</blockquote></article>
  </div>
  <section class="panel pad"><h2>Wystawa otwarta</h2>
  <p>${independent()} / 16 etapów bez podpowiedzi i poprawek przy pierwszym przejściu.</p>
  ${x?`<p class="small mar">Zamiast powtarzać te same odpowiedzi, sprawdź się na nowych przykładach. Do powtórki: ${x}.</p>${button('Otwórz erratę →','review','primary')}`:db.fixed.length?'<p class="mar">Nowe przykłady sprawdzone. Errata jest zamknięta.</p>':''}
  ${db.repeat.some(i=>i>13)?`<p class="small mar">Finał wymagał wskazówki lub poprawki. Spróbuj teraz odtworzyć obie etykiety z pamięci.</p>`:''}
  <div class="row mar">${button('Powtórz finał','replay:7','ghost')}${button('Moje akta','notes','ghost')}<a href="../powstanie-styczniowe.html">Do lekcji i sprawdzianu</a></div>
  </section></section>`);
}
function review(){
 if(!won(7)||!missed().length)return exhibit();
 panel='review';reviewIndex=missed()[0];
 const item=cases[reviewIndex],row=item.revisit;
 show(`<section class="recap">${nav('')}<h1 tabindex="-1">Errata muzealna</h1>
   <div class="panel pad">${marker(item.title+' · pozostało '+missed().length)}
   <h2>${row[0]}</h2><div class="pieces mar">${stir(row[1].length).map(i=>button(row[1][i],'rev:'+i,'pick')).join('')}</div><div id="response" aria-live="polite"></div></div></section>`);
}
function router(){
 const hash=decodeURIComponentSafe(location.hash.slice(1));
 if(hash==='notes')return notes();
 if(hash==='finisz')return exhibit();
 if(hash==='review')return review();
 const match=/^(akta|trop)-(\d{1,2})$/.exec(hash);
 if(match){const n=Number(match[2])-1;
  if(match[1]==='trop')return loadTask(n);
  if(valid(n,8)&&(n<7||unlocked())){
    if(won(n)){
     if(n===7)return exhibit();
     panel='saved';
     return show(`<section class="recap">${nav()}<h1 tabindex="-1">${cases[n].title}</h1><div class="panel pad review-row">${seal(cases[n].token,true)}<div><p>${cases[n].note}</p><div class="row">${button('Powtórz tę teczkę','replay:'+n,'primary')}${button('Mapa','mapa','link')}</div></div></div></section>`);
    }
    return loadTask(2*n+(db.solved.includes(n*2)?1:0));
  }
 }
 map();
}
function decodeURIComponentSafe(h){try{return decodeURIComponent(h)}catch{return ''}}
app.addEventListener('click',ev=>{
 const el=ev.target.closest('button[data-op]');
 if(!el||el.disabled)return;
 const [op,v,w]=el.dataset.op.split(':'),a=Number(v),b=Number(w);
 if(menu.includes(op))return jump(op);
 if(op==='case')return jump('akta-'+(a+1));
 if(op==='replay'){
  if(a===7&&!unlocked())return;
  delete db.draft[a*2];delete db.draft[a*2+1];save();
  return jump('trop-'+(a*2+1));
 }
 if(op==='rev'&&panel==='review'){
  const r=cases[reviewIndex].revisit;
  if(a!==r[2]){
   if(!db.retryMistakes.includes(reviewIndex))db.retryMistakes.push(reviewIndex);
   save();reply('Sprawdź ponownie. '+r[3]);return;
  }
  if(!db.fixed.includes(reviewIndex))db.fixed.push(reviewIndex);
  save();
  app.querySelectorAll('[data-op^="rev:"]').forEach(x=>{x.disabled=true});
  reply(`<strong>Dobra poprawka</strong>${r[3]}<div>${button(missed().length?'Następny trop →':'Zakończ →',missed().length?'review':'finisz','primary')}</div>`,true);return;
 }
 if(panel==='game')manipulate(op,a,b);
});
window.addEventListener('hashchange',router);
router();
