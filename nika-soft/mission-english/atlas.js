'use strict';
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const wrap=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const dot=(cx,cy,r,fill)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const grad=(id,c,d)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
const cloud=`<path fill="white" d="M25 67C2 67-5 34 22 29C28-3 72-13 90 23C108 10 126 23 125 39C146 34 151 66 132 67Z"/>`;
const envelope=`<rect x="-32" y="-20" width="64" height="43" rx="6" fill="#fffae5" stroke="#985877" stroke-width="3"/><path d="M-30-14L0 7 30-14M-30 20L-8-1M30 20L8-1" fill="none" stroke="#ca887b" stroke-width="2.5"/><path d="M0 13C-23-1-5-10 0-3C5-10 23-1 0 13" fill="#fb5c67"/>`;
const tree=`<path d="M0 0V-24" stroke="#765571" stroke-width="7"/><path fill="#528b9b" d="M-23-15L-12-34H-20L-9-53H-15L0-85L15-53H9L20-34H12L23-15Z"/><path fill="#7ab5a5" d="M0-85L-15-53H-9L-20-34H-12L-23-15H0Z"/>`;
function cat(coat=[],mood='happy',sub='') {
  const has=x=>coat.includes(x);
  const clothes=has('sweater')?'#5ea28c':'#f7aa70';
  const face=mood==='tired'?'M-48 5Q-36 17-24 5M24 5Q36 17 48 5':mood==='angry'?'M-48-2L-30 5M48-2L30 5':mood==='worried'?'M-51-9L-31-16M51-9L31-16':'';
  return `<g stroke="#723e60" stroke-linejoin="round" stroke-linecap="round" stroke-width="4">
  ${has('umbrella')?'<g transform="translate(-60 -126) rotate(-14)"><path fill="none" d="M0-20V220"/><path d="M-142 12Q-112-78 0-78Q109-78 142 12Q109-7 95 12Q65-9 49 12Q0-8-49 12Q-65-9-95 12Q-109-7-142 12Z" fill="#e67698"/><path d="M0-78Q-80-64-95 12Q-65-9-49 12Q-45-54 0-78M0-78Q80-64 95 12Q65-9 49 12Q45-54 0-78" fill="#ffe5a1"/></g>':''}
  <path fill="${clothes}" d="M-65 145V112C-65 53-39 36 0 36S65 53 65 112V145Z"/>
  ${has('sweater')?'<path stroke="#bcefd1" stroke-width="10" d="M-61 106H61M-62 129H62"/>':''}
  ${has('scarf')?'<path d="M-51 63 Q-119 54-152 87L-187 68L-177 91L-190 100Q-151 139-95 100L-51 95Z" fill="#e9566e"/>':''}
  <path fill="url(# fur)" d="M-89 7Q-91-22-87-72Q-86-92-64-81L-31-55Q0-64 31-55L64-81Q86-92 87-72L89 7C89 93-89 93-89 7Z"/>
  <path stroke="none" fill="#e98689" d="M-76-34L-74-68L-46-48ZM76-34L74-68L46-48Z"/>
  <path stroke="none" fill="#fff5da" d="M-82 31C-82-9-20 1 0 13C36-6 79-2 82 31C65 80-63 81-82 31"/>
  ${mood==='tired'?'':[-35,35].map(x=>dot(x,5,9,'#432d51')+dot(x-2,2,2.5,'white')).join('')}
  <path d="M-6 19L0 24L6 19Z" fill="#763555"/>
  <path fill="none" d="${['sad','worried','angry'].includes(mood)?'M-11 38Q0 24 11 38':mood==='scared'?'M-6 36A6 6 0 1 0 6 36A6 6 0 1 0 -6 36':'M0 24Q-5 39-17 30M0 24Q6 39 17 30'} ${face}"/>
  <g stroke="none">${dot(-60,23,9,'#ffb3a5')+dot(60,23,9,'#ffb3a5')}</g>
  ${has('sunglasses')?'<path fill="#483960" d="M-62-4H-11Q-12 30-36 28Q-62 28-62-4M62-4H11Q12 30 36 28Q62 28 62-4"/><path stroke-width="6" d="M-11 1H11"/><path stroke="#b4d7f0" d="M-48 9L-40 1M-41 15L-27 1M30 9L38 1M37 15L51 1"/>':''}
  ${has('hat')?'<path fill="#6c559f" d="M-64-38C-61-114 54-116 64-38Z"/><ellipse rx="16" ry="15" cy="-95" fill="#fff5e3"/><rect x="-69" y="-50" width="138" height="24" rx="12" fill="#a586e4"/>':''}
  ${has('scarf')?'<path d="M-61 58Q0 71 61 58Q77 70 61 85Q0 100-61 85Q-77 70-61 58Z" fill="#f46272"/><path stroke="#ffdaa3" stroke-width="10" d="M-30 66L-32 84M-4 69L-6 86M21 68L20 86"/>':''}
  ${sub}
  <path fill="${has('gloves')?'#6c63b6':'#fff4d8'}" d="M-88 118C-89 68-43 68-43 118Q-65 140-88 118M88 118C89 68 43 68 43 118Q65 140 88 118"/>
  </g>`.replace('# fur','#fur');
}
function clock([h,m]) {
 return `<g stroke-linecap="round"><circle r="124" fill="#735891"/><circle r="116" fill="#fff9df" stroke="#fbb45c" stroke-width="7"/>
 ${times(12,i=>`<text x="${Math.sin(Math.PI*(i+1)/6)*88}" y="${8-Math.cos(Math.PI*(i+1)/6)*88}" text-anchor="middle" fill="#49345d" font-size="24" font-weight="800">${i+1}</text>`)}
 <path stroke="#443865" stroke-width="12" d="M0 0V-48" transform="rotate(${h*30+m*.5})"/>
 <path stroke="#e45e55" stroke-width="7" d="M0 0V-75" transform="rotate(${m*6})"/>
 ${dot(0,0,9,'#443865')+dot(0,0,4,'#ffeede')}</g>`;
}
function atlas(sky='',gear=[],mood='',extra={},mode='') {
 const snow=['snowing','winter'].includes(sky), rain=['raining','stormy'].includes(sky),grey=['cloudy','stormy'].includes(sky);
 const weather=snow?['#8e9ce1','#f7effa']:rain||grey?['#7781b9','#d4e4ee']:sky==='autumn'?['#ee9989','#fff1c8']:sky==='sunny'||sky==='summer'?['#73cdeb','#fff1af']:['#9cbaf8','#ffe3e8'];
 const bg=`<defs>${grad('air',...weather)}${grad('fur','#e88055','#ffca7e')}${grad('canopy','#ffb19b','#ea5973')}${grad('hills','#9ba4d5','#8279b9')}${grad('basket','#f8bd73','#da7f51')}${grad('land','#83cac2','#6594b4')}</defs>
 <rect width="760" height="424" fill="url(#air)"/>
 ${!grey&&!rain&&!snow?`<g opacity="0.35">${dot(586,108,102,'#fffabe')+dot(586,108,78,'#fffabe')}</g>${dot(586,108,59,'#fff6b8')}`:''}
 <g opacity=".7">${wrap(16,87,1.14,cloud)+wrap(536,120,.7,cloud)+wrap(653,40,.9,cloud)+wrap(259,33,.52,cloud)}</g>
 <path fill="url(#hills)" d="M0 296L80 195Q92 180 104 194L182 274L257 219L326 299L389 177L488 285L571 226L689 165L760 234V424H0Z"/>
 <path fill="#e3e1f9" d="M53 230L80 195Q92 180 104 194L139 230L100 218L85 230L72 218ZM625 198L689 165L744 218L692 197L668 208Z"/>
 <path fill="url(#land)" d="M0 267Q107 226 292 295T760 238V424H0Z"/>
 <path fill="${snow?'#dbe9ff':'#8bd5cf'}" d="M0 327Q195 267 368 317T760 284V424H0Z"/>
 ${[25,69,125,203,489,534,698,755].map((x,i)=>wrap(x,312+22*Math.sin(i),.6+i%3*.25,tree)).join('')}
 <g transform="translate(570 241)" stroke="#87556f" stroke-linejoin="round" stroke-width="3">
 <rect x="4" y="15" width="108" height="55" rx="4" fill="#ffebbc"/>
 <rect x="78" y="-22" width="14" height="32" fill="#fff5dd"/>
 <path d="M-8 26L26-15H92L123 26Z" fill="#df6176"/>
 <path d="M-5 26L29-15L64 26V70H-5Z" fill="#fff3d4"/>
 <path d="M-11 24L29-22L70 24" fill="none" stroke="#c4536f" stroke-width="9"/>
 <path d="M16 70V49A13 13 0 0 1 42 49V70Z" fill="#8d7cab"/>
 <rect x="78" y="37" width="22" height="22" rx="2" fill="#fff5b8"/><path d="M89 37V59M78 48H100"/>
 ${dot(29,15,7,'#79bbd3')}
 </g>
 <path d="M620 310 Q615 351 535 367T493 424H596Q518 413 610 379T631 310Z" fill="#fbe4bc"/>
 <g opacity=".82">${wrap(-95,334,2.4,cloud)+wrap(557,332,2,cloud)+wrap(334,371,1.8,cloud)+wrap(80,366,1.5,cloud)}</g>`;
 const balloon=`<g class="float">
 <g stroke="#785275" stroke-width="4" stroke-linecap="round">
 <path d="M-90-40L-65 89M90-40L65 89"/>
 <path fill="url(#canopy)" d="M-94-35C-228-154-123-237 0-237S228-154 94-35Z"/>
 <path fill="#fff0b5" stroke="none" d="M0-235C-114-235-161-155-65-36H-30C-96-181-45-225 0-235M0-235C114-235 161-155 65-36H30C96-181 45-225 0-235"/>
 <path fill="none" d="M-151-145Q-128-84-88-118Q-49-75 0-106Q49-75 88-118Q128-84 151-145"/>
 ${[-88,0,88].map((x,i)=>dot(x,i===1?-103:-116,9,'#fff6cc')).join('')}
 <rect x="-103" y="-51" width="206" height="23" rx="11" fill="#805588"/>
 <path d="M-92-32L-92 102M92-32L92 102"/>
 </g>${wrap(0,37,.62,cat(['scarf']))}
 <path d="M-79 99H79L65 168Q62 180 45 180H-45Q-62 180-65 168Z" fill="url(#basket)" stroke="#754960" stroke-width="4"/>
 <path d="M-72 129H72M-67 153H67" fill="none" stroke="#b46152" stroke-width="4"/>
 <rect x="-90" y="89" width="180" height="22" rx="10" stroke="#754960" stroke-width="4" fill="#facc8f"/>
 ${wrap(0,140,1,envelope)}</g>`;
 const hero=mode==='map'||mode==='finish';
 const content=hero?wrap(373,234,.9,balloon):extra.clock?wrap(380,212,1.15,clock(extra.clock)):`
 <ellipse cx="371" cy="413" rx="220" ry="117" fill="#fff9ef"/>
 ${wrap(366,187,1.5,cat(gear,mood))}
 <rect x="171" y="353" width="387" height="33" rx="17" stroke="#8b5574" stroke-width="4" fill="#f6af75"/>
 <path d="M188 386H541V450H188Z" fill="#d2805e"/>
 ${wrap(365,390,1.35,envelope)}`;
 const flakes=rain||snow?`<g class="fall" pointer-events="none">${times(65,i=>{let x=(i*167+90)%760, y=(i*79+14)%545-100;return x>210&&x<534?'':snow?dot(x,y,i%3+3,'white'):`<path d="M${x} ${y}l-6 19" stroke="#eafcff" stroke-width="4" stroke-linecap="round"/>`})}</g>`:'';
 let overlay=sky==='stormy'?'<path d="M127 16L74 94L105 95L74 161L157 72H128L165 16Z" fill="#ffdf81"/>':sky==='windy'?'<path class="float" d="M33 87H154C206 87 166 32 148 63M73 109H188C227 109 197 156 185 128M9 132H120" stroke="white" stroke-width="10" fill="none" stroke-linecap="round"/>':sky==='cloudy'?wrap(25,60,1.5,cloud)+wrap(535,72,1.24,cloud):'';
 if(mode==='finish')overlay+=times(4,i=>`<path d="M280 ${367+i*10}Q435 ${-250+i*21} 690 ${270+i*10}" fill="none" stroke="${['#f68583','#f9d982','#88d8bf','#bba2fa'][i]}" stroke-width="11"/>`);
 return `<svg class="sky" aria-hidden="true" viewBox="0 0 760 424" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${bg}${overlay}${content}${flakes}${extra.temp?`<g transform="translate(98 176)"><rect x="-30" y="-99" width="60" height="196" rx="30" fill="#fff6e3"/><path d="M0 66V${extra.temp==='hot'?-68:38}" stroke="${extra.temp==='hot'?'#f5694e':'#6368ca'}" stroke-linecap="round" stroke-width="21"/>${dot(0,64,23,extra.temp==='hot'?'#f5694e':'#6368ca')}</g>`:''}</svg>`;
}

