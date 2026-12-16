/**
 * Moon Meadow unicorn: original mesh character, no asset loading required.
 * `createMoonpony(THREE)` → { group, update, dispose }.
 * +Z forward; origin is on the ground between its hooves. World owns rotation,
 * translation and the jump trajectory. update(dt, { moving, jumping, speed })
 * takes seconds. Optional speed (0–1) tunes the gait; moving defaults from speed.
 */
export function createMoonpony(T, options = {}) {
    const { Vector3: V, Group, Color, Mesh, BufferGeometry, Float32BufferAttribute } = T;
    const root = new Group();
    root.name = 'Moonpony • traveling root';
    root.scale.setScalar(options.scale ?? 1);
    const mat = new T.MeshStandardMaterial({ color:0xffffff, vertexColors:true, roughness:0.72, metalness:0.0 });
    const geoms = new Set();
    function part(parent,name,x=0,y=0,z=0) {
        const g=new Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g;
    }
    function builder(p, name) {
        const pos=[], nrm=[], rgb=[], ix=[];
        const trans=new T.Matrix4(), norm=new T.Matrix3(), rot=new T.Quaternion(), a=new V(), b=new V(), sc=new V(), off=new V(), base=new Color();
        function add(g,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
            off.set(x,y,z);sc.set(sx,sy,sz);rot.setFromEuler(new T.Euler(rx,ry,rz));
            trans.compose(off,rot,sc);norm.getNormalMatrix(trans);
            const P=g.attributes.position,N=g.attributes.normal,num=pos.length/3,Col=g.attributes.color;
            base.set(c ?? 0xffffff);
            for(let i=0;i<P.count;i++){
                a.fromBufferAttribute(P,i).applyMatrix4(trans);b.fromBufferAttribute(N,i).applyNormalMatrix(norm);
                pos.push(a.x,a.y,a.z);nrm.push(b.x,b.y,b.z);
                if(Col)rgb.push(Col.getX(i),Col.getY(i),Col.getZ(i));else rgb.push(base.r,base.g,base.b);
            }
            if(g.index){for(let j=0;j<g.index.count;j++)ix.push(num+g.index.getX(j));}
            else {for(let j=0;j<P.count;j++)ix.push(num+j);}
            if(!shared.has(g))g.dispose();
        }
        function end(){
            if(!ix.length)return;
            const g=new BufferGeometry();
            g.setAttribute('position',new Float32BufferAttribute(pos,3));
            g.setAttribute('normal',new Float32BufferAttribute(nrm,3));
            g.setAttribute('color',new Float32BufferAttribute(rgb,3));
            g.setIndex(ix);
            g.computeBoundingSphere();
            geoms.add(g);
            const m=new Mesh(g,mat);m.name=name;m.castShadow=options.castShadow === true;
            p.add(m);return m;
        }
        return {add,end};
    }
    const sphere=new T.SphereGeometry(1,20,13);
    const small=new T.SphereGeometry(1,12,8);
    const shared = new Set([sphere,small]);
    const puff=(B,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,light=false)=>
        B.add(light?small:sphere,c,x,y,z,sx,sy,sz,rx,ry,rz);
    const v=a=>new V(...a);
    // Variable-radius, beveled color ribbons following a spline.
    function braid(points,radii,start,end,aspect=1,sides=8,len=16,stripes=null) {
        const spline=new T.CatmullRomCurve3(points.map(v),false,'centripetal');
        const frames=spline.computeFrenetFrames(len,false), pa=[], col=[], ind=[];
        const c0=new Color(start), c1=new Color(end), cr=new Color(), pos=new V();
        for(let i=0;i<=len;i++){
            const t=i/len,k=t*(radii.length-1),j=Math.min(radii.length-2,Math.floor(k)),r=T.MathUtils.lerp(radii[j],radii[j+1],k-j);
            const at=spline.getPointAt(t);
            for(let s=0;s<sides;s++){
                const w=s/sides*Math.PI*2;
                pos.copy(at).addScaledVector(frames.normals[i],Math.cos(w)*r).addScaledVector(frames.binormals[i],Math.sin(w)*r*aspect);
                pa.push(pos.x,pos.y,pos.z);
                if(stripes){
                    const u=(s/sides+t*.32+1)%1,sample=stripes.find(([stop])=>u<stop) || stripes[0];
                    cr.set(sample[1]).lerp(new Color(sample[2]),t);
                }else{cr.copy(c0).lerp(c1,t);}
                col.push(cr.r,cr.g,cr.b);
                if(i){
                    const d=(i-1)*sides+s,e=(i-1)*sides+(s+1)%sides;
                    ind.push(d,e,d+sides,e,e+sides,d+sides);
                }
            }
        }
        for(let s=1;s<sides-1;s++){
            ind.push(0,s+1,s,len*sides,len*sides+s,len*sides+s+1);
        }
        const g=new BufferGeometry();
        g.setAttribute('position',new Float32BufferAttribute(pa,3));g.setAttribute('color',new Float32BufferAttribute(col,3));g.setIndex(ind);
        g.computeVertexNormals();return g;
    }
    function plushRings(def) {
        const samples = def.map(([z,y])=>new V(z,y,0)), sizes=def.map(([, ,rx,ry])=>new V(rx,ry,0));
        const axis=new T.CatmullRomCurve3(samples,false,'catmullrom',.42), size=new T.CatmullRomCurve3(sizes,false,'catmullrom',.42);
        const cols=new Color(), top=new Color(0xfffaf7), bottom=new Color(0xe4cbea), pos=[],clr=[],ind=[],steps=26, sides=28;
        for(let i=0;i<=steps;i++){
            const t=i/steps,{x:z,y:cy}=axis.getPoint(t),{x:rx,y:ry}=size.getPoint(t);
            for(let s=0;s<sides;s++){
                const w=s/sides*Math.PI*2,l=Math.sin(w);
                pos.push(rx*Math.cos(w),cy+ry*l,z);
                cols.copy(bottom).lerp(top,Math.min(1,Math.max(0,l*.75+.55)));
                clr.push(cols.r,cols.g,cols.b);
                if(i){
                    const d=(i-1)*sides+s,e=(i-1)*sides+(s+1)%sides;
                    ind.push(d,e,d+sides,e,e+sides,d+sides);
                }
            }
        }
        for(let i=1;i<sides-1;i++)ind.push(0,i+1,i,steps*sides,steps*sides+i,steps*sides+i+1);
        const g=new BufferGeometry();
        g.setAttribute('position',new Float32BufferAttribute(pos,3));
        g.setAttribute('color',new Float32BufferAttribute(clr,3));g.setIndex(ind);g.computeVertexNormals();return g;
    }
    function tapered(B,start,end,x1,x2,color,segments=12) {
        const a=v(start),b=v(end),d=b.clone().sub(a),y=new V(0,1,0);
        const g=new T.CylinderGeometry(x2,x1,d.length(),segments,2);
        g.applyQuaternion(new T.Quaternion().setFromUnitVectors(y,d.normalize()));
        const p=a.lerp(b,0.5); B.add(g,color,p.x,p.y,p.z);
    }
    function star(B,c,x,y,z,s,fromSide=0){
        const shape=new T.Shape();
        for(let i=0;i<10;i++){
            const a=(i/5+.5)*Math.PI,d=(i%2?.49:1)*s;
            if(i===0)shape.moveTo(Math.cos(a)*d,Math.sin(a)*d);else shape.lineTo(Math.cos(a)*d,Math.sin(a)*d);
        }
        shape.closePath();
        B.add(new T.ExtrudeGeometry(shape,{ depth:s*.15,curveSegments:2,steps:1,bevelEnabled:true,bevelSize:s*.075,bevelThickness:s*.067,bevelSegments:1 }),c,x,y,z,1,1,1,0,fromSide,0);
    }
    const c={
        cream:0xfff8f2, pearl:0xfff3fc, warm:0xffeed9, mauve:0xac6ecd, plum:0x764686,
        lightLav:0xe8c5fa, pink:0xff83c0, darkPink:0xe757a5, gold:0xffba39, glint:0xffe6a3,
        lavender:0xad80df, deepTaffy:0x9a62c8, cyan:0x7cead9, peach:0xffc694,
        iris:0x6d50b7, pupil:0x28193b, muzzle:0xffaebf, nostril:0x7e4c71, inner:0xffa2bb, white:0xffffff,
    };
    const rig=part(root,'body control',0,.008,0);
    const body=builder(rig,'pearl body and stars');
    body.add(plushRings([
        [-.687,.782,.003,.004],[-.65,.772,.14,.158],[-.52,.766,.256,.238],
        [-.39,.753,.299,.274],[-.16,.727,.296,.265],[.07,.728,.273,.272],
        [.26,.745,.264,.296],[.41,.789,.218,.268],[.54,.824,.133,.175],[.598,.853,.001,.002],
    ]),null);
    // Marking is on the rump on both sides, visible as the camera turns.
    for(const hand of [-1,1]){
        star(body,c.gold,hand*.298,.802,-.403,.085,hand*Math.PI/2);
        star(body,c.pink,hand*.296,.862,-.296,.035,hand*Math.PI/2);
        puff(body,c.glint,hand*.312,.762,-.345,.012,.013,.012,0,0,0,true);
    }
    body.end();
    const neck=part(rig,'neck',0,.783,.26), neckF=builder(neck,'neck and mane');
    puff(neckF,c.pearl,0,.259,.055,.189,.300,.204,.31);
    const bm=(pts,rad,start,end,asp)=>neckF.add(braid(pts,rad,start,end,asp),null);
    bm([[0,.357,-.09],[0,.298,-.163],[.011,.169,-.19],[.048,.033,-.261],[.10,-.015,-.399]], [.12,.14,.132,.095,.006], c.pink,c.deepTaffy);
    bm([[.094,.333,-.071],[.143,.258,-.106],[.152,.167,-.172],[.103,.063,-.243],[.151,-.017,-.348]], [.069,.068,.071,.061,.006],c.peach,c.darkPink);
    bm([[-.082,.315,-.105],[-.115,.225,-.139],[-.12,.13,-.199],[-.167,.055,-.268],[-.119,-.017,-.36]], [.064,.082,.065,.060,.005],c.cyan,c.lavender);
    neckF.end();
    const head=part(neck,'head',0,.338,.15), face=builder(head,'face, mane, horn and glints');
    puff(face,c.cream,0,.061,.027,.275,.253,.3,-.08);
    puff(face,c.pearl,0,.028,.147,.259,.196,.222);
    puff(face,c.muzzle,0,-.074,.304,.197,.114,.181,-.12);
    puff(face,0xffd0d5,0,-.087,.358,.16,.086,.129,-.15);
    for(const hand of [-1,1]){
        puff(face,c.nostril,hand*.089,-.041,.448,.019,.012,.008,0,hand*.37,.2*hand,true);
        puff(face,c.pink,hand*.203,-.048,.258,.046,.039,.023,0,.44*hand,0,true);
    }
    face.add(braid([[-.072,-.106,.474],[-.044,-.123,.473],[0,-.127,.474],[.044,-.123,.473],[.072,-.106,.474]], [.003,.0056,.0057,.0056,.003],c.nostril,c.nostril,1,6,8),null);
    const hm=(pts,rad,start,end,asp)=>face.add(braid(pts,rad,start,end,asp),null);
    hm([[-.135,.194,-.139],[-.1,.254,-.047],[.056,.259,.128],[.173,.188,.239],[.23,.141,.182]], [.095,.108,.103,.071,.004],c.peach,c.pink,1.04);
    hm([[-.175,.183,-.043],[-.112,.244,.09],[.056,.229,.208],[.134,.144,.281],[.207,.127,.241]], [.047,.068,.071,.059,.006],c.pink,c.darkPink,1);
    hm([[-.098,.213,-.113],[-.155,.187,.079],[-.221,.133,.122],[-.243,.029,.061]], [.07,.079,.059,.004],c.lavender,c.cyan,.88);
    star(face,c.gold,-.16,.196,.205,.071,-.4);
    puff(face,c.glint,-.16,.199,.232,.023,.022,.015,0,0,0,true);
    const hornBase=[0,.229,.228],tip=[0,.522,.363];
    tapered(face,hornBase,tip,.065,.004,c.gold);
    const d=v(tip).sub(v(hornBase)).normalize(), perp=new V(0,-d.z,d.y), coil=[], rad=[];
    for(let i=0;i<=38;i++){
        const f=.04+.924*i/38,theta=f*Math.PI*7.0,r=.065*(1-f)+.004*f;
        const at=v(hornBase).lerp(v(tip),f).addScaledVector(perp,Math.sin(theta)*(r+.0015));
        coil.push([Math.cos(theta)*(r+.0015),at.y,at.z]);
        rad.push((1-f)*.0035+.0024);
    }
    face.add(braid(coil,rad,c.glint,c.glint,1,7,48),null);
    puff(face,c.glint,0,.521,.363,.010,.014,.010,0,0,0,true);
    face.end();
    const eyes=[], ears=[];
    for(const hand of [-1,1]){
        const eye=part(head,'eye '+hand,hand*.179,.071,.222);eye.rotation.y=hand*.66;eye.rotation.z=hand*.07;
        const b=builder(eye,'big eye • iris and catchlights');
        puff(b,c.plum,0,0,0,.080,.100,.038,0,0,0,true);
        puff(b,0xfffbf5,0,-.004,.012,.073,.088,.035,0,0,0);
        puff(b,c.iris,0,.002,.046,.048,.067,.017,0,0,0,true);
        puff(b,c.pupil,0,.003,.055,.034,.052,.014,0,0,0,true);
        puff(b,c.white,-.020,.030,.069,.019,.021,.010,0,0,0,true);
        puff(b,0xffe1f3,.024,-.027,.069,.009,.010,.005,0,0,0,true);
        b.add(braid([[-hand*.038,.067,.017],[0,.094,.015],[hand*.042,.077,.019],[hand*.075,.052,.005],[hand*.086,.065,0]], [.004,.009,.008,.006,.003],c.plum,c.plum,1,6,10),null);
        b.end();eyes.push(eye);
        const ear=part(head,'ear '+hand,hand*.186,.221,-.093);ears.push(ear);
        const E=builder(ear,'sculpted ear');
        E.add(braid([[0,-.026,0],[hand*.019,.071,0],[hand*.032,.147,.018],[hand*.015,.202,.045]], [.046,.057,.043,.002],c.cream,c.pearl,.65,9,10),null);
        puff(E,c.inner,hand*.023,.097,.038,.033,.072,.012,-.29,0,hand*-.13,true);
        E.end();
    }
    const tail=part(rig,'tail swivel',0,.848,-.602);
    const tb=builder(tail,'pastel animated tail');
    tb.add(braid([[0,0,0],[.007,.085,-.112],[.023,.106,-.25],[.047,-.001,-.399],[.141,-.175,-.456],[.252,-.236,-.44],[.313,-.23,-.52]], [.053,.087,.134,.145,.138,.074,.004],c.pink,c.deepTaffy,1,28,25,[
        [.11,c.cyan,0x77dddb],[.31,c.pink,0xd66fb7],[.44,c.peach,0xffa3ae],[.58,c.pink,0xca70c6],
        [.75,c.lavender,0x9667c2],[.86,c.pink,0xe579bd],[1,c.peach,0xd68ad9],
    ]),null);
    tb.end();
    const legs=[];
    for (const front of [true,false]){
        for (const hand of [-1,1]){
            const hip=part(rig,front?'front shoulder':'rear hip',hand*(front?.172:.199),.569,front?.342:-.443);
            const h=builder(hip,'upper leg');
            puff(h,c.pearl,0,-.106,-.008,front?.079:.102,.199,front?.083:.113,-.035);
            h.end();
            const joint=part(hip,front?'carpus':'hock',0,-.246,-.011);
            const j=builder(joint,'calf');
            puff(j,c.pearl,0,-.096,0,.067,.153,.065,.038,0,0,true);
            j.end();
            const ankle=part(joint,'ankle',0,-.235,.009);
            const a=builder(ankle,'hooves with gold trim');
            const bevel=new T.LatheGeometry([
                new T.Vector2(.0,-.087),new T.Vector2(.077,-.087),new T.Vector2(.087,-.071),
                new T.Vector2(.087,-.033),new T.Vector2(.077,-.001),new T.Vector2(.062,.014),new T.Vector2(0,.026),
            ],16);
            a.add(bevel,c.mauve,0,0,.015,1,1,1.21,.03);
            puff(a,c.glint,0,-.037,.117,.038,.009,.009,0,0,0,true);
            a.end();legs.push({hip,joint,ankle,front,hand});
        }
    }
    let time=0, phase=0, run=0, jump=0, prevJump=false, jTime=0, recover=0;
    function update(dt=0,{moving,speed,jumping=false}={}) {
        dt=Number.isFinite(dt)?Math.max(0,Math.min(dt,.064)):0;
        const desired=Number.isFinite(speed)?Math.max(0,Math.min(1,speed)):(moving?1:0);
        const damp = (a,b,r)=>a+(b-a)*(-Math.expm1(-r*dt));
        const activeJump=typeof jumping==='number' ? jumping>0 && jumping<1 : jumping===true;
        if(activeJump&&!prevJump)jTime=0;
        if(!activeJump&&prevJump)recover=1;
        prevJump=activeJump;
        time+=dt; jTime+=dt;recover=damp(recover,0,20);
        run=damp(run,desired,12);
        jump=damp(jump,activeJump?1:0,16);
        let jp=typeof jumping==='number' ? Math.min(1,Math.max(0,jumping)) : Math.min(1,jTime/.64);
        const reach=Math.sin(jp*Math.PI);
        phase+=dt*(5+run*10);
        const b=Math.sin(phase*2);
        rig.position.y=.008+.047*run*(.50-.50*b)+.018*jump*reach+.005*Math.sin(time*2.7)*(1-run);
        rig.rotation.x= .052*run*Math.sin(phase*2+.6) -.16*jump*Math.cos(jp*Math.PI) -.021*recover;
        rig.rotation.z= .034*run*Math.sin(phase);
        neck.rotation.x=-.04 + .055*run*Math.sin(phase*2+.6)+.11*jump;
        head.rotation.x=.014*Math.sin(time*2)-.08*run*Math.sin(phase*2+.35) + .038*recover;
        head.rotation.y=(1-run)*.075*Math.sin(time*1.6)+.041*run*Math.sin(phase);
        tail.rotation.y=.148*Math.sin(time*3.4)+.24*run*Math.sin(phase*.5)-.08;
        tail.rotation.z=.051*Math.sin(time*2.4)+.17*run*Math.sin(phase);
        tail.rotation.x=-.18*run-.32*jump+.1*Math.sin(time*3.4);
        for(let i=0;i<legs.length;i++){
            const {hip,joint,ankle,front,hand}=legs[i];
            const q=phase +(front?0:Math.PI*.72)+(hand>0?Math.PI:0);
            const p=Math.sin(q), power=Math.max(0,Math.sin(q+.13));
            hip.rotation.x=(front?-.032:.079)+run*.55*p+ jump*(front?-.39*reach:.4*reach);
            hip.rotation.z=hand*(.023+.04*jump);
            joint.rotation.x=(front?.074:-.136)+run*(front?.84:-.68)*power+ jump*(front?.91:-.84)*reach;
            ankle.rotation.x=-(hip.rotation.x+joint.rotation.x)*(.83-.49*jump)+.10*run*p;
        }
        const offset=(time+.36*Math.sin(time*.66))%3.81;
        const eyelid=offset<.145?Math.max(.085,Math.abs(offset-.073)/.073):1;
        for(let i=0;i<2;i++){
            const hand=i*2-1;
            eyes[i].scale.y=eyelid;
            ears[i].rotation.z=-hand*(.21+.047*Math.sin(time*5+i)+.048*run*Math.sin(phase));
            ears[i].rotation.x=.075*Math.cos(time*3.8+i) + .25*run +.22*jump;
        }
    }
    function dispose(){
        root.removeFromParent();for(const g of geoms)g.dispose();for(const g of shared)g.dispose();mat.dispose();
    }
    update(0);
    return {group:root,update,dispose};
}
