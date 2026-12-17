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
let renderer,scene,camera,pony,shadow,stage,boat,tube,wisp,friend,joy,script=[],critters=[],fx=[],targets=[],pads=[],halfW,halfH,unitX,unitZ,zLimit,heroSize;
let time=0,then=0,lastDraw=0,targetFrame=22.73,lastClick=null,goal=null,held=null,jump=-1,wrong=-1,open=-1;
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
 // Rounded window boxes and an overflowing post box.
 for(const d of [-1,1]){
  b.brick(d*.645,.55,.80,.407,.10,.118,'#ac6375');
  for(let j=0;j<5;j++){
   b.egg(d*.65+(j-2)*.07,.62+(j%2)*.045,.86,.06,.062,.047,j%2?'#ee89a1':'#ffd083',0,0,(j-2)*.26);
  }
  for(let j=0;j<6;j++){
   b.brick(d*(.15+.13*j),1.805-j*.103,0,1.65,.016,.046,'#f6a0ad',0,Math.PI/2,.083*d);
  }
 }
 for(let j=0;j<3;j++)b.brick(0,.04+j*.027,1.06-j*.11,.69-j*.05,.081,.195,'#e7a38f');
 b.pillar(-.83,.24,1.04,.05,.06,.47,'#91718a',7);
 b.brick(-.83,.48,1.04,.31,.23,.26,'#d6758a',0,.19);
 b.brick(-.83,.50,1.187,.23,.048,.045,'#805165',0,.19);
 b.brick(-.83,.61,1.08,.32,.067,.25,'#f7adb0',0,.19,.09);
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
 for(let j=0;j<6;j++) {
  const phi=(j+.24)*TAU/6;
  a.egg(Math.sin(phi)*.81,1.73,Math.cos(phi)*.81,.046,.16,.048,'#fff5cf',-.03,phi,.17);
  a.egg(Math.sin(phi)*.81,1.89,Math.cos(phi)*.81,.044,.079,.045,'#f9d79c',-.03,phi,.12);
 }
 a.prism(starShape(.17),.04,0,1.95,.90,'#fff5a8');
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
 b.prism(starShape(.33),.17,0,1.6,.09,'#ffc540');
 for(let i=0;i<4;i++) b.brick(0,.04,.94-i*.30,1.34,.105,.27,['#f2a366','#ffca78','#ffd996','#eb9d87'][i]);
 for(const d of [-1,1]){
  b.pillar(d*.73,.19,.82,.057,.063,.45,'#ad6880',7);
  b.egg(d*.73,.438,.82,.089,.078,.084,'#ffd86b');
  b.brick(d*.91,.06,-.32,.132,.093,.65,'#d89089',0,-d*.60);
 }
 b.end();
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
 b.pillar(0,1.2,0,1.02,1.02,.06,'#fcc783',18);
 for(const d of [-1,1]){
  b.pillar(d*.70,.60,.78,.062,.075,.91,'#b97193',9);
  b.pillar(d*.70,.17,.78,.083,.086,.084,'#ffb786',9);
 }
 for(let i=0;i<11;i++){
   const ar=i*TAU/11;
   b.brick(.89*Math.sin(ar),1.155,.89*Math.cos(ar),.043,.31,.047,'#8bd3db',0,ar,-.13);
 }
 b.brick(0,.27,1.01,.44,.54,.11,'#64517c');b.egg(0,.55,1.008,.22,.21,.076,'#64517c');
 b.prism(starShape(.14),.045,0,.53,1.11,'#ffdf95');
 for(let i=0;i<3;i++)b.brick(0,.038+i*.024,1.22-i*.065,.58-i*.032,.07,.155,'#e7b79f');
 b.end();
 tube=group(g,0,1.74,0);
 const t=batch(tube);
 t.pillar(.46,.29,0,.23,.17,1.4,'#61548e',12,0,0,-.96);
 t.pillar(.94,.63,0,.28,.28,.19,'#ffbf6b',12,0,0,-.96);
 t.pillar(1.03,.69,0,.215,.215,.06,'#86e2ef',12,0,0,-.96);
 t.end();
}

