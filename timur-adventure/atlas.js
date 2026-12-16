'use strict';
(() => {
const border = [[14.14,53.92],[14.34,53.78],[14.28,53.35],[14.13,52.85],[14.63,52.59],[14.60,52.29],[14.73,52.08],[14.71,51.58],[15.00,51.25],[14.82,50.87],[15.28,50.99],[15.78,50.74],[16.23,50.66],[16.19,50.45],[16.60,50.14],[17.01,50.22],[17.66,50.31],[18.03,50.00],[18.55,49.93],[18.83,49.51],[19.31,49.41],[19.48,49.60],[19.79,49.42],[20.09,49.18],[20.77,49.42],[21.10,49.43],[21.65,49.41],[22.13,49.14],[22.87,49.00],[22.62,49.47],[23.05,49.74],[23.67,50.27],[24.14,50.86],[23.67,51.42],[23.60,51.78],[23.18,52.29],[23.78,52.68],[23.89,53.00],[23.58,53.62],[23.49,53.96],[23.51,54.25],[22.78,54.35],[22.77,54.40],[21.56,54.32],[20.10,54.41],[19.64,54.45],[19.13,54.33],[18.65,54.35],[18.53,54.57],[18.82,54.60],[18.41,54.82],[17.48,54.76],[16.58,54.56],[15.84,54.18],[14.91,54.04]];
const route=[[12,83],[33,76],[53,87],[81,79],[89,54],[66,54],[42,49],[17,58],[10,30],[31,20],[54,25],[73,13],[90,28]];
const key='timur-meridian-v1', letters='KURSNAPÓŁNOC';
const main=document.getElementById('stage');
const pad=n=>String(n).padStart(2,'0');
const button=(txt,act,cls='',attr='')=>`<button type="button" class="${cls}" data-op="${act}" ${attr}>${txt}</button>`;
const list=(n)=>Array.from({length:n},(_,i)=>i);
const permutation=(n)=>{
  const items=list(n);
  for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
  if(n>1&&items.every((v,i)=>v===i))items.push(items.shift());
  return items;
};
const dim=(n)=>Number.isInteger(n)&&n>=0&&n<=12;
function warn(){
  document.getElementById('storageWarn').hidden=false;
  document.getElementById('saveNote').textContent='Zapis niedostępny';
}
function read(k){
  try{return JSON.parse(localStorage.getItem(k))||{}}catch{warn();return {}}
}
const old=read(key);
const state={last:dim(old.last)?old.last:0,won:Array.isArray(old.won)?[...new Set(old.won.filter(dim))]:[],bonus:Array.isArray(old.bonus)?[...new Set(old.bonus.filter(dim))]:[],games:old.games&&typeof old.games==='object'&&!Array.isArray(old.games)?old.games:{}};
const passed=i=>state.won.includes(i);
const total=()=>state.won.filter(i=>i<12).length;
function store(){
  try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}
  document.getElementById('count').textContent=total()+'/12 stacji';
}
function school(i){
  const job=jobs[i], latest=read('portal-timura-v1')[job.key];
  let msg='Bez wyniku', star=false;
  if (i===6) {
    const score=read('timur-history-prep-v1').exam;
    if (Number.isInteger(score?.correct)&&Number.isInteger(score.total)&&score.total>0&&score.correct>=0&&score.correct<=score.total){
      star=score.correct/score.total>=.7;msg=score.correct+'/'+score.total+' pkt';
    }
  } else if (i===10) {
    const log=read('radar-polski-expedition-v1');
    const num=Array.isArray(log)?new Set(log.filter(x=>Number.isInteger(x)&&x>=0&&x<7)).size:0;
    msg=num+'/7 misji';star=num===7;
  } else if (i===9){
    if (Number.isInteger(latest?.solved)&&latest.solved>0){
      msg=latest.solved+' dowodów';star=true;
    }
  } else if (Number.isInteger(latest?.score)&&Number.isInteger(latest?.total)&&latest.total>0&&latest.score>=0&&latest.score<=latest.total){
    msg=latest.score+'/'+latest.total+' pkt';star=latest.score/latest.total>=.7;
  }
  if(star&&!state.bonus.includes(i)){state.bonus.push(i);store()}
  return {msg,star:state.bonus.includes(i)};
}
function code(){
  return `<span class="code" aria-label="Hasło z odzyskanych liter">${[...letters].map((c,i)=>`${[4,6].includes(i)?'<i></i>':''}<b class="${passed(i)?'yes':''}">${passed(i)?c:'·'}</b>`).join('')}</span>`;
}
const labLink=(i)=>jobs[i].file?'../'+jobs[i].file:'../?training='+jobs[i].key;
function missionLab(i){
  if(i>=12)return '';
  const status=school(i);
  const mark=i===10?'ukończ 7 misji':i===9?'ukończ śledztwo w archiwum':i===6?'zdobądź 70% w sprawdzianie':'zdobądź co najmniej 70% w teście lub rundzie';
  return `<div class="lab"><div><div class="label">Trening dodatkowy</div><b>${jobs[i].lab}</b><p>${status.msg} · ${status.star?'★ Odznaka zdobyta':'Aby zdobyć ★, '+mark}.</p></div><a class="sub" href="#trening-${i+1}">Otwórz trening →</a></div>`;
}
function heading(){
  main.querySelector('h1,h2')?.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function atlas(i=state.last){
  if (i===12 && total()<12)i=jobs.findIndex((_,j)=>!passed(j));
  state.last=i;list(12).forEach(school);store();
  const job=jobs[i], won=passed(i), started=state.games[i]?.step>=0;
  const lines=route.slice(1).map(([x,y],j)=>{
    const [a,b]=route[j];
    return `<path class="${passed(j)?'lit':''}" d="M${a*12},${b*7.2}L${x*12},${y*7.2}"/>`;
  }).join('');
  const nodes=route.map(([x,y],j)=>button(j===12?'✦':passed(j)?'✓':pad(j+1),'pin:'+j,'beacon '+(passed(j)?'done ':'')+(j===12?'tower ':''),
    `style="left:${x}%;top:${y}%" aria-pressed="${i===j}" aria-label="${j===12?'Finał':pad(j+1)+' · '+jobs[j].subject} · ${jobs[j].title}${passed(j)?' · ukończono':''}" ${j===12&&total()<12?'disabled title="Uruchom wszystkie 12 stacji"':''}`)).join('');
  const mapLabel=passed(12)?'Latarnia znów świeci. Możesz powtórzyć dowolną misję.':total()===12?'Masz całe hasło. Uruchom latarnię.':'Po burzy zgasła latarnia. Połącz 12 stacji, odczytaj hasło i wyprowadź statek z mgły.';
  main.innerHTML=`<div class="welcome"><div><div class="label">Ekspedycja 01 / Wybrzeże</div><h1 tabindex="-1">${passed(12)?'Światło na horyzoncie':'Sygnał we mgle'}</h1></div><p>${mapLabel}</p></div>
  <div class="dock"><div class="sea"><div class="art"><svg viewBox="0 0 1200 720" aria-hidden="true">${lines}</svg>${nodes}</div>
  <div class="cipher"><div class="label">Hasło</div>${code()}<span class="label orange">★ ${state.bonus.length}/12</span></div></div>
  <section class="brief"><div class="label">${i===12?'Finał':pad(i+1)+' / '+job.subject} ${won?' · ✓':''}</div>
  <h2>${job.title}</h2><p>${job.lead}</p>
  <div class="brief-actions"><a class="cta" href="#misja-${i+1}">${won&&!started?'Zobacz wynik':started?'Kontynuuj':'Rozpocznij'} →</a>
  ${won&&i!==12&&(!passed(12)||total()<12)?button('Do kolejnej stacji','other','sub'):''}</div>
  ${i<12?`<a class="source" href="#trening-${i+1}">Trening: ${job.lab} →</a>`:code()}</section>
  </div>
  <div class="loghead"><h2>Stacje</h2><p>Graj w dowolnej kolejności. Finał otworzy się po 12 stacjach.</p></div>
  <div class="log">${jobs.slice(0,12).map((m,j)=>`<a href="#misja-${j+1}" class="station ${passed(j)?'done':''}"><span>${passed(j)?'✓':pad(j+1)}</span><div><small>${m.subject}${state.bonus.includes(j)?' · ★':''}</small><b>${m.title}</b><small>${m.lab}</small></div><em>→</em></a>`).join('')}</div>
  <div class="summary"><p>Po dwóch etapach stacji zdobywasz literę. Gwiazdki z treningów to bonus, nie warunek finału. Zapis działa tylko w tej przeglądarce.</p>
  ${total()===12?'<a class="cta" href="#misja-13">Latarnia →</a>':''}</div>`;
}
function practice(i){
  state.last=i;store();
  const url=labLink(i);
  main.innerHTML=`<div class="train-head"><a href="#misja-${i+1}" class="cta">← Do misji</a><a href="${url}">Pełna strona →</a></div>
    <iframe title="${jobs[i].lab}" src="${url}"></iframe>`;
}
function fresh(i,step){
  const q=jobs[i].steps[step], n=q.pairs?.length||q.labels?.length||0;
  return {step,board:[],select:-1,pool:permutation(n),attempts:0,help:false,solved:false,
    air:[q.size===100?46:123,q.size===100?29:51],radio:[-1,-1],tunes:[permutation(3),permutation(3)],angle:4};
}
let station,g,q,feedback='';
function game(i){
  station=i;state.last=i;
  g=state.games[i];
  if(!g&&passed(i)){victory(i);return}
  if(!g||![0,1].includes(g.step)||!Array.isArray(g.board)||!Array.isArray(g.pool)){
    g=state.games[i]=fresh(i,0);
  }
  q=jobs[i].steps[g.step];feedback='';store();play();heading();
}
function navigate(){
  const m=location.hash.match(/^#(misja|trening)-(\d+)$/);
  let i=m?Number(m[2])-1:-1;
  if(!dim(i)||i===12&&(total()<12||m[1]==='trening')){atlas();heading();return}
  if(m[1]==='trening'){practice(i);window.scrollTo(0,0)}else game(i);
}
function next(i){
  for(let k=1;k<=12;k++){const n=(i+k)%12;if(!passed(n))return n}
  return 12;
}
function victory(i){
  const final=i===12, job=jobs[i];
  store();
  main.innerHTML=`<section class="finish"><div class="scene ${final?'lighthouse':''}"><div class="prize">${final?'✦':letters[i]}</div></div>
  <div class="endcopy"><div class="label">${final?'Finał ukończony':pad(i+1)+' / Stacja działa'}</div><h1 tabindex="-1">${final?'Statek dotarł do portu':job.title}</h1>
   <p>${final?'Latarnia wysłała sygnał. Wszystkie stacje znów są połączone.':total()===12?'Komplet liter! Wyrusz do latarni.':'Sygnał wrócił. W dzienniku pojawiła się litera '+letters[i]+'.'}</p>
  ${code()}
  <div class="row">${final?'':`<a class="cta" href="#misja-${next(i)+1}">${total()===12?'Do latarni':'Następna stacja'} →</a>`}
  <a class="${final?'cta':'sub'}" href="#mapa">Mapa</a>${button('Zagraj jeszcze raz','replay','sub')}</div>
  </div></section>${missionLab(i)}`;
  heading();
}

const works=[['Mokradła',3,5],['Łąka zamiast asfaltu',1,1],['Zbiornik',4,4],['Domy na wzgórzu',2,0]];
const toggle=(v)=>g.board.includes(v);
const sum=i=>g.board.reduce((s,j)=>s+works[j][i],0);
const level=()=>Math.max(0,12-sum(2));
const pressed=b=>'aria-pressed="'+b+'"';
function basin(){
  const wave=level(),height=187-wave*7;
  return `<div class="pond"><svg viewBox="0 0 540 210" role="img" aria-label="Przekrój doliny, poziom wody ${wave} na 12. Domy ${toggle(3)?'na wzgórzu':'na terenie zalewowym'}.">
  <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#174251"/><stop offset="1" stop-color="#356b6d"/></linearGradient></defs>
  <rect width="540" height="210" fill="url(#sky)"/>
  <circle cx="437" cy="48" r="28" fill="#ffca86"/>
  <path fill="#183949" d="M0 42L50 20 123 67 156 50 259 122 365 69 415 87 486 31 540 56V210H0Z"/>
  <path fill="#326159" d="M0 61L102 112 210 166 294 140 390 121 482 46 540 66V210H0Z"/>
  <path fill="#16383b" d="M0 90L148 150H296L353 138H412L458 81H540V210H0Z"/>
  <path stroke="${toggle(1)?'#98e198':'#8d9297'}" stroke-width="8" d="M0 90L149 150H171"/>
  ${toggle(0)?list(9).map(n=>`<path stroke="#91dfac" stroke-width="4" d="M${140+n*9} 160l-5 -24m5 24l4 -31"/>`).join(''):''}
  ${toggle(2)?'<path fill="#5bcced" d="M15 49H88V98H15Z"/><path stroke="#bce6e2" stroke-width="8" d="M15 43V100H88V43"/>':''}
  <g transform="translate(${toggle(3)?462:354} ${toggle(3)?52:109})"><rect y="4" width="46" height="25" fill="#f3ddb0"/><path fill="#ff835b" d="M-5 5L22 -14 51 5Z"/><rect x="18" y="12" width="10" height="17" fill="#393746"/></g>
  <rect y="${height}" width="540" height="${210-height}" fill="#46bde7" opacity=".66"/><path d="M0 ${height}H540" stroke="#adf1fc" stroke-width="2"/>
  <path d="M0 145H540" stroke="#ffd99e" stroke-dasharray="7 6" stroke-width="2"/><text x="12" y="198" font-size="17" fill="#fff">Symulacja umowna · linia graniczna: 6</text>
  </svg></div>
  <div class="readouts"><b class="${wave>6?'hot':'cool'}">Fala: ${wave}</b><b>Koszt: ${sum(1)}/6</b><b>Domy: ${toggle(3)?'wyżej':'w dolinie'}</b></div>
  <div class="choices">${works.map(([name,cost,delta],j)=>button(`<b>${name}</b><small>Koszt: ${cost} / ${delta?'fala −'+delta:'poza zalewem'}</small>`,'work:'+j,'pick',pressed(toggle(j)))).join('')}</div>`;
}
function wires(){
  const right=g.pool.map(k=>g.board.indexOf(k));
  return `<div class="how">Wybierz kartę z lewej, a potem z prawej. Nowe połączenie zastępuje poprzednie.</div>
  <div class="wires"><div>${q.pairs.map(([l],j)=>button(`<em>${j+1}</em>${l}`,'left:'+j,Number.isInteger(g.board[j])?'linked':'',pressed(g.select===j))).join('')}</div>
  <svg preserveAspectRatio="none" viewBox="0 0 100 400" aria-hidden="true">${right.map((j,k)=>j<0?'':`<path d="M0 ${50+100*j}C50 ${50+100*j} 50 ${50+100*k} 100 ${50+100*k}"/>`).join('')}</svg>
  <div>${g.pool.map((j,k)=>button(`<em>${right[k]<0?'·':right[k]+1}</em>${q.pairs[j][1]}`,'right:'+j,right[k]<0?'':'linked')).join('')}</div></div>`;
}
function air(){
  const [a,b]=g.air,n=q.size;
  return `<div class="gas"><div class="readouts"><b>${n} l</b><b class="${a+b>n?'hot':'cool'}">Inne: ${n-a-b} l</b></div>
  <div class="tank"><i style="width:${a/n*100}%"></i><b style="width:${b/n*100}%"></b></div>
  ${['Azot · N₂','Tlen · O₂'].map((el,i)=>`<div class="meter"><label for="g${i}">${el}</label>${button('−','less:'+i,'',`aria-label="${el}: odejmij litr"`)}
  <input id="g${i}" data-litres="${i}" inputmode="numeric" type="number" step="1" min="0" max="${n}" value="${g.air[i]??''}" aria-label="${el} w litrach">
  ${button('+','more:'+i,'',`aria-label="${el}: dodaj litr"`)}</div>`).join('')}
  <p>Wpisz litry lub użyj przycisków − i +. Jasne pole to pozostałe gazy.</p></div>`;
}
function radio(){
  return `<div class="signals">${q.phrases.map(([before,after,words],i)=>`<article>
  <div class="label">Kanał 0${i+1} <span class="wave">〽 〽 〽</span></div>
  <p lang="en">${before}<strong>${words[g.radio[i]]||'____'}</strong>${after}</p>
  <div class="tunes" lang="en">${g.tunes[i].map(j=>button(words[j],'tune:'+i+':'+j,'pick',pressed(g.radio[i]===j))).join('')}</div>
  </article>`).join('')}</div>`;
}
const winds=['N','NE','E','SE','S','SW','W','NW'];
function helm(){
  return `<div class="helm">${code()}<div class="dial"><i style="transform:rotate(${g.angle*45}deg)">↑</i>${winds.map((w,i)=>`<b class="${g.angle===i?'bright':''}" style="top:${50-41*Math.cos(i*Math.PI/4)}%;left:${50+41*Math.sin(i*Math.PI/4)}%">${w}</b>`).join('')}</div>
  <div class="row">${button('↶ 45°','turn:7','sub','aria-label="W lewo o 45 stopni"')}<b>${String(g.angle*45).padStart(3,'0')}° · ${winds[g.angle]}</b>${button('45° ↷','turn:1','sub','aria-label="W prawo o 45 stopni"')}</div></div>`;
}

const project=([lon,lat]) => [Math.round(29+(lon-14)*37),Math.round(25+(55-lat)*59)];
function trackMap(){
  const coords=q.coords.map(project);
  const title=j=>'Punkt '+String.fromCharCode(65+g.pool.indexOf(j));
  const points=g.board.map(j=>coords[j].join(',')).join(' ');
  return `<div class="radar"><svg viewBox="0 0 435 400" aria-hidden="true">
  <image href="../polska-satelita.jpg" width="435" height="400" preserveAspectRatio="none" opacity=".65"/>
  <polygon points="${border.map(project).map(p=>p.join(',')).join(' ')}" fill="#22788455" stroke="white" stroke-width="1.5"/>
  ${g.board.length>1?`<polyline points="${points}" stroke="#ffed96" stroke-width="4" fill="none"/>`:''}
  <text x="390" y="46" font-size="24" fill="white">↑ N</text></svg>
  ${g.pool.map(j=>button(title(j).slice(-1),'piece:'+j,'loc',
    `style="left:${coords[j][0]*100/435}%;top:${coords[j][1]*100/400}%" aria-label="${title(j)}: około ${q.coords[j][1].toFixed(1)} N, ${q.coords[j][0].toFixed(1)} E" ${pressed(toggle(j))}`)).join('')}</div>
  <div class="how">NASA Blue Marble · przez Polskę · wybierz punkty na mapie. ${g.board.map(j=>title(j).slice(-1)).join(' → ')}</div>`;
}
function pieces(){
  const {type:t,labels,n}=q;
  const evidence=t==='evidence',symbols=t==='symbol',pulse=t==='pulse';
  const oxygenChange=pulse&&g.board.slice(0,2).join(',')==='0,1';
  const rich=!!q.large!==oxygenChange;
  const path=g.board.map((j,k)=>`<span>${k+1}. ${t==='map'&&!g.solved?String.fromCharCode(65+g.pool.indexOf(j)):labels[j]}</span>`).join('');
  const laid=evidence?'':`<div class="trail ${symbols?'symbols':''}">${q.start?`<b>${q.start}</b>`:''}${path}${g.board.length<n?`<small>${g.board.length+1} / ${n}</small>`:''}</div>`;
  if(t==='map')return trackMap()+laid;
  return `${pulse?`<div class="flow ${rich?'rich':''}"><i></i><div>${g.board.some((j,k)=>j!==k)?'Nieciągła trasa. Sprawdź kierunek.':rich?'Krew bogatsza w tlen':'Krew uboższa w tlen'}</div></div>`:''}
   ${laid}<div class="how">${evidence?'Zaznacz '+n+' fakty. Wybór: '+g.board.length+'/'+n+'.':'Dotykaj po kolei. Powtórne dotknięcie usuwa element z trasy.'}</div>
   <div class="choices ${symbols?'grid-symbols':''}">
   ${g.pool.map(j=>button((toggle(j)&&!evidence?`<em>${g.board.indexOf(j)+1}</em> `:'')+labels[j],'piece:'+j,'pick',pressed(toggle(j)))).join('')}</div>`;
}
function play(focus=''){
  const job=jobs[station], render=({basin,wire:wires,air,radio,helm})[q.type]||pieces;
  const check=({basin:'Puść falę',air:'Porównaj próbkę',radio:'Nadaj wiadomości',helm:'Wyślij kurs',wire:'Włącz zasilanie',map:'Sprawdź trasę',pulse:'Uruchom krwiobieg',symbol:'Wyślij kod'})[q.type]||'Sprawdź';
  main.innerHTML=`<div class="breadcrumbs"><a href="#mapa">← Mapa stacji</a><span>${job.subject} / ${job.title}</span><b>${g.step+1} z 2</b></div>
  <section class="mission">
    <aside><div class="label">${station===12?'Finał':'Stacja '+pad(station+1)} / Etap ${g.step+1}</div><h1 tabindex="-1">${q.name}</h1><p class="task">${q.task}</p>
      <div class="notes"><b>Dziennik</b><p>${q.clue}</p></div>
      ${g.solved?'':button(g.help?'Ukryj wskazówkę':'Potrzebuję wskazówki','help','help',`aria-expanded="${g.help}"`)}
      ${g.help&&!g.solved?`<p class="tip">${q.help}</p>`:''}
    </aside>
    <div class="puzzle">
      <fieldset ${g.solved?'disabled':''} aria-label="${q.name}">${render()}</fieldset>
      <div aria-live="polite" class="reply ${g.solved?'ok':''}">${g.solved?`<b>${g.step?'Stacja działa!':'Etap zaliczony.'}</b> ${q.fact}`:feedback}</div>
      <div class="row">${g.solved?button(g.step?(station===12?'Zapal latarnię':'Odbierz literę'):'Etap 2 →','advance','cta'):button(check,'check','cta')+button('Wyczyść','clear','sub')}</div>
    </div>
  </section>${missionLab(station)}`;
  if(focus){
    const el=main.querySelector('[data-op="'+focus+'"]');el?.focus({preventScroll:true});
    if(focus==='advance'||focus==='check')el?.scrollIntoView({block:'nearest'});
  }
}
function validate(){
  const t=q.type,b=g.board;
  if(t==='air'){
    if(g.air.some(x=>!Number.isInteger(x)||x<0||x>q.size))return 'Wpisz dla obu gazów pełne litry od 0 do '+q.size+'.';
    if(g.air[0]+g.air[1]>q.size)return 'Przekroczona objętość próbki. Zmniejsz ilość co najmniej jednego gazu.';
    if(g.air[0]!==q.size*78/100)return 'Przelicz azot: liczba setek litrów razy 78.';
    if(g.air[1]!==q.size*21/100)return 'Sprawdź tlen: na każde 100 l próbki przypada około 21 l tlenu.';
  }else if(t==='basin'){
    if(sum(1)>6)return 'Za drogo. Cofnij jeden zakup. Sprawdź, co najbardziej obniża falę w przeliczeniu na monetę.';
    if(!toggle(3))return 'Domy wciąż stoją na terenie zalewowym. Sama retencja nie zmienia ich położenia.';
    if(level()>6)return 'Domy są wyżej, ale fala nadal przekracza 6 pól. Poszukaj większej retencji.';
  }else if(t==='wire'){
    if(q.pairs.some((_,k)=>!Number.isInteger(b[k])))return 'Połącz wszystkie pary przed uruchomieniem.';
    const wrong=q.pairs.findIndex((_,k)=>b[k]!==k);
    if(wrong!==-1)return 'Sprawdź połączenie nr '+(wrong+1)+': „'+q.pairs[wrong][0]+'”. Dotknij karty z lewej i wybierz dla niej nową etykietę.';
  }else if(t==='radio'){
    if(g.radio.includes(-1))return 'Uzupełnij obie wiadomości.';
    const idx=g.radio.findIndex(j=>j!==0);
    if(idx!==-1)return 'Zakłócenie na kanale 0'+(idx+1)+'. '+q.help;
  }else if(t==='helm'){
    if(g.angle!==1)return 'To nie ten kierunek. Jeden skok to połowa kąta prostego. Zastosuj oba skręty.';
  }else{
    if(b.length!==q.n)return 'Masz '+b.length+' z '+q.n+'. Uzupełnij brakujące miejsca.';
    if(t==='evidence'){
      if(b.some(j=>j>=q.n))return 'Nie każdy zaznaczony fakt pasuje do pytania. '+q.help;
    }else{
      const k=b.findIndex((j,x)=>x!==j);
      if(k!==-1)return 'Pierwszy błąd: miejsce '+(k+1)+'. '+q.help;
    }
  }
  return '';
}
function act(cmd,a,b){
  const k=g.board;
  feedback='';
  switch(cmd){
    case 'work':
    case 'piece':
      if(toggle(a))k.splice(k.indexOf(a),1);
      else if(k.length>=q.n)feedback='Najpierw dotknij wybranego elementu, aby zwolnić miejsce.';
      else k.push(a);
      break;
    case 'left':g.select=a;break;
    case 'right':{
      if(g.select<0){feedback='Najpierw wybierz kartę z lewej.';break}
      const prev=k.indexOf(a),old=k[g.select];
      if(prev!==-1)k[prev]=old??null;
      k[g.select]=a;g.select=-1;break;
    }
    case 'more':case 'less':g.air[a]=Math.max(0,Math.min(q.size,(g.air[a]||0)+(cmd==='less'?-1:1)));break;
    case 'turn':g.angle=(g.angle+a)%8;break;
    case 'tune':g.radio[a]=b;break;
    case 'help':g.help=!g.help;break;
    case 'clear':{
      const prev=g;
      g=state.games[station]=fresh(station,g.step);
      Object.assign(g,{help:prev.help,attempts:prev.attempts,pool:prev.pool,tunes:prev.tunes});break;
    }
    case 'check':{
      feedback=validate();
      if(feedback)g.attempts++;
      else g.solved=true;
      break;
    }
  }
}
main.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-op]');
  if(!btn||btn.disabled)return;
  const action=btn.dataset.op;
  let [cmd,a,b]=action.split(':');a=Number(a);b=Number(b);
  if(cmd==='pin'||cmd==='other'){
    const i=cmd==='pin'?a:next(state.last);
    atlas(i);
    const target=main.querySelector('[data-op="pin:'+i+'"]');target?.focus({preventScroll:true});
    if(innerWidth<900)main.querySelector('.brief')?.scrollIntoView({block:'nearest'});
    return;
  }
  if(cmd==='replay'){state.games[station]=fresh(station,0);game(station);return}
  if(!g)return;
  if(cmd==='advance'&&g.solved){
    if(g.step===0){
      state.games[station]=fresh(station,1);game(station);
    }else{
      if(!passed(station))state.won.push(station);
      delete state.games[station];g=null;victory(station);
    }
    return;
  }
  if(g.solved)return;
  act(cmd,a,b);store();play(g.solved?'advance':action);
});
main.addEventListener('input',e=>{
  if(!e.target.matches('[data-litres]')||g.solved)return;
  g.air[Number(e.target.dataset.litres)]=e.target.value===''?null:Number(e.target.value);
  const [a,b]=g.air,other=q.size-a-b;
  const stat=main.querySelector('.readouts b:last-child');
  stat.textContent='Inne: '+other+' l';stat.className=other<0?'hot':'cool';
  main.querySelector('.tank i').style.width=Math.max(0,a/q.size*100)+'%';
  main.querySelector('.tank b').style.width=Math.max(0,b/q.size*100)+'%';
  main.querySelector('.reply').textContent='';store();
});
window.addEventListener('hashchange',navigate);
navigate();
})();
