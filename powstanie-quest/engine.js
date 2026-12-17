import {chapters, game} from './quests.js';
const $=id=>document.getElementById(id);
const dbKey='timur.archiwum1863.quest.v1';
const chapterByID=new Map(chapters.map(c=>[c.id,c]));
const prefersQuiet=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=i=>String(i+1).padStart(2,'0');
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function node(type,attrs={},...children){
 const elem=document.createElement(type);
 for(const [k,v] of Object.entries(attrs)){
  if(v!=null)elem.setAttribute(k,String(v));
 }
 elem.append(...children);return elem;
}
const button=(txt,attrs={},fn)=>{const a=node('button',{type:'button',...attrs},txt);a.addEventListener('click',fn);return a;};
const para=(txt,c)=>node('p',c?{class:c}:{},txt);
const blank=()=>({room:chapters[0].id,clues:{},done:[]});
function restore(){
 let data={};try{data=JSON.parse(localStorage.getItem(dbKey)||'{}')||{};}catch{}
 const fresh=blank();
 // Validate rather than trusting old or edited saves.
 for(const c of chapters){
  const found=Array.isArray(data.clues?.[c.id])?data.clues[c.id]:[];
  fresh.clues[c.id]=c.clues.filter(k=>found.includes(k.id)).map(k=>k.id);
  if(Array.isArray(data.done)&&data.done.includes(c.id)&&fresh.clues[c.id].length===c.clues.length)fresh.done.push(c.id);else break;
 }
 if(chapterByID.has(data.room)&&chapters.indexOf(chapterByID.get(data.room))<=fresh.done.length)fresh.room=data.room;
 return fresh;
}
let state=restore();
function persist(){
 try{localStorage.setItem(dbKey,JSON.stringify(state));}catch{/* Game still works with blocked storage. */}
}
const stage=$('stage'),hero=$('hero'),dialog=$('dialog'),marks=$('marks'),dialogTitle=$('dialog-title'),paper=$('dialog-content'),spot=$('spot');
const found=()=>state.clues[state.room]??[];
const room=()=>chapterByID.get(state.room);
const solved=()=>state.done.includes(state.room);
const finished=()=>chapters.every(c=>state.done.includes(c.id));
const ready=()=>found().length===room().clues.length;
const announce=txt=>{$('announcements').textContent=txt;};
const dirs={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]};
const keys={ArrowUp:'up',ArrowLeft:'left',ArrowDown:'down',ArrowRight:'right',w:'up',a:'left',s:'down',d:'right'};
let x=15,y=84,look=1,goal=null,held=new Set(),raf=0,prev=0,clueNear=-1,beacons=[],returnFocus=null;
const around=c=>({x:c.x,y:clamp(c.y+9,62,90)});
function auditNear(){
 let idx=-1,best=8.5;
 room().clues.forEach((c,i)=>{
  const t=around(c),d=Math.hypot(x-t.x,(y-t.y)*.65);
  if(d<best){idx=i;best=d;}
 });
 if(idx!==clueNear){
  beacons.forEach((b,i)=>b.classList.toggle('near',i===idx));
  $('interact').disabled=idx<0;
  clueNear=idx;
 }
}
function drawMoving(move){
 hero.style.left=x.toFixed(2)+'%';hero.style.top=y.toFixed(2)+'%';
 hero.style.setProperty('--look',look);
 hero.style.setProperty('--depth',(.84+(y-61)*.007).toFixed(3));
 hero.classList.toggle('walking',move&&!prefersQuiet.matches);
 auditNear();
}
const clickSpot=(gx,gy)=>{spot.style.left=gx+'%';spot.style.top=gy+'%';spot.hidden=false;};
function stop(){
 held.clear();goal=null;spot.hidden=true;
 if(raf)cancelAnimationFrame(raf);
 raf=0;prev=0;drawMoving(false);
}
function tick(t){
 raf=0;
 if(dialog.open){stop();return;}
 const dt=prev?Math.min(.045,(t-prev)/1000):1/60;prev=t;
 let a=0,b=0,speed=46;
 for(const d of held){a+=dirs[d][0];b+=dirs[d][1]*(640/420);}
 if(held.size&&!(a||b)){drawMoving(false);prev=0;return;}
 if(held.size){goal=null;spot.hidden=true;}
 if(goal){a=goal.x-x;b=goal.y-y;speed=47;}
 const hyp=Math.hypot(a,b*.78);
 if(a>.08)look=1;
 if(a<-.08)look=-1;
 if(goal&&hyp<=speed*dt){
  const g=goal;x=g.x;y=g.y;goal=null;spot.hidden=true;prev=0;drawMoving(false);
  if(g.clue!=null)showClue(g.clue,g.from);
  return;
 }
 if(hyp>0){
  x=clamp(x+a/hyp*speed*dt,6,94);y=clamp(y+b/hyp*speed*dt,60,95);
  drawMoving(true);raf=requestAnimationFrame(tick);
 }else{prev=0;drawMoving(false);}
}
function begin(){if(!raf){prev=0;raf=requestAnimationFrame(tick);}}
function walk(gx,gy,clue=null,from=null){
 held.clear();gx=clamp(gx,6,94);gy=clamp(gy,60,95);
 if(prefersQuiet.matches){
  if(gx<x)look=-1;if(gx>x)look=1;x=gx;y=gy;drawMoving(false);
  if(clue!=null)showClue(clue,from);
  return;
 }
 goal={x:gx,y:gy,clue,from};if(clue==null)clickSpot(gx,gy);else spot.hidden=true;
 begin();
}
function inspect(i,from){
 const a=around(room().clues[i]);walk(a.x,a.y,i,from??beacons[i]);
}
function nudge(dir){
 const [dx,dy]=dirs[dir];goal=null;spot.hidden=true;
 if(dx)look=dx;x=clamp(x+dx*4,6,94);y=clamp(y+dy*5.2,60,95);drawMoving(false);
}
function navShort(c){return c.eyebrow?.split('·').pop()?.trim()||c.title;}
function status(){
 const c=room(),i=chapters.indexOf(c),n=found().length,total=c.clues.length,bDone=solved(),allDone=finished();
 $('scene-label').textContent=navShort(c).toLocaleUpperCase('pl');
 $('scene-counter').textContent='Ślady '+n+' / '+total;
 $('part').textContent=c.eyebrow;
 $('room-title').textContent=c.title;
 $('room-copy').textContent=bDone?c.done:c.description;
 $('progress').textContent=bDone?'Karta: '+c.reward:'Ślady '+n+' z '+total;
 $('puzzle').hidden=bDone;
 $('puzzle').disabled=n<total;
 $('puzzle').textContent=n<total?'Ułóż dowody · '+n+'/'+total:'Ułóż dowody →';
 $('next-room').hidden=!bDone;
 $('next-room').textContent=i===chapters.length-1?'Otwórz wystawę →':'Następny pokój →';
 if(allDone&&i===chapters.length-1)$('room-title').textContent='Wystawa jest gotowa';
 beacons.forEach((b,j)=>{
  const clue=c.clues[j],read=found().includes(clue.id);
  b.classList.toggle('read',read);b.firstElementChild.textContent=read?'✓':j+1;
  b.setAttribute('aria-label','Ślad '+(j+1)+': '+clue.title+(read?' (odczytany)':''));
 });
 const old=[...$('rooms').children];
 chapters.forEach((c2,j)=>{
  const b=old[j];b.disabled=j>state.done.length;b.classList.toggle('done',state.done.includes(c2.id));
  b.firstElementChild.textContent=state.done.includes(c2.id)?'✓':fmt(j);
  if(i===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
}
function switchRoom(id,focus=true){
 const next=chapterByID.get(id);if(!next||chapters.indexOf(next)>state.done.length)return;
 stop();state.room=id;persist();
 const art=$('scene-art');art.hidden=false;art.src=next.art;
 marks.replaceChildren();beacons=next.clues.map((c,i)=>{
  const n=button('',{class:'beacon','data-clue':c.id},()=>inspect(i,n));
  n.style.left=c.x+'%';n.style.top=c.y+'%';n.append(node('span',{'aria-hidden':'true'},i+1));marks.append(n);return n;
 });
 x=15;y=84;look=1;clueNear=-2;drawMoving(false);status();
 if(focus){stage.focus({preventScroll:true});announce('Pokój: '+navShort(next)+'. '+(solved()?'Karta jest gotowa.':'Znajdź wszystkie ślady.'));}
}
$('scene-art').addEventListener('error',()=>{$('scene-art').hidden=true;});
function showPaper(kicker,title,from){
 if(dialog.open)return false;
 stop();returnFocus=from instanceof HTMLElement?from:document.activeElement;
 $('dialog-kicker').textContent=kicker;dialogTitle.textContent=title;paper.replaceChildren();
 return true;
}
function present(){
 dialog.showModal();dialogTitle.focus({preventScroll:true});
}
function showClue(i,from){
 const c=room().clues[i];
 if(!showPaper('Ślad '+(i+1)+' z '+room().clues.length,c.title,from))return;
 const prev=found();
 if(!prev.includes(c.id)){state.clues[state.room]=[...prev,c.id];persist();status();}
 paper.append(para(c.copy));
 if(c.source)paper.append(para(c.source,'source'));
 const buttons=node('div',{class:'modal-actions'},button('Wróć do pokoju',{class:'button-light'},()=>dialog.close()));
 if(ready()&&!solved())buttons.append(button('Ułóż dowody →',{class:'button-gold'},()=>{
  // Defer creating the next modal until the close event restores focus.
  dialog.addEventListener('close',()=>showPuzzle(),{once:true});dialog.close();
 }));
 paper.append(buttons);present();
}
function showJournal(){
 if(!showPaper('Karty i ślady','Notatnik',$('journal')))return;
 const wrap=node('div',{});let any=false;
 chapters.forEach(c=>{
  const got=c.clues.filter(k=>state.clues[c.id]?.includes(k.id));
  if(!got.length)return;any=true;
  const list=node('ol',{class:'note-list'},...got.map(k=>node('li',{},node('strong',{},k.title),para(k.copy))));
  wrap.append(node('section',{class:'notebook-chapter'},node('h3',{},navShort(c)),list));
 });
 paper.append(any?wrap:para('Nie masz jeszcze śladów. Podejdź do oznaczonego przedmiotu w pokoju.'));
 paper.append(node('div',{class:'modal-actions'},button('Wróć do gry',{class:'button-light'},()=>dialog.close())));present();
}
function buildMap(options,fn){
 const map=node('div',{class:'map-sketch','aria-label':'Schemat położenia ziem, nie mapa granic'});
 // This is a simplified positional diagram, not a reconstruction of political boundaries.
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 480 192" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#947e56" stroke-opacity=".33"/></pattern></defs><rect width="480" height="192" fill="#eadcb7"/><path d="M0 0H218L197 19 161 17 111 42 79 41 22 58 0 52Z" fill="#a2b9ae"/><rect width="480" height="192" fill="url(#grid)"/><path d="M81 93 124 117 174 106 223 122 285 103 330 96 347 111 408 115M218 33l20 32-16 32 30 47-5 38M323 33l18 42 37 25 6 36 37 19" fill="none" stroke="#6b988f" stroke-width="2.8" opacity=".8"/><path d="M21 172l29-51 8 15 13-21 27 43 23-22 16 24M339 148l19-30 20 24 11-13 18 21 21-19 18 31" fill="none" stroke="#af9270" stroke-width="2"/><path d="M438 30V57M425 44h26M438 28l-5 8h10z" fill="#775f3f" stroke="#775f3f" stroke-width="1.5"/></svg>';
 map.insertAdjacentHTML('beforeend',svg);
 options.forEach((a,i)=>{
  const b=button(String(i+1),{class:'map-point','data-map-option':a.id,'aria-label':a.label},()=>fn(a.id));
  b.style.left=a.x+'%';b.style.top=a.y+'%';map.append(b);
 });
 return map;
}
function showPuzzle(){
 if(!ready()||solved())return;
 const c=room(),p=c.puzzle,n=p.solution.length,isMap=p.kind==='map';
 const optionById=new Map(p.options.map(a=>[a.id,a]));
 if(!showPaper('Mechanizm · '+navShort(c),c.title,$('puzzle')))return;
 paper.append(para(p.prompt));
 const selects=Array(n).fill(null);let cursor=0,outcome=false;
 const help=para(isMap?'Wybierz znaczniki na schemacie lub ich nazwy pod nim. Możesz je odznaczać.':'Wybierz pole, a potem kartonik. Możesz poprawiać pojedyncze pola.','puzzle-help');
 const space=node('div',{class:'puzzle-area'});
 const slotGrid=node('div',{class:'slots','aria-label':'Pola z dowodami'});
 const optionGrid=node('div',{class:'options'+(p.kind==='sequence'?' one':''),'aria-label':isMap?'Legenda schematu':'Kartoteka'});
 const feedback=node('div',{id:'feedback',role:'status',hidden:true});
 const validate=button(isMap?'Sprawdź znaczniki':'Sprawdź układ',{id:'verify',class:'button-gold'},verify);
 const clear=button('Wyczyść wybór',{id:'clear-choice',class:'button-light'},()=>{
  selects.fill(null);cursor=0;feedback.hidden=true;paint();
 });
 const buttons=node('div',{class:'modal-actions'},validate,clear);
 const slots=isMap?[]:selects.map((_,i)=>{
  const b=button('',{class:'slot','data-slot':i},()=>{
   cursor=i;selects[i]=null;feedback.hidden=true;paint();
  });
  b.append(node('small',{},(i+1)+'. '+(p.slots?.[i]||'Pole')),node('span',{},''));slotGrid.append(b);return b;
 });
 const opts=p.options.map((a,i)=>{
  const b=button((isMap?(i+1)+'. ':'')+a.label,{class:'choice','data-option':a.id},()=>pick(a.id));
  optionGrid.append(b);return b;
 });
 const map=isMap?buildMap(p.options,pick):null;
 if(map)space.append(map);else space.append(slotGrid);
 space.append(help,optionGrid);
 const evidence=node('details',{class:'check-card'},node('summary',{},'Odczytaj zebrane ślady'),node('ol',{class:'note-list'},...c.clues.map(k=>node('li',{},node('strong',{},k.title),para(k.copy)))));
 function paint(){
  opts.forEach((b,i)=>b.setAttribute('aria-pressed',selects.includes(p.options[i].id)?'true':'false'));
  if(map){map.querySelectorAll('.map-point').forEach(b=>b.setAttribute('aria-pressed',selects.includes(b.dataset.mapOption)?'true':'false'));}
  slots.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===cursor));b.classList.toggle('filled',Boolean(selects[i]));
   b.lastElementChild.textContent=optionById.get(selects[i])?.label||'Wybierz kartonik';
  });
  validate.disabled=selects.some(x=>x==null);clear.disabled=selects.every(x=>x==null);
 }
 function pick(id){
  if(outcome)return;
  const here=selects.indexOf(id);
  if(here>=0){selects[here]=null;cursor=here;}
  else if(isMap){
   const free=selects.indexOf(null);
   if(free<0){feedback.textContent='Masz już '+n+' znaczniki. Najpierw odznacz jeden z nich.';feedback.hidden=false;return;}
   selects[free]=id;
  }else{
   if(cursor<0){feedback.textContent='Wybierz pole u góry, aby wymienić kartonik.';feedback.hidden=false;return;}
   selects[cursor]=id;cursor=selects.findIndex((v,i)=>v==null&&i>cursor);
   if(cursor<0)cursor=selects.indexOf(null);
  }
  feedback.hidden=true;paint();
 }
 function verify(){
  if(outcome||selects.some(x=>x==null))return;
  const correct=isMap?p.solution.every(x=>selects.includes(x)):p.solution.every((x,i)=>x===selects[i]);
  if(!correct){
   feedback.replaceChildren(para(p.failure||'Mechanizm się nie otworzył.'),para('Wskazówka: '+p.hint));feedback.hidden=false;
   // Show the written feedback even when checking on a small screen.
   feedback.setAttribute('tabindex','-1');feedback.focus();return;
  }
  outcome=true;state.done.push(c.id);persist();status();
  $('dialog-kicker').textContent='Karta odzyskana';
  dialogTitle.textContent=c.reward;
  paper.replaceChildren(para(p.success),para(c.done,'source'),node('div',{class:'modal-actions'},
   button('Wróć do pokoju',{class:'button-light'},()=>dialog.close()),
   button(chapters.at(-1)===c?'Otwórz wystawę →':'Następny pokój →',{class:'button-gold','data-next':'true'},()=>{
    dialog.addEventListener('close',forward,{once:true});dialog.close();
   })));
  returnFocus=$('next-room');dialogTitle.focus();
 }
 paper.append(space,buttons,feedback,evidence);paint();present();
}
function showEnding(){
 if(!finished()||!showPaper('3 z 3 kart odzyskane','Wystawa otwarta',$('next-room')))return;
 paper.append(para(game.finale));
 if(game.oralCheck){
  const box=node('details',{class:'check-card'},node('summary',{},'Próba przewodnika · dla chętnych'),para(game.oralCheck.prompt),para(game.oralCheck.answer,'source'));
  paper.append(box);
 }
 if(game.sources?.length){
  paper.append(node('details',{class:'check-card'},node('summary',{},'Źródła i materiały'),node('ul',{class:'source-links'},...game.sources.map(a=>node('li',{},node('a',{href:a.url,target:'_blank',rel:'noopener'},a.label+' →'))))));
 }
 paper.append(node('div',{class:'modal-actions'},node('a',{href:'../powstanie-gra/',class:'button-light'},'Wróć do przewodnika'),button('Wróć do wystawy',{class:'button-gold'},()=>dialog.close())));
 present();
}
function forward(){
 const c=room(),next=chapters[chapters.indexOf(c)+1];
 if(!solved())return;
 if(next)switchRoom(next.id);
 else showEnding();
}
function restart(){
 if(!showPaper('Archiwum 1863','Zacząć tę grę od nowa?',$('restart')))return;
 paper.append(para('Znikną tylko ślady i karty w tej przygodzie. Wyniki innych lekcji zostaną.'));
 paper.append(node('div',{class:'modal-actions'},button('Anuluj',{class:'button-light'},()=>dialog.close()),button('Tak, zacznij od nowa',{class:'button-gold'},()=>{
  state=blank();persist();
  dialog.addEventListener('close',()=>switchRoom(chapters[0].id),{once:true});
  dialog.close();
 })));present();
}
for(const [i,c] of chapters.entries()){
 const b=button('',{class:'room-tab'},()=>switchRoom(c.id));
 b.append(node('span',{'aria-hidden':'true'},fmt(i)),node('span',{class:'place'},navShort(c)));$('rooms').append(b);
}
$('journal').disabled=false;
$('journal').setAttribute('aria-label','Notatnik');
$('journal').addEventListener('click',showJournal);
$('puzzle').addEventListener('click',showPuzzle);
$('next-room').addEventListener('click',forward);
$('restart').hidden=false;$('restart').addEventListener('click',restart);
$('interact').addEventListener('click',()=>{if(clueNear>=0)inspect(clueNear,$('interact'));});
$('dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{
 const target=returnFocus;
 returnFocus=null;
 if(target?.isConnected&&!target.hidden&&!target.disabled)target.focus({preventScroll:true});
 else stage.focus({preventScroll:true});
});
stage.addEventListener('click',e=>{
 if(e.target.closest('button')||e.detail===0)return;
 stage.focus({preventScroll:true});
 const r=stage.getBoundingClientRect();const ptX=(e.clientX-r.left)/r.width*100,ptY=(e.clientY-r.top)/r.height*100;
 walk(ptX,ptY);
});
for(const control of document.querySelectorAll('[data-dir]')){
 const d=control.dataset.dir;
 control.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  control.setPointerCapture?.(e.pointerId);
  goal=null;spot.hidden=true;nudge(d);
  if(!prefersQuiet.matches){held.add(d);begin();}
 });
 const end=()=>held.delete(d);
 for(const event of ['pointerup','pointercancel','lostpointercapture'])control.addEventListener(event,end);
 control.addEventListener('click',e=>{if(e.detail===0)nudge(d);});
}
document.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 const onStage=e.target===stage||e.target.closest?.('[data-dir]');
 if(onStage&&e.target===stage&&(e.key==='Enter'||e.key===' ')){
  e.preventDefault();if(!e.repeat&&clueNear>=0)inspect(clueNear,stage);return;
 }
 if(e.key==='Escape'&&(goal||held.size)){stop();return;}
 const d=keys[e.key.length===1?e.key.toLowerCase():e.key];
 if(!d||!onStage)return;
 e.preventDefault();
 if(prefersQuiet.matches){nudge(d);return;}
 held.add(d);goal=null;spot.hidden=true;begin();
});
document.addEventListener('keyup',e=>{
 const d=keys[e.key.length===1?e.key.toLowerCase():e.key];if(d)held.delete(d);
});
window.addEventListener('blur',stop);
prefersQuiet.addEventListener?.('change',()=>{if(prefersQuiet.matches)stop();});
$('play').hidden=$('rooms').hidden=$('progress').hidden=false;
switchRoom(state.room,false);
if(!Object.values(state.clues).some(a=>a.length)){
 $('part').textContent='Tajemnica dwóch pieczęci';
 $('room-title').textContent='Odzyskaj trzy karty wystawy';
 $('room-copy').textContent='O świcie otwiera się wystawa. Przejdź przez drukarnię, kreślarnię i salę wystawy. Zbierz dowody, uruchom trzy mechanizmy i napraw podpisy. Nie ma odliczania.';
}