// Low-poly terrain and prop meshes: all still scenery is baked into 2 meshes.
const flowerTones=['#f27c9e','#ffc75e','#bd88df','#fff3c9','#f99b85'];
function stone(b,x,z,w,d,tone,y=.075,rot=0){
 b.rock(x,y,z,w,.16+Math.min(w,d)*.15,d,tone,.4,rot,.18);
}
function moss(b,x,z,w,d,tone){
 b.rock(x,.065,z,w,.095,d,tone,.14,x*.51);
}
function trunk(b,x,y,z,at,bt,ct,top,bottom,col){
 const e=new V(at-x,bt-y,ct-z),q=new T.Quaternion().setFromUnitVectors(UP,e.clone().normalize()),r=new T.Euler().setFromQuaternion(q);
 b.pillar((x+at)*.5,(y+bt)*.5,(z+ct)*.5,top,bottom,e.length(),col,6,r.x,r.y,r.z);
}
function evergreen(b,x,z,h,v){
 b.pillar(x,h*.24,z,.065*h,.088*h,h*.49,'#88635d',7);
 const col=[['#2d806c','#399177','#5ab695'],['#4b7f95','#4d969f','#6ab2ab'],['#68835d','#77a26c','#95bb81']][v%3];
 for(let j=0;j<3;j++){
  const scale=1-j*.19;
  b.pillar(x+.016*h*j,h*(.45+.22*j),z,.024*h,.35*h*scale,h*.52,col[j],9,0,v*.83,-.06);
  b.pillar(x+.019*h*j,h*(.38+.22*j),z,.20*h*scale,.35*h*scale,h*.22,col[Math.max(0,j-1)],9,0,v*.83,-.06);
 }
}
function blossomTree(b,x,z,h,v,rand){
 const color=[['#db7491','#ef95ab','#f5b5b2','#ffe1b3'],['#965eba','#bb83cd','#d8a4df','#ffd5e4'],['#eb9b64','#f7b878','#ffe0a2','#f8ca9d']][v%3];
 const thick=h*.073, bent=.15*h*(v%2===0?1:-1);
 trunk(b,x,.02,z,x+bent*.5,h*.52,z-.05,thick*.68,thick,'#7e5263');
 trunk(b,x+bent*.5,h*.52,z-.05,x+bent,h*.83,z-.09,thick*.35,thick*.72,'#905d66');
 const leaf=(cx,cy,cz,w,d,j)=>b.rock(cx,cy,cz,w,w*.81,d,color[j],.17+j*.18,v*.44,.2-j*.11);
 for(let j=0;j<5;j++){
  const t=(j+.21*v)*TAU/5,w=h*(.18+rand()*.1),spread=h*(.18+rand()*.14),cx=x+bent+Math.sin(t)*spread,cz=z+Math.cos(t)*spread,cy=h*(.69+rand()*.21);
  trunk(b,x+bent*.5,h*.43,z,cx,cy,cz,thick*.18,thick*.38,'#9b616e');
  leaf(cx,cy,cz,w,w*.86,j%3);
  leaf(cx-.075*h,cy+.15*h,cz+.03*h,w*.58,w*.61,1+j%2);
  if(j%2===0)leaf(cx-.09*h,cy+.185*h,cz+.04*h,w*.33,w*.41,3);
 }
 leaf(x+bent,h,z-.04,h*.27,h*.32,1);
 leaf(x+bent-.088*h,h*1.13,z+.09,h*.18,h*.19,2);
 moss(b,x+.1,z,.44*h,.22*h,'#4e9a80');
}
function wildflower(b,x,z,h,v){
 const k=h/.36,p=[flowerTones[v%5],flowerTones[(v+2)%5]];
 trunk(b,x,.014,z,x+h*.16,h,z-.02,.012+.007*k,.017+.009*k,'#518365');
 for(const d of [-1,1]) b.rock(x+d*h*.16,h*(d===1?.37:.55),z+.009,.05*k,.037*k,.088*k,'#70a978',0,d*.57,d*.36);
 const a=x+h*.16;
 for(let j=0;j<5;j++){
  const angle=j*TAU/5+v*.85, dx=Math.sin(angle),dz=Math.cos(angle);
  b.rock(a+dx*.078*k,h+.012,z+dz*.078*k-.02,.058*k,.033*k,.07*k,p[j===0?1:0],dx*.22,angle,-dz*.22);
 }
 b.egg(a,h+.017,z-.02,.048*k,.046*k,.05*k,'#ffec92');
}
function mushroom(b,x,z,r,t){
 b.pillar(x,r*.58,z,r*.23,r*.25,r*1.15,'#ffe7c0',8);
 b.egg(x,r*1.11,z,r,r*.44,r,t,0,0,.07);
 for(let j=0;j<5;j++){
  const angle=j*TAU/5;
  b.rock(x+Math.cos(angle)*r*.62,r*(1.46+(j%3)*.035),z+Math.sin(angle)*r*.59,r*.13,r*.06,r*.135,'#fff2c7',.18,angle,.17);
 }
}
function lantern(b,x,z,turn){
 const col='#6d4d74';
 b.pillar(x,.09,z,.15,.19,.18,'#c9a49c',8);
 b.pillar(x,.40,z,.035,.043,.69,col,8);
 b.brick(x,.77,z,.2,.08,.2,col,0,turn);
 b.brick(x,.88,z,.146,.19,.146,'#ffe58d',0,turn);
 b.brick(x,1.005,z,.22,.07,.22,col,0,turn);
 b.pillar(x,1.066,z,.025,.115,.098,col,4,0,turn+Math.PI/4);
}
function stepping(b,x,z,rad,v){
 b.pillar(x,.019,z,rad,rad,.036,v%5===0?'#dca787':v%3===0?'#f0be94':'#f8d3aa',5+(v%3),0,v*.69);
}
function bench(b,x,z,angle){
 const c=Math.cos(angle),s=Math.sin(angle),pal=['#845d76','#c18b88','#f0b4a1'];
 function br(dx,y,dz,w,h,d,p){b.brick(x+dx*c+dz*s,y,z+dz*c-dx*s,w,h,d,pal[p],0,angle)}
 for(const d of [-1,1]){br(d*.235,.144,.09,.08,.285,.085,0);br(d*.235,.245,-.09,.075,.49,.078,0);}
 br(0,.27,0,.66,.058,.27,1);br(0,.47,-.09,.66,.105,.065,2);
}
function leafyBoard(b,x,z,angle){
 const c=Math.cos(angle),s=Math.sin(angle);
 b.pillar(x,.257,z,.033,.036,.51,'#996675',7);
 b.brick(x,.483,z,.35,.165,.075,'#e7aa81',.05,angle,.06);
 b.brick(x+s*.045,.483,z+c*.045,.24,.048,.045,'#fff3c6',0,angle,.06);
}
function rabbit(g,color,ear){
 const b=batch(g);
 b.egg(0,.22,-.065,.228,.255,.318,color,.29);
 b.egg(0,.371,.181,.18,.2,.175,color);
 b.egg(0,.166,-.361,.116,.111,.101,'#fff6ed');
 b.egg(0,.312,.313,.105,.073,.059,'#fff3ed');
 b.egg(0,.339,.371,.042,.032,.029,ear);
 for(const d of [-1,1]){
  b.egg(d*.086,.574,.13,.057,.185,.067,color,.19,0,-.17*d);
  b.egg(d*.111,.577,.178,.033,.13,.026,ear,.19,0,-.17*d);
  b.egg(d*.107,.425,.292,.032,.037,.023,'#4f3a5a');
  b.egg(d*.12,.441,.31,.01,.012,.008,'#fffafa');
  b.egg(d*.135,.065,.114,.095,.07,.17,color);
 }
 b.end();
}
function flier(g,tone){
 const b=batch(g,tint);
 b.egg(0,0,0,.037,.043,.17,'#654670');
 b.egg(0,.01,.14,.044,.043,.047,'#654670');b.end();
 const wings=[];
 for(const d of [-1,1]){
  const w=group(g,d*.025,0,0),b=batch(w,tint);
  b.egg(d*.113,.008,.072,.126,.018,.116,tone,0,d*.32);
  b.egg(d*.088,.012,-.063,.104,.016,.083,'#fff5cf',0,-d*.29);
  b.end();wings.push(w);
 }
 return wings;
}
function waterRings(g,x,z,seed){
 const b=batch(g,tint);
 const ar=new T.TorusGeometry(1,.038,5,39,TAU*.61);
 b.add(ar,x,.076,z,.34,.245,.35,'#c6f4f0',Math.PI/2,0,seed);
 b.add(ar,x,.078,z,.50,.31,.35,'#a5e8e8',Math.PI/2,0,seed+.67);
 ar.dispose();b.end();
}
function fish(g,tone){
 const b=batch(g);
 b.egg(0,0,0,.087,.07,.198,tone);
 b.rock(0,.006,-.17,.145,.041,.093,tone);
 b.rock(.045,.044,-.035,.10,.045,.089,'#ffcd90',0,.18);
 for(const d of [-1,1])b.egg(d*.064,.04,.109,.019,.016,.017,'#63435a');
 b.end();
}
function shapeFill(b,cx,cz,rx,rz,y,tone,spin=0){
 const shapes=40,P=[cx,y,cz],I=[];
 for(let i=0;i<shapes;i++){
   const k=i*TAU/shapes,r=1+.07*Math.sin(3*k+spin)+.049*Math.sin(7*k+spin*.7),x=Math.cos(k)*rx*r,z=Math.sin(k)*rz*r;
   P.push(cx+x,y,cz+z);
   I.push(0,1+(i+1)%shapes,i+1);
 }
 const mesh=new T.BufferGeometry();mesh.setAttribute('position',new T.Float32BufferAttribute(P,3));mesh.setIndex(I);mesh.computeVertexNormals();
 b.add(mesh,0,0,0,1,1,1,tone);mesh.dispose();
}
function grassyTop(b,ax,az){
 const n=28,m=124, P=[0,.006,0], C=[], I=[];const pale=new T.Color('#b6d693'),dull=new T.Color('#78b98f'),blue=new T.Color('#70b2a1'),col=new T.Color();
 function chroma(x,z) {
   const n=.48+.13*Math.cos(x*1.24+z*.4)+.16*Math.sin(z*1.17-x*.8)+.052*Math.cos(x*6.05+z*2.35)+.052*Math.sin(z*8.46+x*5.61);
   col.copy(dull).lerp(pale,n).lerp(blue,Math.min(.36,Math.max(0,(Math.abs(x)/ax+Math.abs(z)/az-.68)*.38)));
   C.push(col.r,col.g,col.b);
 }
 chroma(0,0);
 for(let i=1;i<=n;i++)for(let j=0;j<m;j++){
  const t=j*TAU/m, s=i/n, r=1-.008*Math.cos(t*9)+.013*Math.sin(t*5)+.007*Math.sin(t*17);
  let x=ax*s*r*Math.cos(t),z=az*s*r*Math.sin(t);
  P.push(x,.006,z);chroma(x,z);
  const a=1+(i-1)*m+j,d=1+(i-1)*m+(j+1)%m;
  if(i===1)I.push(0,d,a);else I.push(a,d,d-m,a,d-m,a-m);
 }
 const g=new T.BufferGeometry();
 for(const [k,v] of [['position',P],['color',C]])g.setAttribute(k,new T.Float32BufferAttribute(v,3));
 g.setIndex(I);g.computeVertexNormals();
 const flatGround=new T.Mesh(g,flat);b.add(flatGround);
}

