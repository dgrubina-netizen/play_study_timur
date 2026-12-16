import * as T from './three.mjs';
import {createMoonpony} from './moonpony-3d.js';
const $=id=>document.getElementById(id);
const land=$('land'),motion=$('motion'),signs=$('signs'),links=[...document.querySelectorAll('#destinations a')];
const loc=[
 {name:'Czytanie',title:'Dom listów',copy:'Dostarcz list do Bullerbyn.',pin:'#a43c60',key:'nika.poczta.v1'},
 {name:'Angielski',title:'Balon Poli',copy:'Usłysz prognozę i odszukaj ubrania.',pin:'#48509d',key:'nika:sky:v1'},
 {name:'Zadania',title:'Tęczowy most',copy:'Pomóż króliczkom porównać trasy.',pin:'#734480',key:'nika.mission-math.rainbow.v1'},
 {name:'Liczenie',title:'Obserwatorium',copy:'Zapal matematyczne latarnie.',pin:'#1b6661',key:'nika.mathLab.v1'}
];
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const questKey='nika.dolina.trail.v1';
const saved=read(questKey);
const rounds=[
 {text:'3 + 2',options:[4,5,6],result:5,hint:'Masz 3 jabłka. Dołóż dwa, po jednym.'},
 {text:'8 + 7',options:[15,14,16],result:15,hint:'Do 8 dodaj najpierw 2. Zostało 5 do dodania.'},
 {text:'14 − 6',options:[6,9,8],result:8,hint:'Odejmij 4, aby dojść do 10. Odejmij jeszcze 2.'},
 {text:'3 × 4',options:[7,12,16],result:12,hint:'Trzy grupy po cztery: 4 + 4 + 4.'},
 {text:'58 − 43',options:[15,11,25],result:15,hint:'Z 43 do 50 jest 7. A z 50 do 58? Dodaj oba skoki.'}
];
let round=Number.isInteger(saved.n)&&saved.n>=0&&saved.n<=rounds.length?saved.n:0;
const media=matchMedia('(prefers-reduced-motion: reduce)');
let motionOn=!media.matches&&read(questKey).quiet!==true;
let active=false, stalled=false, posterOnly=true;
const persist=()=>{try{localStorage.setItem(questKey,JSON.stringify({n:round,quiet:!motionOn}))}catch{}};
let renderer,scene,camera,pony,shadow,stage,boat,tube,wisp,friend,joy,script=[],fx=[],targets=[],pads=[],halfW,halfH,unitX,unitZ,zLimit,heroSize;
let time=0,then=0,lastDraw=0,lastClick=null,goal=null,held=null,jump=-1,wrong=-1,open=-1;
const keys=new Set();
const TAU=Math.PI*2, V=T.Vector3, tmp=new V(), aim=new V(), view=new V();
const angle=.736, sn=Math.sin(angle), cs=Math.cos(angle);
const flat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const tint=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
const UP=new V(0,1,0), ray=new T.Raycaster(), plane=new T.Plane(UP,0);
const ico=new T.IcosahedronGeometry(1,0),ball=new T.SphereGeometry(1,12,8), box=new T.BoxGeometry(1,1,1);
const forms = new Map();
// Bake the terrain and scenery into a few color-indexed meshes, not hundreds of draw calls.
function batch(parent,material=flat) {
 const p=[],n=[],c=[],i=[],m=new T.Matrix4(),normal=new T.Matrix3(),q=new T.Quaternion(),vec=new V(),color=new T.Color();
 function add(shape,x,y,z,sx,sy,sz,tone,rx=0,ry=0,rz=0){
  q.setFromEuler(new T.Euler(rx,ry,rz));
  m.compose(tmp.set(x,y,z),q,view.set(sx,sy,sz));normal.getNormalMatrix(m);color.set(tone);
  const a=shape.attributes.position,b=shape.attributes.normal,start=p.length/3,ix=shape.index;
  for(let j=0;j<a.count;j++){
   vec.fromBufferAttribute(a,j).applyMatrix4(m);p.push(vec.x,vec.y,vec.z);
   vec.fromBufferAttribute(b,j).applyNormalMatrix(normal);n.push(vec.x,vec.y,vec.z);
   c.push(color.r,color.g,color.b);
  }
  for(let j=0;j<(ix?.count??a.count);j++)i.push(start+(ix?ix.getX(j):j));
 }
 function end(){
  const g=new T.BufferGeometry();
  for(const [k,v] of [['position',p],['normal',n],['color',c]])g.setAttribute(k,new T.Float32BufferAttribute(v,3));
  g.setIndex(i);const o=new T.Mesh(g,material);parent.add(o);return o;
 }
 return {
  add,end,
  egg:(...a)=>add(ball,...a),rock:(...a)=>add(ico,...a),brick:(...a)=>add(box,...a),
  pillar:(x,y,z,top,bottom,h,tone,sides=12,rx=0,ry=0,rz=0)=>{
    const key=[top,bottom,sides].join('_');
    if(!forms.has(key))forms.set(key,new T.CylinderGeometry(top,bottom,1,sides));
    add(forms.get(key),x,y,z,1,h,1,tone,rx,ry,rz)
  },
  prism:(shape,depth,x,y,z,tone,rz=0)=>{
    const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:18});
    add(g,x,y,z,1,1,1,tone,0,0,rz);g.dispose();
  }
 };
}
function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
function ellipse(b,x,y,z,w,d,h,tone,under=1){
 const g=new T.CylinderGeometry(1,under,1,52);
 b.add(g,x,y,z,w,h,d,tone);g.dispose();
}
function starShape(r){
 const s=new T.Shape();
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5,t=r*(i%2?.56:1),x=Math.sin(a)*t,y=Math.cos(a)*t;
  if(i)s.lineTo(x,y);else s.moveTo(x,y);
 }
 s.closePath();return s;
}
function ribbon(b,coords,y,r,color){
 const curve=new T.CatmullRomCurve3(coords.map(([x,z])=>new V(x,y,z)),false);
 const p=[],idx=[];
 for(let j=0;j<=48;j++){
   const k=j/48,v=curve.getPoint(k),u=curve.getTangent(k);
   p.push(v.x+u.z*r,y,v.z-u.x*r,v.x-u.z*r,y,v.z+u.x*r);
   if(j)idx.push(j*2-2,j*2,j*2-1,j*2-1,j*2,j*2+1);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();
 b.add(geo,0,0,0,1,1,1,color);geo.dispose();
}
function cloud(b,x,y,z,s=1){
 [[0,-.16,0,1.58,.44,1],[-.7,.06,0,.7,.53,.74],[0,.24,-.08,.8,.67,.87],[.73,0,.12,.62,.48,.68]].forEach(([a,t,c,w,h,d])=>b.egg(x+a*s,y+t*s,z+c*s,w*s,h*s,d*s,'#fff9fa'));
}
function plant(b,x,z,h,index){
 b.pillar(x,h*.22,z,.07,.095,h*.48,'#99576a',6);
 b.egg(x,.03,z,.37*h,.025,.27*h,'#58ae87');
 const tones=['#4ba988','#eb86aa','#599e91','#a1b850','#efaa69','#7cad63'];
 if(index%3===0){
   b.pillar(x,h*.52,z,.05,h*.34,h*.64,tones[index%6],8);
   b.pillar(x,h*.76,z,.012,h*.28,h*.52,'#71ca9c',8);
 }else{
   b.rock(x,h*.64,z,h*.42,h*.46,h*.36,tones[index%6]);
   b.rock(x-.13*h,h*.83,z+.025*h,.28*h,.25*h,.28*h,index%6===1?'#ffb0ca':'#bcdf7f');
 }
}
function library(g){
 const b=batch(g);
 b.brick(0,.63,0,1.84,1.26,1.44,'#ffd295');
 b.brick(0,.1,0,2,.2,1.55,'#d16770');
 const tri=new T.Shape();tri.moveTo(-.95,0);tri.lineTo(0,.78);tri.lineTo(.95,0);tri.closePath();b.prism(tri,.09,0,1.21,.66,'#ffecb4');
 for(const d of [-1,1]){
  b.brick(.55*d,1.56,0,1.53,.2,1.85,d===1?'#de5373':'#ec6a87',0,0,-.66*d);
  b.brick(.55*d,1.56,.94,1.53,.14,.08,'#fff2c7',0,0,-.66*d);
  b.brick(.59*d,.83,.76,.38,.45,.065,'#aa5064');
  b.brick(.59*d,.83,.81,.29,.35,.04,'#fff5b4');
  b.brick(.59*d,.83,.85,.04,.39,.04,'#c96973');
  b.brick(.59*d,.83,.85,.32,.045,.04,'#c96973');
 }
 b.brick(0,.4,.79,.53,.8,.1,'#744772');b.egg(0,.78,.79,.265,.26,.055,'#744772');
 b.egg(.13,.41,.88,.05,.05,.03,'#ffdf76');
 b.brick(.63,1.76,-.46,.31,.7,.31,'#ac5166');b.brick(.63,2.1,-.46,.41,.13,.41,'#ffe5bf');
 b.prism(starShape(.205),.07,0,1.45,.78,'#f78344');
 // Open book above the ridge.
 for(const d of [-1,1]) {
   b.brick(.31*d,2.2,0,.67,.51,.09,'#744772',0,0,.23*d);
   b.brick(.29*d,2.23,.07,.55,.41,.07,'#ffefd0',0,0,.23*d);
   for(let j=0;j<2;j++)b.brick(.28*d,2.17+j*.12,.12,.34,.036,.03,'#ce8664',0,0,.23*d);
 }
 b.end();
}
function balloon(g){
 const b=batch(g);
 b.pillar(0,.15,0,.76,.93,.3,'#ba695d');
 b.pillar(0,.33,0,.8,.8,.095,'#fbdf9b');b.end();
 boat=group(g,0,.56,0);
 const a=batch(boat),cl=['#eb5281','#ffbc66','#fff0bc','#ee778a'];
 a.pillar(0,.23,0,.46,.39,.46,'#d4784a',10);a.pillar(0,.48,0,.51,.5,.1,'#fca858',10);
 for(let j=0;j<4;j++){
  const m=j*Math.PI/2+.75;
  a.pillar(Math.sin(m)*.43,.88,Math.cos(m)*.43,.026,.026,.85,'#955367',6);
 }
 a.pillar(0,1.11,0,.61,.41,.21,'#ad5770',12);
 for(let j=0;j<12;j++){
  const m=j*TAU/12;
  a.egg(Math.sin(m)*.54,1.86,Math.cos(m)*.54,.304,.92,.384,cl[j%4],0,m);
 }
 a.pillar(0,2.74,0,.18,.31,.13,'#ffe6ad',12);a.egg(0,2.86,0,.15,.13,.15,'#ed5f6e');
 a.brick(0,.27,.464,.42,.25,.06,'#fff1c1');
 for(const d of [-1,1])a.brick(d*.09,.3,.51,.24,.026,.03,'#bd6780',0,0,.49*d);
 a.end();
}
function bridge(g){
 const b=batch(g);
 for(const d of [-1,1])cloud(b,1.04*d,.29,.05,.54);
 ['#ef557d','#ff9e56','#ffe253','#77d09a','#5ec1dd','#9d77d1'].forEach((col,i)=>{
  const radius=1.38-i*.13,shape=new T.Shape();
  shape.absarc(0,0,radius,0,Math.PI,false);
  shape.absarc(0,0,radius-.132,Math.PI,0,true);shape.closePath();
  b.prism(shape,.39,0,.22,-.32,col);
 });
 for(let i=0;i<3;i++)b.brick(0,.04+i*.072,.9-i*.33,1.35,.15,.39,['#f2a366','#ffca78','#ffd996'][i]);
 b.prism(starShape(.33),.17,0,1.6,.09,'#ffc540');b.end();
}
function tower(g){
 const b=batch(g);
 b.pillar(0,.57,0,.92,1,1.14,'#ffe7c0',18);
 for(let j=-2;j<=2;j++){
  let t=j*.55,x=Math.sin(t),z=Math.cos(t);
  b.brick(x*.97,.59,z*.97,.26,.49,.09,'#734783',0,t);
  b.brick(x*1.02,.59,z*1.02,.16,.37,.056,'#ffc96b',0,t);
 }
 b.pillar(0,.12,0,1.03,1.08,.24,'#8e669f',18);
 b.egg(0,1.14,0,.95,.81,.95,'#5797d6');b.pillar(0,1.08,0,1.05,1.05,.17,'#614a91',18);
 b.pillar(0,1.2,0,1.02,1.02,.06,'#fcc783',18);b.end();
 tube=group(g,0,1.74,0);
 const t=batch(tube);
 t.pillar(.46,.29,0,.23,.17,1.4,'#61548e',12,0,0,-.96);
 t.pillar(.94,.63,0,.28,.28,.19,'#ffbf6b',12,0,0,-.96);
 t.pillar(1.03,.69,0,.215,.215,.06,'#86e2ef',12,0,0,-.96);
 t.end();
}

function assemble() {
 if(stage){
   scene.remove(stage);stage.traverse(o=>{if(o.geometry)o.geometry.dispose()});
 }
 stage=group(scene);pads=[];targets=[];script=[];fx=[];
 const b=batch(stage),f=batch(stage,tint);
 let seed=3391;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const a=unitX,w=unitZ;
 const radius=a+2.55,deep=w+2.3;
 // Cliffs, a mossy lip, and gently terraced lawns.
 ellipse(b,0,-1.23,0,radius-.32,deep-.32,1.98,'#a16fad',.79);
 ellipse(b,0,-.55,0,radius-.08,deep-.08,.68,'#cf8f93',.96);
 ellipse(b,0,-.22,0,radius,deep,.43,'#58af88',.99);
 ellipse(b,0,-.061,0,radius-.07,deep-.07,.122,'#91d580');
 for(let i=0;i<42;i++){
  const t=i/42*TAU,x=Math.cos(t)*(radius-.48),z=Math.sin(t)*(deep-.48),scale=.7+rand()*.45;
  b.rock(x,-1.12,z,.79*scale,.65+rand()*.59,.73*scale,['#94658b','#ba7891','#986e99','#c47c93'][i%4]);
  b.rock(x,-.29,z,.63+rand()*.39,.22+rand()*.07,.83,'#62b98d');
 }
 const sx=a*.76,sz=w*.75;
 const roads=[
  [[-a,-w],[-sx,-sz],[-sx*.91,.42],[-sx,sz],[-a,w]],
  [[a,-w],[sx,-sz],[sx*.91,.42],[sx,sz],[a,w]],
  [[-sx,-sz],[0,-sz-.15],[sx,-sz]],
  [[-sx,sz],[0,sz+.16],[sx,sz]],
  [[-sx,.46],[0,.43],[sx,.46]],
  [[0,-sz],[0,.43],[0,sz+.14]]
 ];
 roads.forEach((lane,i)=>{
   ribbon(b,lane,.009+i*.001,.51,'#e1b076');
   ribbon(b,lane,.017+i*.001,.43,'#ffda92');
 });
 b.pillar(0,.026,.43,1,1,.042,'#f3c87e',22);
 b.pillar(0,.034,.43,.84,.84,.04,'#ffe7aa',22);
 // Distinct landmarks double as entrances to the four existing games.
 [library,balloon,bridge,tower].forEach((fn,i)=>{
   const d=i%2===0?-1:1,far=i<2,x=d*a,z=(far?-1:1)*w;
   b.pillar(x,.01,z,1.36,1.36,.097,'#70bc82',24);
   b.pillar(x,.07,z,1.18,1.18,.06,'#ffda97',24);
   const g=group(stage,x,.1,z);g.rotation.y=-d*.19;
   g.scale.setScalar(Math.min(1.05,Math.max(.82,(halfH-.43-sn*w)/2.54)));
   fn(g);
   pads.push({x,z,approach:new V(d*(a-1.42),0,z+(far?.46:-.29)),button:signs.children[i]});
 });
 for(let i=0;i<31;i++){
   const t=i/31*TAU,x=Math.cos(t)*(radius-1.01),z=Math.sin(t)*(deep-1.01);
   if(Math.abs(Math.abs(x)-a)<1.36&&Math.abs(Math.abs(z)-w)<1.36)continue;
   if(z<w-.87&&Math.abs(x)>1.1)plant(b,x,z,1.16+rand()*.94,i);
   else b.rock(x,.17,z,.57,.45,.44,i%3?'#5bb884':'#7ac581');
 }
 for(let i=0;i<126;i++){
   const x=(rand()-.5)*2*(radius-.55),z=(rand()-.5)*2*(deep-.5);
   if((x/(radius-.4))**2+(z/(deep-.4))**2>1||Math.abs(x)<.66||Math.abs(z-.42)<.68||Math.abs(Math.abs(z)-sz)<.65||Math.abs(Math.abs(x)-sx)<.7||pads.some(p=>Math.hypot(p.x-x,p.z-z)<1.48))continue;
   const shade=rand()>.5?'#5db88c':'#80c55b';
   b.rock(x,.066,z,.22,.11,.15,shade);
   if(i%3===0){
    b.pillar(x,.14,z,.047,.067,.25,'#fef5c0',6);
    b.egg(x,.251,z,.155,.099,.155,i%2?'#f57872':'#f59162');
    b.egg(x+.035,.341,z+.045,.045,.02,.036,'#fff4c2');
   }else{
    const col=['#fd8395','#fffcda','#ffc341','#fd9dc3'][i%4]; 
    for(let j=0;j<4;j++)b.rock(x+Math.cos(j*TAU/4)*.078,.17,z+Math.sin(j*TAU/4)*.078,.071,.068,.071,col);
    b.rock(x,.192,z,.055,.063,.055,'#fff29a');
   }
 }
 for(let i=0;i<18;i++){
   const t=i/18*TAU,sw=.57+rand()*1.07;
   cloud(f,Math.cos(t)*(radius+2.3),-2-rand()*1.9,Math.sin(t)*(deep+1.25),sw);
 }
 for(let i=0;i<10;i++){
   const t=TAU*(i+.33)/10,grp=group(stage,Math.cos(t)*(radius+1),-.6,Math.sin(t)*(deep+1));
   const puff=batch(grp,tint);
   cloud(puff,0,0,0,.4+rand()*.6);puff.end();script.push({g:grp,y:grp.position.y,x:grp.position.x,t});
 }
 // A smiling winged companion points to a new route after each catch.
 friend=group(stage,0,0,0);const h=batch(friend);
 h.egg(0,0,0,.32,.305,.32,'#f6a844');h.egg(0,-.04,.163,.25,.23,.24,'#fff4ce');
 h.pillar(0,.005,.483,.01,.093,.22,'#f37948',7,Math.PI/2);
 for(const d of [-1,1]){
  h.egg(.116*d,.066,.358,.034,.049,.03,'#3b2959');
  const wing=group(friend,.22*d,0,.01);wing.name=d===1?'right':'left';const u=batch(wing);
  u.egg(.154*d,0,0,.27,.078,.147,'#f48364');u.end();
 }
 h.end();
 b.end();f.end();
 for(let i=0;i<3;i++){
   const x=(i-1)*sx*.91,z=.47;
   const g=group(stage,x,0,z),base=batch(g);
   base.pillar(0,.077,0,.64,.65,.061,'#e4a46e',24);
   base.pillar(0,.121,0,.56,.58,.035,'#fff2bb',24);base.end();
   const token=group(g,0,1.14,0);token.rotation.x=-angle;
   const gem=batch(token,tint);
   gem.prism(starShape(.82),.12,0,0,-.06,'#d57c27');
   gem.prism(starShape(.754),.06,0,.028,.063,'#fff7ab');
   gem.prism(starShape(.66),.045,0,.03,.13,'#ffce40');
   gem.end();
   targets.push({x,z,g,token,button:signs.children[i+4]});
 }
 for(let i=0;i<17;i++){
   const g=group(stage);const fxGem=batch(g,tint);
   fxGem.prism(starShape(.143),.03,0,0,0,['#ffe46a','#ff7ba2','#fffcee','#97f9dc'][i%4]);fxGem.end();g.visible=false;
   fx.push({g,life:0});
 }
 joy=group(stage);const ring=batch(joy,tint);
 const hoop=new T.TorusGeometry(.35,.035,6,24);
 ring.add(hoop,0,0,0,1,1,1,'#fffddd',Math.PI/2);hoop.dispose();ring.end();joy.visible=false;
}
function cameraView(){
 const width=land.clientWidth,height=land.clientHeight;
 if(!width||!height)return;
 const aspect=width/height;
 const oldX=unitX||1,oldZ=unitZ||1;
 // Keep the entire walkable region and all four labels on screen in portrait.
 halfW=Math.max(5.85,Math.min(8.15,5.75+(aspect-.86)*2.1),5.03*aspect);
 halfH=halfW/aspect;
 unitX=Math.min(5.29,halfW-2.06);unitZ=Math.min(5.16,(halfH-2.75)/sn);
 zLimit=unitZ+.32;heroSize=halfW>7.5?1.34:1.35;
 camera.left=-halfW;camera.right=halfW;camera.top=halfH;camera.bottom=-halfH;
 camera.position.set(0,.3+sn*30,cs*30);camera.lookAt(0,.3,0);
 camera.updateProjectionMatrix();camera.updateMatrixWorld();
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
 renderer.setSize(width,height,false);
 if(stage){
   pony.group.position.x*=unitX/oldX;pony.group.position.z*=unitZ/oldZ;
   goal=null;held=null;keys.clear();
 }
 pony.group.scale.setScalar(heroSize);assemble();paintSigns();draw();
}
function spot(button,x,y,z){
 view.set(x,y,z).project(camera);
 const px=Math.round((view.x+1)*land.clientWidth*.5),py=Math.round((1-view.y)*land.clientHeight*.5);
 if(button._x!==px)button.style.left=px+'px';if(button._y!==py)button.style.top=py+'px';
 button._x=px;button._y=py;
}
function paintSigns(){
 pads.forEach((p,i)=>spot(p.button,p.x,0,p.z+(i<2?.83:1.04)));
 targets.forEach(t=>spot(t.button,t.x,1.18,t.z));
}
function draw(){
 if(!renderer||!stage||stalled)return;
 const u=pony.group.position;shadow.position.set(u.x,.158,u.z);shadow.scale.setScalar(heroSize*(1-u.y*.26));
 paintSigns();renderer.render(scene,camera);
}
function burst(x,y,z){
 if(!motionOn)return;
 fx.forEach((s,i)=>{
   s.g.position.set(x,y,z);s.g.visible=true;s.life=.7+i%4*.062;
   s.v=new V(Math.cos(2.4*i)*(1.2+i%4*.58),2.6+(i%5)*.51,Math.sin(2.4*i)*(1.6+i%3*.45));
 });
}
function display(){
 const here=open>=0,finished=round===rounds.length;
 $('open').hidden=$('hide').hidden=!here;
 $('tally').hidden=here||finished;
 $('new').hidden=!finished||here;
 $('tally').textContent='★ '+round+' / 5';
 if(here){
   $('mission').textContent='Przystanek '+(open+1)+' · '+loc[open].name;
   $('formula').textContent=loc[open].title;
   $('hint').textContent=loc[open].copy;
   $('open').href=links[open].href;
 } else if(finished) {
   $('mission').textContent='★ 5 / 5 · Cały gwiazdozbiór';
   $('formula').textContent='Brawo, Iskro!';
   $('hint').textContent='Odnaleźliście wszystkie gwiazdki! Odkryj cztery miejsca w dolinie.';
 } else {
   const q=rounds[round];
   $('mission').textContent=wrong>=0?'Spróbuj inaczej':'Gwiazdka '+(round+1)+' z 5';
   $('formula').textContent=q.text+' = ?';
   $('hint').textContent=wrong>=0?q.hint:'Wskaż gwiazdę z wynikiem. Iskra do niej pobiegnie!';
 }
 pads.forEach((p,i)=>{p.button.setAttribute('aria-pressed',String(i===open));});
 targets.forEach((t,i)=>{
   t.button.hidden=finished;t.g.visible=!finished;
   if(finished)return;
   const val=rounds[round].options[i];t.button.textContent=val;
   t.button.classList.toggle('miss',wrong===i);
   t.button.setAttribute('aria-label','Gwiazdka '+val);
 });
}
function speakStars(){
 const known=loc.map(({key},i)=>{
   const s=read(key);
   const v=[s.stamps,s.done,s.won,s.won][i];
   return i===2?Number(v)>0:Array.isArray(v)&&v.length>0;
 });
 known.forEach((v,i)=>{if(!pads[i])return;
    pads[i].button.classList.toggle('got',v);
    pads[i].button.setAttribute('aria-label',loc[i].name+(v?' · jest iskierka':'')+', pokaż wejście');
    links[i].querySelector('em').textContent=v?'★':'→';
 });
}
function gate(i){
 open=i;wrong=-1;display();
}
function resolve(i){
 if(round>=rounds.length||i<0)return;
 const q=rounds[round];
 wrong=-1;open=-1;
 if(q.options[i]!==q.result){
  wrong=i;display();return;
 }
 const o=targets[i];burst(o.x,1.05,o.z);jump=motionOn?0:-1;
 round++;persist();display();
 $('tally').classList.remove('zoom');
 if(motionOn){void $('tally').offsetWidth;$('tally').classList.add('zoom');}
 if(round<rounds.length){
   // Feedback is not modal; a new action can always supersede it.
   $('mission').textContent='Tak! '+q.text+' = '+q.result;
   $('hint').textContent='Teraz szukaj wyniku następnego działania.';
 }
}

function destination(x,z,type='',index=-1){
 if(!active)return;
 const u=pony.group.position;
 x=Math.max(-unitX-.34,Math.min(unitX+.34,x));z=Math.max(-zLimit,Math.min(zLimit,z));
 // Stop at the entrances rather than walking through a building.
 if(!type){
   const pad=pads.findIndex(p=>Math.hypot(p.x-x,p.z-z)<1.33);
   if(pad>=0)return visit(pad);
   const jewel=targets.findIndex(p=>p.g.visible&&Math.hypot(p.x-x,p.z-z)<.59);
   if(jewel>=0)return choose(jewel);
   if(open!==-1)gate(-1);
 }
 goal={x,z,type,index};
 joy.position.set(x,.17,z);joy.visible=!type;
 if(!motionOn||Math.hypot(x-u.x,z-u.z)<.03){u.set(x,0,z);arrive();draw()}
}
function visit(i){gate(i);const p=pads[i].approach;destination(p.x,p.z,'gate',i)}
function choose(i){
 if(round===rounds.length)return;gate(-1);
 const t=targets[i];destination(t.x,t.z+1.88,'catch',i);
}
function arrive(){
 const g=goal;goal=null;joy.visible=false;
 if(g.type==='catch')resolve(g.index);
 if(g.type==='gate')burst(g.x,1.3,g.z);
 if(g.type==='intro')jump=0;
 pony.group.rotation.y=(g.x<-.2?.88:-.88);
}
function point(e) {
 const b=land.getBoundingClientRect();
 ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},camera);
 if(!ray.ray.intersectPlane(plane,aim))return;
 const ix=pads.findIndex(p=>Math.abs(p.x-aim.x)<1.24&&aim.z-p.z<.87&&aim.z-p.z>(p===pads[1]?-3.2:-2.18));
 if(ix>=0){visit(ix);return}
 const j=targets.findIndex(t=>t.g.visible&&Math.hypot(t.x-aim.x,t.z-aim.z-t.token.position.y*cs/sn)<.88);
 if(j>=0){choose(j);return}
 destination(aim.x,aim.z);
}
function interact(){
 const u=pony.group.position;
 const p=pads.findIndex(p=>Math.hypot(p.approach.x-u.x,p.approach.z-u.z)<1.02);
 const t=targets.findIndex(t=>t.g.visible&&Math.hypot(t.x-u.x,t.z-u.z)<1.27);
 if(t>=0)choose(t);
 else if(p>=0)visit(p);
 else if(motionOn){jump=0;burst(u.x,.4,u.z)}
}
function tick(t){
 if(!active||stalled)return;
 requestAnimationFrame(tick);
 if(t-lastDraw<1000/43)return;
 const dt=Math.max(.001,Math.min(.075,then?(t-then)/1000:0));then=t;lastDraw=t;
 const u=pony.group.position;
 const dx=Number(keys.has('ArrowRight')||keys.has('d'))-Number(keys.has('ArrowLeft')||keys.has('a'));
 const dz=Number(keys.has('ArrowDown')||keys.has('s'))-Number(keys.has('ArrowUp')||keys.has('w'));
 const walking=Boolean(dx||dz);
 if(!motionOn&&!goal&&!walking)return;
 if(motionOn)time+=dt;
 let running=false;
 if(walking){
   goal=null;joy.visible=false;
   const sp=dt*4.8/Math.hypot(dx,dz),x=Math.max(-unitX-.18,Math.min(unitX+.18,u.x+dx*sp)),z=Math.max(-zLimit,Math.min(zLimit,u.z+dz*sp));
   const collided=pads.findIndex(p=>Math.hypot(p.x-x,p.z-z)<1.07);
   if(collided<0){u.x=x;u.z=z}
   if(collided>=0&&collided!==open)gate(collided);
   if(open>-1&&Math.hypot(pads[open].x-u.x,pads[open].z-u.z)>2.24)gate(-1);
   const ix=targets.findIndex(t=>t.g.visible&&Math.hypot(t.x-u.x,t.z-u.z)<.58);
   if(ix>=0&&ix!==lastClick){lastClick=ix;resolve(ix)}
   if(ix<0)lastClick=null;
   pony.group.rotation.y=Math.atan2(dx,dz);running=true;
 } else if(goal) {
   const a=goal.x-u.x,b=goal.z-u.z,len=Math.hypot(a,b),speed=5.7*dt;
   if(len<=speed||!motionOn){u.set(goal.x,0,goal.z);arrive()}
   else {u.x+=a*speed/len;u.z+=b*speed/len;pony.group.rotation.y=Math.atan2(a,b);running=true}
 }
 if(motionOn){
   if(jump>=0){jump+=dt/.67;if(jump>=1)jump=-1}
   u.y=jump<0?0:Math.sin(Math.PI*jump)*.8;
   pony.update(dt,{moving:running,jumping:jump>=0?jump:false});
   boat.position.y=.56+.11*Math.sin(time*1.35);boat.rotation.z=.052*Math.sin(time*1.45);
   tube.rotation.y=.19+.45*Math.sin(time*.72);
   joy.scale.setScalar(1+Math.sin(time*5)*.2);
   script.forEach(a=>{a.g.position.y=a.y+Math.sin(time*.62+a.t)*.17;a.g.position.x=a.x+Math.sin(time*.29+a.t)*.28});
   friend.position.set(u.x+1.45+.16*Math.cos(time*2.35),1.8+.17*Math.sin(time*4),u.z+.55+.19*Math.cos(time*2));
   friend.rotation.y=.51*Math.sin(time*1.7);
   friend.getObjectByName('left').rotation.z=Math.sin(time*18)*.82;
   friend.getObjectByName('right').rotation.z=-Math.sin(time*18)*.82;
   targets.forEach((v,j)=>{v.token.position.y=1.14+.047*Math.sin(time*2.8+j);v.token.rotation.z=.15*Math.sin(time*2.5+j)});
   fx.forEach(s=>{if(s.life<=0)return;s.life-=dt;s.g.visible=s.life>0;s.g.position.addScaledVector(s.v,dt);s.v.y-=dt*11;s.g.rotation.y+=dt*8;s.g.rotation.x=-angle;s.g.scale.setScalar(Math.max(0,Math.min(1,s.life*3)))});
 }else u.y=0;
 draw();
}
function updateMotion(){
 motion.textContent=motionOn?'Ruch: tak':'Ruch: nie';motion.setAttribute('aria-pressed',String(motionOn));
 if(!active)return;
 if(!motionOn){
   jump=-1;pony.group.position.y=0;
   fx.forEach(s=>{s.life=0;s.g.visible=false});
   if(goal){pony.group.position.set(goal.x,0,goal.z);arrive()}
 }
 friend.visible=motionOn;draw();
}
function fallback(msg){
 active=false;stalled=true;keys.clear();
 land.classList.remove('ready');signs.hidden=true;
 if(renderer)renderer.domElement.hidden=true;
 $('where').hidden=$('fallback').hidden=false;
 for(const n of ['new','open','hide','tally','motion','optin'])$(n).hidden=true;
 $('mission').textContent='Kraina obłoków · mapa 2D';
 $('formula').textContent='Wybierz przygodę';
 $('hint').textContent=msg;
 $('controls').textContent='Czytanie, angielski i matematyka są dostępne także w wersji 2D.';
}
function start(){
 if(active||stalled)return;
 try{
   renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
   renderer.setClearColor(0,0);
   const canvas=renderer.domElement;
   canvas.tabIndex=0;canvas.setAttribute('role','application');canvas.setAttribute('aria-label','Steruj Iskrą. Strzałki lub WASD: ruch. Spacja: skok lub zebranie bliskiej gwiazdki. Możesz też wybrać przyciski na mapie.');
   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback('Grafika 3D została zatrzymana. Odśwież stronę, by zagrać w 3D.')});
   scene=new T.Scene();camera=new T.OrthographicCamera(-1,1,1,-1,.1,80);
   scene.add(new T.HemisphereLight(0xfffaff,0xffdaca,1.83));
   const sun=new T.DirectionalLight(0xfff2d5,2.1);sun.position.set(-5,9,4);scene.add(sun);
   const rim=new T.DirectionalLight(0xffecf6,.87);rim.position.set(3,3,-6);scene.add(rim);
   pony=createMoonpony(T);scene.add(pony.group);
   pony.group.position.set(-.51,0,3.04);pony.group.rotation.y=.85;
   shadow=new T.Mesh(new T.CircleGeometry(.65,20),new T.MeshBasicMaterial({color:0x5d3c64,transparent:true,opacity:.2,depthWrite:false}));
   shadow.rotation.x=-Math.PI/2;scene.add(shadow);
   [...loc,{}, {}, {}].forEach((p,i)=>{
     const label=document.createElement('button');label.type='button';
     if(i<4){label.className='marker';label.style.setProperty('--pin',p.pin);const span=document.createElement('span');span.textContent=p.name;label.append(span);label.addEventListener('click',()=>visit(i))}
     else{label.className='gem';label.addEventListener('click',()=>choose(i-4))}
     signs.append(label);
   });
   land.insertBefore(canvas,signs);land.classList.add('ready');
   $('fallback').hidden=$('where').hidden=$('optin').hidden=true;motion.hidden=signs.hidden=false;
   active=true;
   cameraView();display();speakStars();updateMotion();
   if(motionOn){pony.group.position.set(-unitX+.96,0,unitZ*.67);destination(-.51,Math.min(3.2,unitZ*.85),'intro')}
   $('controls').textContent='Dotknij trawy lub celu. Na klawiaturze: strzałki lub WASD, spacja to skok.';
   canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;canvas.focus({preventScroll:true});held=e.pointerId;
    canvas.setPointerCapture(e.pointerId);point(e);
   });
   canvas.addEventListener('pointermove',e=>{if(e.pointerId===held&&motionOn)point(e)});
   for(const action of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(action,()=>{held=null});
   const key=e=>e.key.length===1?e.key.toLowerCase():e.key;
   window.addEventListener('keydown',e=>{
     if(!active||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select'))return;
     const k=key(e);
     if(k===' '&&e.target===canvas){e.preventDefault();if(!e.repeat)interact();return}
     if(k==='Escape'){gate(-1);goal=null;joy.visible=false;keys.clear();return}
     if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(k))return;
     e.preventDefault();keys.add(k);
   });
   window.addEventListener('keyup',e=>keys.delete(key(e)));window.addEventListener('blur',()=>{held=null;keys.clear()});
   window.addEventListener('storage',speakStars);window.addEventListener('pageshow',speakStars);
   motion.addEventListener('click',()=>{motionOn=!motionOn;persist();updateMotion()});
   $('hide').addEventListener('click',()=>{gate(-1);canvas.focus({preventScroll:true})});
   $('new').addEventListener('click',()=>{round=0;wrong=-1;persist();display();signs.children[4].focus({preventScroll:true})});
   if('ResizeObserver'in window){
    let lastSize=land.clientWidth+'x'+land.clientHeight;
    new ResizeObserver(()=>{const wh=land.clientWidth+'x'+land.clientHeight;if(wh!==lastSize){lastSize=wh;cameraView();display();speakStars();updateMotion()}}).observe(land);
   }else window.addEventListener('resize',()=>{cameraView();display();speakStars();updateMotion()});
   requestAnimationFrame(tick);
 }catch(e){fallback('Tryb 3D potrzebuje WebGL 2. Tu możesz od razu zagrać na mapie 2D.');console.warn('Tryb 2D:',e)}
}
if(media.matches){
 $('optin').hidden=false;
 $('hint').textContent='Ograniczony ruch: wybierz miejsce na mapie 2D lub włącz tryb 3D bez automatycznych animacji.';
 $('optin').addEventListener('click',start);
}else start();
media.addEventListener?.('change',e=>{if(e.matches){motionOn=false;updateMotion()}});

