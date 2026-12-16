'use strict';
// Separate progress from both the portal and its older exercises.
(() => {
  const key = 'nika.mission-math.rainbow.v1';
  const $ = id => document.getElementById(id);
  const game = $('game'), feedback = $('feedback');
  const colors = ['#ea738e','#ffad61','#f8db6d','#63c7b1','#9088df'];
  const episodes = [
    [[58,43],[58,43],[27,16],[62,38]],
    [[46,32],[46,32],[35,18],[71,46]],
    [[64,27],[64,27],[48,25],[83,59]],
    [[75,39],[75,39],[29,14],[91,47]]
  ];
  const initial = () => ({won:0,round:0,run:0,mode:'race',method:'ten',tens:[],ones:[],jumps:0,model:false});
  let s = initial();
  try {
    const raw = localStorage.getItem(key);
    let v;
    try { v = JSON.parse(raw); } catch { v = null; } // A corrupt save should not block the next game.
    if (v && Number.isInteger(v.won) && v.won >= 0 && v.won <= 5 &&
        Number.isInteger(v.round) && v.round >= 0 && v.round <= v.won &&
        Number.isInteger(v.run) && v.run >= 0 && v.run < episodes.length) {
      s.won=v.won; s.round=v.round; s.run=v.run;
      if (v.mode==='build') s.mode='build';
      if (v.method==='jump') s.method='jump';
      s.model = v.model === true;
      s.tens = [0,1,2,3,4].filter(i => Array.isArray(v.tens) && v.tens.includes(i)).slice(0,4);
      s.ones = [0,1,2,3,4,5,6,7].filter(i => Array.isArray(v.ones) && v.ones.includes(i)).slice(0,3);
      if ([1,2].includes(v.jumps)) s.jumps=v.jumps;
    }
  } catch { $('offline').hidden=false; }
  function save() {
    try { localStorage.setItem(key,JSON.stringify(s)); }
    catch { $('offline').hidden=false; }
  }
  let timers=[];
  function cancel() {
    timers.forEach(clearTimeout);
    timers=[];
    const root=$('track');
    if(root) root.classList.remove('playing');
  }
  function later(fn,ms){timers.push(setTimeout(fn,ms));}
  function say(message,good=false) {
    feedback.className=good?'good':'';
    feedback.textContent=message;
    if(message) feedback.scrollIntoView({block:'nearest'});
  }
  function drawSky(animate=false){
    $('progress').textContent=s.round+' / 5';
    $('progress').setAttribute('aria-label','Odzyskane kolory: '+s.round+' z 5');
    $('rainbow').innerHTML=colors.map((c,i)=>{
      const r=121-13*i;
      return `<path pathLength="1" class="${animate && i===s.round-1?'new':''}"
        d="M${380-r} 147a${r} ${r} 0 0 1 ${2*r} 0" stroke="${i<s.round?c:'#ffffff8f'}"/>`;
    }).join('');
  }
  function show(body, label='') {
    cancel();
    say('');
    drawSky();
    game.innerHTML=(label?`<p class="kicker">${label}</p>`:'')+body;
    const h=game.querySelector('h2');
    if(h){ h.tabIndex=-1; h.focus({preventScroll:true}); }
    window.scrollTo(0,0);
  }
  function finish(equation,comment){
    cancel();
    s.round++;
    s.won=Math.max(s.won,s.round);
    s.model=false;
    save();
    const last=s.round===5;
    show(`
      <h2>${last?'Tęcza znów świeci!':'Jest kolor! '+s.round+' z 5'}</h2>
      <p class="math">${equation}</p>
      <p>${comment}</p>
      <div class="end">
        ${last?'<a class="button" href="../index.html">Wróć do portalu</a>':''}
        ${s.round===1?'<button class="text" data-act="other">Zobacz drugi sposób</button>':''}
        <button class="primary" data-act="${last?'new':'next'}">${last?'Nowy bieg z innymi liczbami':'Po następny kolor →'}</button>
      </div>`,last?'Meta · 5 kolorów':'Bieg po tęczę');
    drawSky(true);
  }
  function race(){
    show(`
      <h2>O ile metrów więcej przebiegła Lena niż Ala?</h2>
      <p>Lena przebiegła <strong>58 m</strong>, a Ala <strong>43 m</strong>. Zaczęły w tym samym miejscu.</p>
      <div class="track-header"><strong>Który odcinek?</strong><button class="text" data-act="play">▶︎ Pokaż bieg</button></div>
      <div class="track" id="track" role="group" aria-label="Wybierz odcinek, o który pytamy">
        <div class="line"><strong>Lena</strong>
          <button class="covered" aria-label="Odcinek Leny od startu do 43 metrów" data-act="common"><span>A</span></button>
          <button class="gap" aria-label="Odcinek od 43 do 58 metrów" data-act="gap"><span>B</span></button>
          <svg class="runner" aria-hidden="true"><use href="#hare"/></svg></div>
        <div class="line"><strong>Ala</strong>
          <button class="short" aria-label="Cała trasa Ali, 43 metry" data-act="ala"><span>C</span></button>
          <svg class="runner" aria-hidden="true"><use href="#hare"/></svg></div>
      </div>
      <div class="scale" aria-hidden="true"><span>0 m</span><span>43 m</span><span>58 m</span></div>
      <p class="caption" id="comment" aria-live="polite">Pomóż króliczkom odzyskać 5 kolorów tęczy! Na początek znajdź kawałek trasy, który przebiegła tylko Lena.</p>
      <div id="next"></div>`,'Kolor 1 · Zaginiona tęcza');
  }
  function replay() {
    cancel();
    const root=$('track');
    root.classList.remove('muted');
    game.querySelector('[data-act=play]').textContent='↻ Jeszcze raz';
    void root.offsetWidth;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      root.classList.add('muted');
      $('comment').textContent='Obie wystartowały od zera. Ala zatrzymała się na 43 m, a Lena dopiero na 58 m. Który kawałek Lena przebiegła sama?';
      return;
    }
    root.classList.add('playing');
    $('comment').textContent='Start! Obie biegną od zera.';
    later(()=>$('comment').textContent='Ala zatrzymuje się po 43 m. Lena biegnie dalej.',2224);
    later(()=>$('comment').textContent='Lena zatrzymuje się po 58 m. Który kawałek przebiegła sama?',3700);
    later(()=>root.classList.add('muted'),5500);
  }
  function pointTo(action){
    cancel();
    const track=$('track');
    track.classList.add('muted');
    track.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.act===action)));
    $('next').innerHTML='';
    if(action==='gap'){
      $('comment').textContent='Tak! Trzeba zmierzyć tylko odstęp od 43 do 58, a nie obie trasy razem.';
      $('next').innerHTML='<div class="end"><button class="primary" data-act="build">Zmierz odstęp →</button></div>';
      $('next').querySelector('button').focus({preventScroll:true});
      $('next').scrollIntoView({block:'nearest'});
    } else {
      $('comment').textContent=action==='ala'?'To cała droga Ali. Poszukaj części, do której Ala nie dobiegła.':'Ten kawałek przebiegły obie. Co wystaje za koniec krótszej trasy?';
    }
  }
  function field(text,unit='',label='Wpisz liczbę'){
    return `<form autocomplete="off"><label for="number">${text}</label>
      <input id="number" aria-label="${label}" placeholder="?" inputmode="numeric" pattern="[0-9]{1,3}" required maxlength="3">
      ${unit?'<b>'+unit+'</b>':''}<button type="submit" class="primary">Sprawdź</button></form>`;
  }
  function build(review=false) {
    const method=s.method;
    show(`
      <h2>Jak daleko jest od 43 do 58?</h2>
      <p>${review?'Spójrz na to samo zadanie z innej strony.':'Wybierz sposób. Zawsze możesz go zmienić.'}</p>
      <div class="tabs" role="group" aria-label="Sposób liczenia">
        <button data-act="ten" aria-pressed="${method==='ten'}">▤ Klocki</button>
        <button data-act="jump" aria-pressed="${method==='jump'}">↷ Skoki</button>
      </div><div class="work" id="work"></div>
      <button class="text" data-act="${review?'next':'race'}">${review?'Wróć do biegu →':'‹ Wróć do tras'}</button>`,'Kolor 1 · Zmierz odstęp');
    if (method==='ten') blocks(); else numberLine();
  }
  function blocks(){
    const html=(amount,list,kind,n)=>Array.from({length:amount},(_,i)=>
      `<button data-act="${kind}" data-i="${i}" aria-label="${kind==='tens'?'Dziesiątka':'Jedynka'} ${i+1}" aria-pressed="${list.includes(i)}" class="block ${kind==='tens'?'ten':'one'} ${list.includes(i)?'removed':''}"><b>${n}</b></button>`
    ).join('');
    const ready=s.tens.length===4 && s.ones.length===3;
    $('work').innerHTML=`
      <p>To <strong>58</strong> klocków. Odsuń tyle, ile pokonała Ala: <strong>4 dziesiątki i 3 jedynki</strong>. Dotknij klocka, żeby go odłożyć lub cofnąć ruch.</p>
      <div class="blocks">${html(5,s.tens,'tens',10)}</div>
      <div class="blocks">${html(8,s.ones,'ones',1)}</div>
      <p class="count" aria-live="polite">Odłożone: ${s.tens.length} z 4 dziesiątek · ${s.ones.length} z 3 jedynek</p>
      ${ready?'<p><strong>Ile zostało?</strong> Policz kolorowe klocki.</p>'+field('58 − 43 =','m','Pozostała liczba metrów'):''}`;
  }
  function moveBlock(btn){
    const type=btn.dataset.act, i=Number(btn.dataset.i), list=s[type];
    const max=type==='tens'?4:3;
    if(list.includes(i)) list.splice(list.indexOf(i),1);
    else if(list.length===max) {
      say(type==='tens'?'Cztery dziesiątki już odłożone! Sprawdź jedynki.':'Trzy jedynki już odłożone! Sprawdź dziesiątki.');
      return;
    } else list.push(i);
    save();blocks();
    game.querySelector(`[data-act="${type}"][data-i="${i}"]`).focus({preventScroll:true});
    const form=game.querySelector('form');
    if(form) form.scrollIntoView({block:'nearest'});
  }
  function numberLine(){
    const n=s.jumps;
    $('work').innerHTML=`<p>${[
      'Zacznij na końcu trasy Ali. Ile trzeba dodać do 43, żeby dojść do pełnej dziesiątki, czyli 50?',
      'Pierwszy skok za tobą. Ile brakuje od 50 do końca trasy Leny?',
      'Teraz połącz oba skoki. Ile metrów mają razem?'
    ][n]}</p>
    <svg class="jump" viewBox="0 0 346 124" role="img" aria-label="Oś od 43 do 58. Przystanek na 50. ${n?'Pierwszy skok o 7.':''} ${n===2?'Drugi skok o 8.':''}">
      <path d="M23 79Q93 -10 163 79" pathLength="1" ${n===0?'opacity=".2"':''}/>
      <path class="second" d="M163 79Q243 -10 323 79" pathLength="1" ${n<2?'opacity=".2"':''}/>
      <text x="93" y="24" text-anchor="middle">${n?'+7':'?'}</text>
      <text x="243" y="24" text-anchor="middle">${n===2?'+8':'?'}</text>
      <line x1="13" y1="80" x2="333" y2="80" stroke="#674963" stroke-width="2"/>
      ${Array.from({length:16},(_,i)=>`<line x1="${23+i*20}" x2="${23+i*20}" y1="80" y2="87" stroke="#674963" stroke-width="2"/>`).join('')}
      ${[43,50,58].map((v,i)=>`<circle cx="${23+(v-43)*20}" cy="80" r="${i===n?8:4}" fill="${i===n?'#ad4476':'#674963'}"/><text x="${23+(v-43)*20}" y="110" text-anchor="middle">${v}</text>`).join('')}
    </svg>
    ${field(['43 +','50 +','7 + 8 ='][n],['= 50','= 58','m'][n],'Długość skoku w metrach')}
    ${n>0?'<button data-act="jumpAgain" class="text">↻ Od pierwszego skoku</button>':''}`;
  }
  function challenge(){
    const i=s.round-1;
    const [a,b]=episodes[s.run][i];
    const make = (q,story,type,unit,why) => ({q,story,type,unit,why,a,b,answer:type==='compare'?a-b:a+b});
    return [
      make('O ile metrów mniej przebiegła Ala niż Lena?',
        `Ala przebiegła ${b} m. Lena przebiegła ${a} m.`,'compare','m',
        'Mierzymy odstęp między końcami tras. To, o ile mniej przebiegła Ala, jest też tym, o ile więcej przebiegła Lena.'),
      make('Ile metrów przebiegły razem?',
        `W sztafecie Lena przebiegła ${a} m, a potem Ala jeszcze ${b} m.`,'sum','m',
        'To sztafeta. Druga trasa zaczyna się tam, gdzie skończyła się pierwsza, więc łączymy obie długości.'),
      make('Ile kwiatów zebrała Lena?',
        `Ala zebrała ${a} kwiatów. Lena zebrała o ${b} kwiatów więcej niż Ala.`,'extend','',
        'Tym razem znamy już różnicę. Lena ma tyle, co Ala, i jeszcze dodatkowe kwiaty.'),
      make('O ile więcej jest gwiazdek niż kropelek?',
        `Na niebie świecą gwiazdki i kropelki. Liczba kropelek: ${b}. Liczba gwiazdek: ${a}.`,'compare','',
        'Porównujesz dwa zbiory. Połącz każdą kropelkę z jedną gwiazdką. To, co zostanie, jest różnicą.')
    ][i];
  }
  // The bars distinguish a missing difference, a whole, and a known increase.
  function model(kind,a,b) {
    const labels={compare:'Szukam różnicy',sum:'Łączę obie trasy',extend:'Dokładam do pierwszej liczby'};
    const part=(n,c,width)=>`<i class="${c}" style="flex:${width}">${n}</i>`;
    let drawing,desc;
    if(kind==='compare'){
      drawing=`<span>${part(a,'',a)}</span><span>${part(b,'t',b)}${part('?','q',a-b)}</span>`;
      desc=`Dwa paski, ${a} i ${b}. Szukam różnicy między nimi.`;
    }else if(kind==='sum'){
      drawing=`<span>${part(a,'',a)}${part(b,'t',b)}</span><span>${part('?','q',1)}</span>`;
      desc=`Łączę ${a} i ${b}. Szukam całości.`;
    }else{
      drawing=`<span>${part(a,'',a)}${part('+'+b,'t',b)}</span><span>${part('?','q',1)}</span>`;
      desc=`Zwiększam ${a} o ${b}. Szukam nowej liczby.`;
    }
    const label=kind==='sum'&&s.round!==2?'Łączę obie liczby':labels[kind];
    return `<button data-act="model" data-kind="${kind}" aria-label="${desc}" class="model"><span class="bars" aria-hidden="true">${drawing}</span><span>${label}</span></button>`;
  }
  function task(){
    const t=challenge(),{a,b,type}=t;
    let choices=['compare',type==='extend'?'extend':'sum'];
    if((s.round+s.run)%3===1) choices.reverse();
    const label=['','Ten sam bieg','Sztafeta','Kwiatowa polana','Powrót gwiazd'][s.round];
    show(`
      <h2>${t.q}</h2><p>${t.story}</p>
      ${s.model?`
        <p class="math">${type==='compare'?a+' − '+b:a+' + '+b} = ?</p>
        ${field('Wynik:',t.unit,'Wpisz wynik')}
        <details><summary>Chcę wskazówkę</summary>
          <p>${type==='compare'?
            `Zacznij od ${b}. Najpierw doskocz do ${Math.ceil(b/10)*10}, potem do ${a}. Dodaj długości skoków.`:
            `Rozłóż ${b} na ${b-b%10} i ${b%10}. Najpierw do ${a} dodaj ${b-b%10}, potem jeszcze ${b%10}.`}</p>
        </details><button class="text" data-act="back">‹ Pokaż schematy</button>`:`
        <p><strong>Który rysunek pasuje?</strong></p><div class="models">${choices.map(k=>model(k,a,b)).join('')}</div>
        <details><summary>Jak czytać rysunek?</summary><p>Żółty pasek z pytajnikiem to liczba, której szukasz. Czy chodzi o brakujący kawałek, czy o całą długość?</p></details>`}
      `,'Kolor '+(s.round+1)+' · '+label);
  }
  function choose(kind){
    const t=challenge();
    if(kind===t.type) {s.model=true;save();task();return;}
    const hints=[
      '',
      'Obie ruszyły z tego samego miejsca. Czy pytanie dotyczy całej drogi obu króliczek, czy tego, czego zabrakło Ali?',
      'Wyobraź sobie przekazanie pałeczki. Gdzie zaczyna biec druga króliczka?',
      'Czy podano liczbę kwiatów Leny, czy tylko to, o ile ma ich więcej? Połóż najpierw przed Leną tyle kwiatów, ile ma Ala.',
      'Ustaw gwiazdki i kropelki w dwóch rzędach, jedna pod drugą. Co ma pokazać żółty pasek?'
    ];
    say(hints[s.round]);
  }
  function draw(){
    if(s.round===5) show(`<h2>Wszystkie kolory wróciły!</h2>
      <p>Potrafisz już odróżnić pytanie „o ile więcej?” od pytania „ile razem?”. Możesz pobiec znowu i sprawdzić się na nowych liczbach.</p>
      <div class="end"><a class="button" href="../index.html">Wróć do portalu</a>
      <button class="primary" data-act="new">Nowy bieg z innymi liczbami</button></div>`,'Meta · 5 kolorów');
    else if(s.round>0) task();
    else if(s.mode==='build') build();
    else race();
  }
  game.addEventListener('click',ev=>{
    const btn=ev.target.closest('button[data-act]');
    if(!btn) return;
    const action=btn.dataset.act;
    say('');
    switch(action){
      case 'play': $('next').innerHTML='';game.querySelectorAll('.line button').forEach(x=>x.removeAttribute('aria-pressed'));replay();break;
      case 'common': case 'ala': case 'gap': pointTo(action);break;
      case 'build': case 'race':s.mode=action;save();draw();break;
      case 'ten': case 'jump':s.method=action;save();build(s.round===1);game.querySelector('[data-act='+action+']').focus({preventScroll:true});break;
      case 'other':s.method=s.method==='ten'?'jump':'ten';save();build(true);break;
      case 'tens': case 'ones':moveBlock(btn);break;
      case 'jumpAgain':s.jumps=0;save();numberLine();break;
      case 'model':choose(btn.dataset.kind);break;
      case 'back':s.model=false;save();task();break;
      case 'next':draw();break;
      case 'new':{
        const run=(s.run+1)%episodes.length;
        s={...initial(),won:s.won,run};
        save();draw();break;
      }
    }
  });
  game.addEventListener('submit',ev=>{
    ev.preventDefault();
    const input=$('number'), value=Number(input.value);
    const retry=message=>{input.select();say(message);};
    const demonstration=Boolean($('work'));
    if(demonstration && s.method==='jump' && s.jumps<2){
      if(value!==(s.jumps===0?7:8)){
        retry(s.jumps===0?'Licz kreski od 43 w prawo. Zacznij od 44, a zatrzymaj się na 50.':'Jesteś już na 50. Ile kroków w prawo trzeba zrobić do 58?');
        return;
      }
      s.jumps++;save();say('');numberLine();$('number').focus();return;
    }
    if(demonstration){
      if(value!==15){
        retry(s.method==='ten'?'Policz tylko nieprzekreślone klocki. Duży jest wart dziesięć, każdy mały tylko jeden.':'Połącz długości skoków. Od 7 do 10 brakuje 3. Ile z 8 zostaje do dodania?');
        return;
      }
      const result=s.method==='ten'?'58 m − 43 m = 15 m':'7 m + 8 m = 15 m';
      if(s.round===1) {say('Tak! Oba sposoby dają ten sam odstęp: 15 m.',true);return;}
      finish(result,'Lena przebiegła o 15 m więcej niż Ala. Sprawdzenie: 43 m + 15 m = 58 m.');
      return;
    }
    const t=challenge();
    if(value!==t.answer){
      if(t.type==='compare' && value>=t.a) retry('Sprawdź, czy odstęp między dwiema liczbami może być tak duży jak większa z nich.');
      else if(t.type!=='compare' && value<=t.a) retry('Sprawdź, co się stało z pierwszą liczbą, kiedy dołożyliśmy do niej drugą.');
      else retry('Spójrz jeszcze raz na jedności. Możesz też rozwinąć wskazówkę i policzyć w dwóch krokach.');
      return;
    }
    const u=t.unit?' '+t.unit:'';
    finish(t.a+u+(t.type==='compare'?' − ':' + ')+t.b+u+' = '+t.answer+u,t.why);
  });
  draw();
})();