function animateValley(t){
 if(!critters?.length)return;
 for(const a of critters){
  if(a.kind==='rabbit'){
    const p=t*1.1+a.ph, bite=Math.sin(p), hop=Math.max(0,Math.sin(p*2.35));
    a.g.position.set(a.x+a.d*.22*Math.cos(p*.82),.02+hop*hop*.155,a.z+.17*bite);
    a.g.rotation.y=-a.d*.66+.37*Math.sin(p);a.g.rotation.x=.075*Math.cos(p*2.22);
  } else if(a.kind==='flier'){
    const p=t*(1.15+.05*a.ph)+a.ph;
    a.g.position.set(a.x+.29*Math.sin(p*1.36),a.y+.16*Math.cos(p*2.33),a.z+.37*Math.cos(p));
    a.g.rotation.y=p*.39+.74*Math.cos(p);
    for(let i=0;i<2;i++)a.wings[i].rotation.z=(i===0?1:-1)*.92*Math.sin(t*23+a.ph);
  } else if(a.kind==='pond'){
    const p=t*.71;
    a.g.rotation.y=p*.21;a.g.scale.setScalar(.76+.18*Math.sin(t*1.4));
    a.fish.position.set(a.x+a.r*Math.sin(p),.047+.017*Math.sin(t*6),a.z+a.d*Math.cos(p));
    a.fish.rotation.y=Math.atan2(a.r*Math.cos(p),-a.d*Math.sin(p));
  }
 }
}

