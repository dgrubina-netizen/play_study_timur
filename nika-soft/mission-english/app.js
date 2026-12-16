'use strict';
const app=document.querySelector('#game'), nav=document.querySelector('#bar'), saveNote=document.querySelector('#save'), player=document.querySelector('#player');
const storageKey='nika:sky:v1';
let progress={done:[],routes:{},last:2};
try {
 const p=JSON.parse(localStorage.getItem(storageKey));
 if(p&&Array.isArray(p.done)&&p.routes&&typeof p.routes==='object'){
   progress=p;
   progress.done=[...new Set(p.done.filter(x=>typeof x==='string'&&/^[0-8]$/.test(x)))];
   if(!Number.isInteger(p.last)||!missions[p.last])progress.last=2;
 }
} catch{}
function persist(){
 try{
   localStorage.setItem(storageKey,JSON.stringify(progress));
   saveNote.textContent='Postęp na tym urządzeniu';
 }catch{saveNote.textContent='Pamięć jest niedostępna. Postęp zostaje tylko do zamknięcia strony.';}
}
let route,run,q,unit,values=[],tiles=[],dialValue,wrong=false,hint=false,solved=false,transcript=false;
let cutoff,token=0;
const speaker='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19"/></svg>';
function stopAudio(){
  token++;
  clearInterval(cutoff);
  try{window.speechSynthesis?.cancel();}catch{}
  player.pause();
  player.onerror=null;
  document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'));
}
function say(text,btn,slow=false){
  stopAudio();
  const id=token;
  btn.classList.add('playing');
  const end=()=>{if(token===id)btn.classList.remove('playing');};
  function failed(){
    if(token!==id)return;
    end();
    const spot=document.querySelector('#audioStatus');
    if(spot)spot.textContent='Brak dźwięku. Możesz przeczytać: '+text;
    if(document.getElementById('voice'))showText();
  }
  function playTrack(){
    if(token!==id)return;
    if(!signals[text]) return failed();
    const [start,finish]=signals[text];
    let started=false;
    const seek=()=>{
      if(token!==id)return;
      started=true;
      player.currentTime=start;
      player.playbackRate=slow?.78:1;
      player.play().catch(failed);
      cutoff=setInterval(()=>{
        if(token!==id)return;
        if(player.currentTime>=finish||player.ended){player.pause();clearInterval(cutoff);end();}
      },25);
    };
    player.onerror=failed;
    if(player.readyState>=1)seek();
    else {
      player.addEventListener('loadedmetadata',seek,{once:true});
      player.load();
      setTimeout(()=>{if(!started&&id===token){failed();stopAudio();}},4300);
    }
  }
  try{
    const synth=window.speechSynthesis;
    const voices=synth?.getVoices()?.filter(v=>v.localService&&v.lang.toLowerCase().startsWith('en'))||[];
    if(!voices.length)return playTrack();
    const line=new SpeechSynthesisUtterance(text);
    line.voice=voices.find(v=>v.lang==='en-GB')||voices[0];line.lang=line.voice.lang;
    line.rate=slow?.62:.87;
    line.onend=end;line.onerror=playTrack;
    synth.speak(line);
  }catch{playTrack();}
}
const listen=(label='Odsłuchaj',slow=false)=>`<button type="button" class="hear" data-sound="${slow?'slow':'normal'}">${speaker}${label}</button>`;
function addAudio(text){
 document.querySelectorAll('[data-sound]').forEach(b=>b.onclick=()=>say(text,b,b.dataset.sound==='slow'));
}
function bar(home=false){
 nav.innerHTML=`${home?'<a class="back" href="../index.html">← Klub</a>':'<button class="back" id="map">← Trasy</button>'}
  <strong class="name">✧  Poczta pod chmurami</strong>
  <span class="score" aria-label="Znaczki: ${progress.done.length} z 9">✦ ${progress.done.length} / 9</span>`;
 if(!home)document.querySelector('#map').onclick=showMap;
}
const isDone=id=>progress.done.includes(String(id));
const label=id=>id===0?'START':'UNIT '+id;
function focusPage(){
 window.scrollTo(0,0);
 const h=document.querySelector('h1'); h.tabIndex=-1; h.focus({preventScroll:true});
}
function showMap(){
 stopAudio();
 bar(true);
 let id=progress.last;
 if(isDone(id)&&!progress.routes[id])id=[2,1,0,3,4,5,6,7,8].find(x=>!isDone(x))??2;
 const m=missions[id], all=progress.done.length===9;
 app.innerHTML=`<section class="feature">
 <div class="picture">${atlas('',[],'',{},all?'finish':'map')}</div>
 <div class="intro"><div class="eyebrow">${all?'WSZYSTKIE ZNACZKI ZEBRANE':'ANGIELSKI &nbsp; / &nbsp; KLASA 3'}</div>
 <h1>${all?'Brawo, załogo!':'Poczta pod <br>chmurami'}</h1>
 <p>${all?'Dziewięć wysp ma już pocztę! Wybierz ulubioną trasę i sprawdź się jeszcze raz.':'Doleć z Polą na 9 wysp. Słuchaj po angielsku, wykonuj zadania i zbieraj znaczki.'}</p>
 <button class="primary" data-open="${id}">${progress.routes[id]?'Wróć: ':isDone(id)?'Powtórz: ':'Leć: '}${m.name} →</button>
 </div></section>
 <div class="section-title"><h2>Wybierz trasę</h2><span>${progress.done.length} z 9 wysp</span></div>
 <div class="routes">${missions.map((m,i)=>{
 const r=progress.routes[i];
 return `<button type="button" data-open="${i}" class="route ${isDone(i)?'done':''}">
 <span class="stamp" style="--tint:${m.tint}">${m.icon}</span>
 <span><span class="route-top">${label(i)} · <span lang="en">${m.title}</span></span><b>${m.name}</b>
 <small>${r?`Listy: ${Math.min(r.at,m.list.length)} / ${m.list.length} · wróć`:m.desc}</small></span><span class="arrow" aria-label="${isDone(i)?'Ukończono':'Otwórz'}">${isDone(i)?'✓':'›'}</span></button>`;
 }).join('')}</div>`;
 document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>start(Number(b.dataset.open)));
 focusPage();
}
function start(id){
 stopAudio();route=id;unit=missions[id];progress.last=id;
 const old=progress.routes[id];
 if(old&&Array.isArray(old.queue)&&Number.isInteger(old.at)&&old.at>=0&&old.at<old.queue.length&&old.queue.every(i=>Number.isInteger(i)&&unit.list[i])){
   run=old; if(!Array.isArray(run.review))run.review=[]; play();return;
 }
 bar();
 app.innerHTML=`<section class="feature launch">
 <div class="picture">${atlas(route===2?'snowing':'',[],'',{},'map')}</div>
 <div class="intro"><div class="eyebrow">${label(id)} &nbsp;·&nbsp; ${unit.title}</div>
 <h1>${unit.name}</h1><p>${unit.story}</p>
 <div class="sample"><strong lang="en">${unit.example}</strong><br>${unit.translation}
 <div>${listen('Posłuchaj')}</div><small id="audioStatus" role="status"></small></div>
 <button class="primary" id="start">${isDone(route)?'Zagraj jeszcze raz':'Odbierz pierwszy list'} →</button></div></section>`;
 addAudio(unit.example);
 document.querySelector('#start').onclick=()=>{
   run={queue:unit.list.map((_,i)=>i),at:0,review:[]};
   progress.routes[route]=run;persist();play();
 };
 focusPage();
}
function mix(arr){
 const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 if(a.every((x,i)=>x===arr[i]))a.push(a.shift());return a;
}
function play(){
 stopAudio();bar();q=unit.list[run.queue[run.at]];solved=false;
 wrong=!!run.needsHelp;hint=false;transcript=false;
 tiles=q.kind==='build'?mix(q.options):q.options.slice();values=[];dialValue=[12,0];
 const repeat=run.at>=unit.list.length;
 app.innerHTML=`<section class="deck">
 <div class="art"><div class="stage" id="stage"></div>
 <div class="ledger"><strong>${unit.name}</strong><span>${repeat?'Powtórka':'List'} ${repeat?run.at-unit.list.length+1:run.at+1} z ${repeat?run.queue.length-unit.list.length:unit.list.length}</span></div>
 <div class="meter" aria-hidden="true"><div style="width:${100*run.at/run.queue.length}%"></div></div>
 <div class="minor">${repeat?'Druga próba. Sprawdź, co już pamiętasz.':unit.desc}</div></div>
 <div class="panel">
 <div class="eyebrow">${label(route)} &nbsp; · &nbsp; ${q.kind==='weather'?'PROGNOZA':q.kind==='dial'?'ZEGAR':q.kind==='build'&&!q.ordered?'NADAJ WIADOMOŚĆ':'ODBIERZ LIST'}</div>
 <h1>${q.prompt}</h1>
 <div class="buttons">${listen(q.kind==='build'&&!q.ordered?'Posłuchaj wzoru':'Posłuchaj')}${listen('Wolniej',true)}<button class="text-btn" id="show">${q.kind==='build'&&!q.ordered?'Wzór':'Tekst'}</button></div>
 <p id="voice" lang="en" hidden></p><div id="audioStatus" role="status"></div>
 <div id="work"></div>
 <div class="controls"><button id="submit" class="primary">Sprawdź →</button><button id="hint" class="text-btn">Podpowiedź</button></div>
 <p id="feedback" aria-live="polite"></p>
 </div></section>`;
 document.querySelector('#show').onclick=showText;
 document.querySelector('#hint').onclick=()=>{
   hint=true;flag();msg(q.tip,'help');
 };
 document.querySelector('#submit').onclick=check;
 addAudio(q.voice);paint();focusPage();
}
function showText(){
 const voice=document.querySelector('#voice');
 if(!voice)return;
 transcript=!transcript;voice.hidden=!transcript;voice.textContent=q.voice;
 if(q.kind==='build'&&!q.ordered&&transcript&&!solved)flag();
 document.querySelector('#show').textContent=transcript?'Ukryj':q.kind==='build'&&!q.ordered?'Wzór':'Tekst';
}
function flag(){wrong=true;run.needsHelp=true;persist();}
function msg(text,kind=''){
 const e=document.querySelector('#feedback');e.textContent=text;e.className=kind;
}
function picked(){return values.map(i=>tiles[i]);}
function paint(){
 const selected=picked(), isDial=q.kind==='dial',isWeather=q.kind==='weather',isBuild=q.kind==='build';
 const area=document.querySelector('#work'),current=document.activeElement?.dataset;
 let sky=q.scene||'';
 if(isWeather)sky=selected.find(x=>markers.sky.includes(x))||'';
 if(q.cat==='season')sky=selected.at(-1);
 const costume=q.cat==='coat'?selected:[],mood=q.cat==='feel'?selected.at(-1):'';
 const visible=q.kind==='take'&&!['coat','feel'].includes(q.cat);
 document.querySelector('#stage').innerHTML=atlas(sky,costume,mood,{clock:isDial?dialValue:false,temp:isWeather?selected.find(x=>markers.temp.includes(x)):null})+
 (visible&&selected.length?`<div class="cargo">${selected.map(x=>cards[x].picture).join(' ')}</div>`:'');
 const b=(i)=>{
   const x=tiles[i],v=cards[x],used=values.includes(i);
   return `<button type="button" class="piece ${used?'used':''}" data-pick="${i}" aria-pressed="${used}" ${solved?'disabled':''}>${isBuild?`<span lang="en">${x}</span>`:`<span aria-hidden="true">${v.picture}</span><small>${v.label}</small>`}</button>`;
 };
 const slots=`<div class="sequence" aria-label="Twój wybór">${times(q.answer.length,i=>values[i]===undefined?`<span class="empty">${i+1}</span>`:`<button class="slot" type="button" data-remove="${i}" ${solved?'disabled':''} title="Cofnij wybór">${isBuild?selected[i]:cards[selected[i]].picture}${solved?'':' ×'}</button>`)}</div>`;
 if(isDial)area.innerHTML=`<div class="clock-panel">${['Godzina','Minuty'].map((l,i)=>`<div><small>${l}</small><div class="ring"><button aria-label="${l}: odejmij" data-time="${i}" data-change="-1">−</button><b>${String(dialValue[i]).padStart(2,'0')}</b><button aria-label="${l}: dodaj" data-time="${i}" data-change="1">+</button></div></div>`).join('')}</div>`;
 else if(isWeather)area.innerHTML=`<div class="options sky-choices">${markers.sky.map((_,i)=>b(i)).join('')}</div><div class="options heat">${b(6)+b(7)}</div>`;
 else area.innerHTML=slots+`<div class="options ${isBuild?'chunks':''} ${q.cat==='place'?'town':''}">${tiles.map((_,i)=>b(i)).join('')}</div>`;
 const done=document.querySelector('#submit');
 done.disabled=!solved&&!isDial&&values.length!==q.answer.length;
 if(solved){area.querySelectorAll('button').forEach(b=>b.disabled=true);return;}
 area.querySelectorAll('[data-pick]').forEach(el=>el.onclick=()=>{
   const i=+el.dataset.pick;
   if(values.includes(i))values=values.filter(x=>x!==i);
   else if(isWeather){
     values=values.filter(j=>(j<6)!==(i<6));values.push(i);values.sort((a,b)=>a-b);
   }else if(values.length<q.answer.length)values.push(i);
   else if(q.answer.length===1)values=[i];
   else return msg('Zdejmij wybrany element, dotykając go ponownie.','help');
   msg('');paint();
 });
 area.querySelectorAll('[data-remove]').forEach(el=>el.onclick=()=>{values.splice(+el.dataset.remove,1);msg('');paint();});
 area.querySelectorAll('[data-time]').forEach(el=>el.onclick=()=>{
   const idx=+el.dataset.time;
   if(idx===0)dialValue[0]=(dialValue[0]+Number(el.dataset.change)+11)%12+1;
   else dialValue[1]=30-dialValue[1];
   msg('');paint();
 });
 if(current?.pick!==undefined)area.querySelector('[data-pick="'+current.pick+'"]')?.focus({preventScroll:true});
 if(current?.time!==undefined)area.querySelector('[data-time="'+current.time+'"][data-change="'+current.change+'"]')?.focus({preventScroll:true});
}
function check(){
 if(solved)return advance();
 const ans=q.kind==='dial'?dialValue:picked();
 const bad=q.answer.findIndex((a,i)=>a!==ans[i]);
 if(bad!==-1){
   flag();
   const why=q.kind==='dial'?(bad===0?'Sprawdź krótką wskazówkę. ':'Sprawdź długą wskazówkę. '):q.kind==='weather'?(bad===0?'Niebo jeszcze nie pasuje. ':'Zmień temperaturę. '):`Zobacz miejsce ${bad+1}. `;
   if(q.kind!=='dial'&&q.kind!=='weather'){values=values.slice(0,bad);paint();}
   msg(why+q.tip,'help');
   document.querySelector('#feedback').scrollIntoView({block:'nearest'});
   return;
 }
 solved=true;
 const id=run.queue[run.at];
 if(wrong&&run.at<unit.list.length&&!run.review.includes(id)){run.review.push(id);run.queue.push(id);}
 run.at++;run.needsHelp=false;
 const last=run.at>=run.queue.length;
 if(last){
   if(!isDone(route))progress.done.push(String(route));
   delete progress.routes[route];
 }
 persist();paint();
 const b=document.querySelector('#submit');
 b.textContent=last?'Odbierz znaczek →':run.at===unit.list.length?'Listy do powtórki →':'Następny list →';
 document.querySelector('#hint').hidden=true;
 document.querySelector('.meter div').style.width=100*run.at/run.queue.length+'%';
 document.querySelector('#voice').hidden=false;
 transcript=true;document.querySelector('#voice').textContent=q.voice;
 document.querySelector('#show').textContent='Ukryj';
 msg(!last&&run.at===unit.list.length?'Wszystkie listy dostarczone! Jeszcze raz przećwicz te, przy których była potrzebna pomoc.':(wrong&&run.at<=unit.list.length?'Udało się! Wrócimy do tego listu po dostawie.':'List doręczony! '+q.tip),'yes');
 document.querySelector('#feedback').scrollIntoView({block:'nearest'});
 b.focus({preventScroll:true});
}
function advance(){
 if(run.at<run.queue.length)return play();
 stopAudio();bar();
 const count=unit.list.length,first=count-run.review.length;
 app.innerHTML=`<section class="feature finish"><div class="picture">${atlas('',[],'',{},'finish')}</div>
 <div class="intro"><div class="stamp" style="--tint:${unit.tint}">${unit.icon}</div>
 <h1>Znaczek zdobyty!</h1><p>${unit.win}</p>
 <p class="result">Doręczone listy: <b>${count} z ${count}</b><br>Bez błędu i podpowiedzi: <b>${first}</b><br>Listy z dodatkową próbą: <b>${run.review.length}</b></p>
 <button class="primary" id="home">Wybierz wyspę →</button> <button class="text-btn" id="again">Powtórz</button></div></section>`;
 document.querySelector('#home').onclick=showMap;
 document.querySelector('#again').onclick=()=>start(route);
 focusPage();
}
window.addEventListener('pagehide',stopAudio);
persist();
showMap();