function assemble() {
 if(stage){
   scene.remove(stage);stage.traverse(o=>{if(o.geometry)o.geometry.dispose()});
 }
 stage=group(scene);pads=[];targets=[];script=[];critters=[];fx=[];
 const b=batch(stage),f=batch(stage,tint);
 let seed=3391;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const a=unitX,w=unitZ;
 const radius=a+2.55,deep=w+2.3;
 // Chamfered banks, a softly dappled meadow and distinct visible cliff strata.
 ellipse(b,0,-1.54,0,radius-.32,deep-.29,2.13,'#6c4a81',.81);
 ellipse(b,0,-1.01,0,radius-.12,deep-.14,.78,'#ac6b97',.95);
 ellipse(b,0,-.52,0,radius-.07,deep-.06,.58,'#b7839c',.97);
 ellipse(b,0,-.254,0,radius+.025,deep+.014,.42,'#4e9780',.995);
 ellipse(b,0,-.044,0,radius-.035,deep-.035,.095,'#81b681');
 grassyTop(stage,radius-.17,deep-.17);
 for(let i=0;i<42;i++){
  const t=i/42*TAU,x=Math.cos(t)*(radius-.48),z=Math.sin(t)*(deep-.48),scale=.7+rand()*.45;
  b.rock(x,-1.26,z,.74*scale,.52+rand()*.51,.69*scale,['#7a5a96','#a87092','#8f6394','#bd7c9a'][i%4],.2,t,.25);
  b.rock(x,-.29,z,.44+rand()*.39,.18+rand()*.07,.76,'#70a57b');
 }
 // Cascades pour over the outer edge, well outside the walkable portion.
 let ix=radius*.68, iz=-deep*.70;
 shapeFill(b,ix,iz,1.12,.87,.018,'#91baab');
 shapeFill(b,ix+.02,iz-.09,1,.76,.023,'#4da8b0',.28);
 shapeFill(b,ix+.16,iz-.14,.66,.58,.027,'#62c7c7');
 for(const [x,z,r] of [[ix-.78,iz+.16,.32],[ix+.56,iz+.49,.28],[ix+.91,iz-.11,.27],[ix-.35,iz-.65,.38]])stone(b,x,z,r,r*.79,'#b29bb2',.07);
 b.egg(ix+.56,-.52,iz-.67,.18,.63,.24,'#7bdedd',-.29,0,.13);
 b.egg(ix+.66,-1.2,iz-.76,.125,.54,.145,'#b0e8e4',-.13,0,.08);
 b.egg(ix+.69,-1.63,iz-.79,.18,.15,.25,'#d7f6ec');
 const sx=a*.76,sz=w*.75;
 const roads=[
  [[-a,-w],[-sx,-sz],[-sx*.91,.42],[-sx,sz],[-a,w]],
  [[a,-w],[sx,-sz],[sx*.91,.42],[sx,sz],[a,w]],
  [[-sx,-sz],[-a*.36,-sz-.19],[0,-sz-.40],[a*.34,-sz-.23],[sx,-sz]],
  [[-sx,sz],[-a*.36,sz+.19],[0,sz+.25],[a*.45,sz+.36],[sx,sz]],
  [[-sx,.46],[0,.43],[sx,.46]],
  [[0,sz+.19],[-.65,(sz+.5)*.49],[0,.43],[.37,-sz*.46],[0,-sz-.32]]
 ];
 roads.forEach((lane,i)=>{
   ribbon(b,lane,.011+i*.001,.51,'#c7a17e');
   ribbon(b,lane,.017+i*.001,.445,'#f1cb9b');
   ribbon(b,lane,.023+i*.001,.337,'#f9d9ae');
   const curve=new T.CatmullRomCurve3(lane.map(([x,z])=>new V(x,0,z)),false);
   const length=curve.getLength(),n=Math.floor(length*4);
   for(let j=0;j<n;j++){
     const v=curve.getPointAt((j+.57)/n),u=curve.getTangentAt((j+.57)/n),d=(rand()-.5)*.31,off=(rand()-.5)*.36;
     if(rand()>.15)stepping(b,v.x+u.z*d+off,v.z-u.x*d,.034+rand()*.057,i+j);
   }
 });
 b.pillar(0,.026,.43,1,1,.042,'#d9b088',24);
 b.pillar(0,.034,.43,.84,.84,.04,'#ffe5b6',24);
 bench(b,-.78,w*.73-.77,-1.05);bench(b,1.03,-w*.75+.59,.92);
 for(const d of [-1,1]){
  lantern(b,d*(sx+.79),.39,d*.34);
  lantern(b,d*1.04,-sz-.57,d*.41);
  leafyBoard(b,d*(a-1.42),w-.7,d*.25);
 }
 // Surround paths and entrances with a safe canopy. No prop sits on an answer or touch target.
 [library,balloon,bridge,tower].forEach((fn,i)=>{
   const d=i%2===0?-1:1,far=i<2,x=d*a,z=(far?-1:1)*w;
   b.pillar(x,.01,z,1.37,1.37,.097,'#70aa83',24);
   b.pillar(x,.07,z,1.21,1.21,.06,'#dcc49b',24);
   for(let j=0;j<12;j++){
     const t=(j+.37)*TAU/12;
     stone(b,x+Math.sin(t)*1.23,z+Math.cos(t)*1.23,.20,.156,['#c7aea6','#e6cab1','#b9acbb'][j%3],.063,t);
   }
   const g=group(stage,x,.1,z);g.rotation.y=-d*.19;
   g.scale.setScalar(Math.min(1.09,Math.max(.82,(halfH-.43-sn*w)/2.54)));
   fn(g);
   pads.push({x,z,approach:new V(d*(a-1.42),0,z+(far?.46:-.29)),button:signs.children[i]});
 });
 for(let i=0;i<25;i++){
   const t=(i+.2)*TAU/25,x=Math.cos(t)*(radius-.95),z=Math.sin(t)*(deep-.81);
   if(pads.some(p=>Math.hypot(p.x-x,p.z-z)<1.86)||Math.hypot(x-ix,z-iz)<1.15)continue;
   if(z<w-.98&&Math.abs(x)>1.3){
    if(i%3===0)blossomTree(b,x,z,1.05+rand()*.78,i,rand);
    else evergreen(b,x,z,1+rand()*.95,i);
   }else if(z>w&&i%2===0)evergreen(b,x,z,.40+rand()*.47,i);
   else moss(b,x,z,.43+rand()*.19,.39,i%3?'#5ea783':'#78b48a');
 }
 // Little water lily pond between the two rear destinations; normal walk routes remain flat.
 const pondX=.42,pondZ=-w*.65;
 const pw=Math.min(1.14,w*.29),pd=Math.min(.57,w*.19);
 shapeFill(b,pondX,pondZ,pw+.15,pd+.17,.029,'#a1c99b',-2);
 shapeFill(b,pondX,pondZ,pw,pd,.033,'#3b99a7',-2);
 shapeFill(b,pondX+.11,pondZ-.06,pw*.77,pd*.83,.036,'#69c0c6',-2.2);
 for(let j=0;j<7;j++){
  const t=j*TAU/7;
  stone(b,pondX+Math.cos(t)*pw*.99,pondZ+Math.sin(t)*pd,.13+.06*rand(),.095+.05*rand(),'#aba6bb',.06,t);
 }
 for(let j=0;j<4;j++) {
  const x=pondX+.24*pw+j*.17*pw,z=pondZ+.015+.14*Math.sin(j*1.3);
  b.pillar(x,.043,z,.08,.08,.019,'#549477',7,0,j*.57);
  if(j%2===0)b.egg(x,.066,z,.045,.04,.045,'#ffb7ce');
 }
 const lily=group(stage,pondX-.3*pw,.03,pondZ), minnow=group(stage);
 waterRings(lily,0,0,.21);fish(minnow,'#ffb18e');critters.push({kind:'pond',g:lily,fish:minnow,x:pondX,z:pondZ,r:pw*.45,d:pd*.52});
 for(let i=0;i<110;i++){
   const x=(rand()-.5)*2*(radius-.34),z=(rand()-.5)*2*(deep-.45);
   if((x/(radius-.4))**2+(z/(deep-.4))**2>.94||Math.abs(x)<.68||Math.abs(z-.42)<.75||Math.abs(Math.abs(z)-sz)<.68||Math.abs(Math.abs(x)-sx)<.75||pads.some(p=>Math.hypot(p.x-x,p.z-z)<1.51)||Math.hypot(x-ix,z-iz)<1.35)continue;
   if(i%7===0){
    moss(b,x,z,.27,.25,'#71a277');mushroom(b,x-.14,z+.075,.16,i%2?'#e78799':'#d18bbd');mushroom(b,x+.1,z,.105,'#f3a277');
   }else if(i%5===0){
    stone(b,x,z,.22,.165,'#b4a1b9',.1,i);moss(b,x+.16,z,.2,.125,'#83ad85');
   }else{
    moss(b,x,z,.21,.17,'#77ad80');
    for(let j=0;j<3;j++) wildflower(b,x+.12*Math.sin(2.4*j+i),z+.11*Math.cos(2.4*j+i),.19+rand()*.19,i+j);
   }
 }
 // Foreground flower beds are intentional clusters rather than random single flowers.
 for(const d of [-1,1]){
  for(let i=0;i<21;i++){
   const t=(i+.25)*TAU/21, r=.37+.78*rand(), x=d*(a*.57)+Math.cos(t)*r,z=w+.37+Math.sin(t)*r*.4;
   if(Math.hypot(x-d*a,z-w)>1.32 && (x/radius)**2+(z/deep)**2<.87)wildflower(b,x,z,.22+rand()*.20,i+(d===-1?3:2));
  }
  const x=d*(a-.6),z=w*.38;
  const g=group(stage,x,0,z), ph=d===1?1.26:.12;
  rabbit(g,d===1?'#e0ad9e':'#f9e1d3',d===1?'#e58ca5':'#e69ec1');
  g.rotation.y=d*-.65;
  critters.push({kind:'rabbit',g,x,z,d,ph});
 }
 for(let j=0;j<4;j++){
  const g=group(stage),x=(j%2?1:-1)*a*.56,z=(j<2?1:-1)*w*.67;
  const wings=flier(g,['#ffb1c6','#bdf3e4','#f8ca83','#d6b1f0'][j]);
  critters.push({kind:'flier',g,wings,x,z,ph:j*1.7,y:.48+j*.065});
 }
 // Far scenery is separated in Z and height, so original hit tests stay correct.
 for(let i=0;i<12;i++){
  const x=(i/11-.5)*2*(radius+5.1),z=-deep-3.7-rand()*3.25;
  b.egg(x,-4.1,z,2.1+rand()*1.51,.91+rand()*1.03,1.40+rand()*1.96,
      ['#bdb4d5','#d7bfd8','#d6acc3','#b7bed7'][i%4],0,(i%3)*.51,.13);
 }
 for(let i=0;i<11;i++){
   const t=i/11*TAU,sw=.7+rand()*.89;
   cloud(f,Math.cos(t)*(radius+2.55),-2-rand()*1.7,Math.sin(t)*(deep+1.55),sw);
 }
 for(let i=0;i<8;i++){
   const t=TAU*(i+.33)/8,grp=group(stage,Math.cos(t)*(radius+1.03),-.82,Math.sin(t)*(deep+1.1));
   const puff=batch(grp,tint);
   cloud(puff,0,0,0,.39+rand()*.53);puff.end();script.push({g:grp,y:grp.position.y,x:grp.position.x,t});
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
   base.pillar(0,.121,0,.56,.58,.035,'#fff2bb',24);
   for(let j=0;j<12;j++){
    const t=j*TAU/12;
    base.pillar(Math.sin(t)*.49,.147,Math.cos(t)*.49,.027,.027,.022,j%3===0?'#d4849b':'#cca57e',5);
   }
   base.end();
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
 renderer.setPixelRatio(Math.min(width<680?1.5:1.75,window.devicePixelRatio||1));
 renderer.setSize(width,height,false);targetFrame=width<680?31.25:22.73;
 if(stage){
   pony.group.position.x*=unitX/oldX;pony.group.position.z*=unitZ/oldZ;
   goal=null;held=null;keys.clear();
 }
 pony.group.scale.setScalar(heroSize);assemble();animateValley(time);paintSigns();draw();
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
 if(t-lastDraw<targetFrame-1)return;
 const dt=Math.max(.001,Math.min(.075,then?(t-then)/1000:0));then=t;lastDraw=t;
 const u=pony.group.position;
 const dx=Number(keys.has('ArrowRight')||keys.has('d'))-Number(keys.has('ArrowLeft')||keys.has('a'));
 const dz=Number(keys.has('ArrowDown')||keys.has('s'))-Number(keys.has('ArrowUp')||keys.has('w'));
 const walking=Boolean(dx||dz);
 if(!motionOn&&!goal&&!walking)return;
 if(motionOn){time+=dt;animateValley(time)}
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
 friend.visible=motionOn;animateValley(motionOn?time:0);draw();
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
   scene.add(new T.HemisphereLight(0xf3e9ff,0xeed6e7,1.77));
   const sun=new T.DirectionalLight(0xfff1d9,2.07);sun.position.set(-5,9,4);scene.add(sun);
   const rim=new T.DirectionalLight(0xfcc1d6,.75);rim.position.set(3,3,-6);scene.add(rim);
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
