// 3D presents for the Market Stall: simple faceted shapes in matte, gouache-like colours.
// Gifts.show(box, index) puts a present into an element; it needs lib/three.min.js.
window.Gifts=(()=>{
  const T=THREE,C={red:'#c5352c',dark:'#8f1f1f',cream:'#fbeed6',gold:'#e0a93a',light:'#f6cf6a',green:'#2f7a4f',pine:'#1f5a3a',navy:'#22315e',brown:'#7a4322',ginger:'#a9652f',nut:'#5e2a13',skin:'#eab58c',pink:'#d9827a',sky:'#bfe0ee',white:'#fffaf0',wax:'#e8a58e',orange:'#ee8d33'};
  // paint grain, shared by every surface
  const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,128,128);
  let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<2600;i++){const v=205+rnd()*50|0;g.fillStyle=`rgba(${v},${v},${v},.5)`;g.fillRect(rnd()*128,rnd()*128,1+rnd()*5,1)}
  const grain=new T.CanvasTexture(cv);grain.wrapS=grain.wrapT=T.RepeatWrapping;
  const mats={},mat=c=>mats[c]=mats[c]||new T.MeshLambertMaterial({color:C[c]||c,map:grain,flatShading:true});
  const box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h,n=12,open)=>new T.CylinderGeometry(a,b,h,n,1,!!open),ball=(r,d=1)=>new T.IcosahedronGeometry(r,d),ring=(r,t,arc=6.283)=>new T.TorusGeometry(r,t,6,18,arc);
  const slab=(pts,d,b=.05)=>{const s=new T.Shape();pts(s);const e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:7});e.translate(0,0,-d/2);return e};
  const add=(G,geo,c,p=[0,0,0],r=[0,0,0],s=[1,1,1])=>{const m=new T.Mesh(geo,typeof c==='string'?mat(c):c);m.position.set(...p);m.rotation.set(...r);m.scale.set(...s);G.add(m);return m};
  const starShape=(R,r,n=5)=>s=>{for(let i=0;i<=n*2;i++){const a=Math.PI/2+i*Math.PI/n,q=i%2?r:R;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}};
  const MAKE=[
  G=>{ // hot apple punch
    add(G,cyl(.72,.58,1.5,10),'red');add(G,cyl(.735,.72,.22,10),'cream',[0,.42,0]);add(G,cyl(.76,.76,.1,10),'dark',[0,.76,0]);add(G,cyl(.66,.66,.04,10),'orange',[0,.82,0]);
    add(G,ring(.38,.1,3.6),'red',[.72,.02,0],[0,0,-1.8]);add(G,cyl(.34,.34,.08,12),'light',[-.2,.98,.1],[1.1,0,.5]);add(G,cyl(.27,.27,.1,12),'orange',[-.2,.98,.1],[1.1,0,.5]);
    add(G,cyl(.06,.06,1.1,6),'brown',[.25,1.05,-.1],[.2,0,-.35]);add(G,cyl(.05,.05,1,6),'ginger',[.35,1,.08],[-.1,0,-.45]);
    for(const a of[.4,2.5,4.6])add(G,slab(starShape(.17,.075),.03,0),'cream',[Math.cos(a)*.625,-.1,Math.sin(a)*.625],[0,Math.PI/2-a,0])},
  G=>{ // gingerbread heart
    const h=k=>s=>{s.moveTo(0,-.95*k);s.bezierCurveTo(-.5*k,-.5*k,-1.15*k,-.1*k,-1.05*k,.45*k);s.bezierCurveTo(-.95*k,1.02*k,-.2*k,1.02*k,0,.5*k);s.bezierCurveTo(.2*k,1.02*k,.95*k,1.02*k,1.05*k,.45*k);s.bezierCurveTo(1.15*k,-.1*k,.5*k,-.5*k,0,-.95*k)};
    add(G,slab(h(1),.26,.08),'ginger');const s=new T.Shape();h(.84)(s);
    s.getSpacedPoints(26).forEach(q=>{for(const z of[.23,-.23])add(G,ball(.062,0),'white',[q.x,q.y,z])});
    for(const z of[1,-1]){add(G,slab(starShape(.3,.13,6),.05,.01),'white',[0,.12,.23*z]);add(G,ball(.08,0),'red',[0,.12,.29*z]);add(G,ball(.07,0),'red',[-.5,.3,.23*z]);add(G,ball(.07,0),'red',[.5,.3,.23*z]);add(G,ball(.07,0),'green',[0,-.42,.23*z])}
    add(G,ring(.26,.035),'red',[0,.86,0],[0,.5,0])},
  G=>{ // glass bauble
    add(G,ball(.95,2),'red');add(G,cyl(.2,.24,.24,8),'gold',[0,1,0]);add(G,ring(.14,.035),'gold',[0,1.22,0]);
    for(const y of[-.36,.36])add(G,ring(.89,.045),'light',[0,y,0],[Math.PI/2,0,0]);
    for(let i=0;i<4;i++){const a=i*Math.PI/2;add(G,slab(starShape(.3,.11,4),.06,0),'cream',[Math.sin(a)*.93,0,Math.cos(a)*.93],[0,a,0])}
    for(let i=0;i<10;i++){const a=i*.628;for(const y of[-.62,.62])add(G,ball(.045,0),'light',[Math.sin(a)*.74,y,Math.cos(a)*.74])}},
  G=>{ // red mittens
    const m=s=>{s.moveTo(-.36,-.5);s.lineTo(-.4,.35);s.quadraticCurveTo(-.38,.85,0,.85);s.quadraticCurveTo(.38,.85,.4,.35);s.lineTo(.4,.18);s.lineTo(.62,.42);s.quadraticCurveTo(.86,.48,.8,.24);s.lineTo(.4,-.28);s.lineTo(.36,-.5);s.closePath()};
    for(const k of[1,-1]){const H=new T.Group();add(H,slab(m,.3,.09),'red');add(H,box(.95,.36,.52),'cream',[0,-.68,0]);for(const x of[-.3,-.1,.1,.3])add(H,box(.04,.3,.54),'dark',[x,-.68,0]);
      for(const z of[.25,-.25]){for(const a of[0,1.047,2.094])add(H,box(.46,.055,.03),'cream',[0,.28,z],[0,0,a])}
      H.position.set(-.55*k,.05*k,.12*k);H.rotation.set(0,k<0?Math.PI:0,.16*k);G.add(H)}
    const c=new T.QuadraticBezierCurve3(new T.Vector3(-.5,-.85,0),new T.Vector3(0,-1.35,.3),new T.Vector3(.5,-.9,0));add(G,new T.TubeGeometry(c,12,.03,5),'cream')},
  G=>{ // roasted chestnuts
    add(G,cyl(.8,.25,1.45,10),'cream',[0,-.35,0]);for(let i=0;i<5;i++){const a=i*1.257;add(G,box(.13,1.48,.05),'red',[Math.sin(a)*.53,-.35,Math.cos(a)*.53],[0,0,0]).setRotationFromEuler(new T.Euler(.365,a,0,'YXZ'))}
    const nut=(x,y,z,r,q)=>{const N=new T.Group();add(N,ball(.3,1),'nut',[0,0,0],[0,0,0],[1,.86,.82]);add(N,ball(.2,1),'skin',[0,-.15,0],[0,0,0],[1.05,.5,.95]);add(N,cyl(0,.09,.16,6),'nut',[0,.29,0]);N.position.set(x,y,z);N.rotation.set(r,q,r*.7);G.add(N)};
    [[-.38,.48,.25,.5,0],[.3,.5,.34,-.6,1],[.02,.5,-.42,.9,2],[-.45,.48,-.25,-1,1],[.46,.48,-.18,1.6,2],[0,.78,.05,.3,0],[.28,.72,-.05,-.9,3]].forEach(q=>nut(...q))},
  (G,L)=>{ // snow globe
    add(G,cyl(.72,.86,.32,10),'brown',[0,-.98,0]);add(G,cyl(.66,.72,.12,10),'gold',[0,-.78,0]);add(G,slab(starShape(.13,.055),.03,0),'light',[0,-.98,.82],[-.4,0,0]);
    add(G,new T.SphereGeometry(.86,14,8,0,6.283,1.9,1.25),'white',[0,.05,0]);add(G,cyl(.78,.7,.12,14),'white',[0,-.28,0]);
    const tree=(x,z,k)=>{add(G,cyl(.04*k,.05*k,.2*k,5),'brown',[x,-.15,z]);for(let i=0;i<3;i++)add(G,cyl(0,(.3-i*.07)*k,.32*k,7),i%2?'green':'pine',[x,-.02+i*.2*k,z]);add(G,ball(.05*k,0),'light',[x,.6*k-.01,z])};
    tree(-.28,.05,1.05);tree(.42,-.3,.7);add(G,box(.34,.3,.3),'pink',[.2,-.08,.18]);add(G,cyl(0,.32,.24,4),'white',[.2,.18,.18],[0,.785,0]);add(G,box(.1,.12,.02),'light',[.2,-.06,.34]);
    const fl=[];for(let i=0;i<70;i++){const m=add(G,ball(.022,0),'white');m.userData={a:rnd()*6.28,r:Math.sqrt(rnd())*.62,y:rnd()*1.1-.25,s:.12+rnd()*.12};fl.push(m)}
    add(G,new T.SphereGeometry(.92,20,14),new T.MeshLambertMaterial({color:C.sky,transparent:true,opacity:.2,depthWrite:false}),[0,.05,0]);
    add(G,new T.SphereGeometry(.2,8,6),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.35,depthWrite:false}),[-.42,.55,.6],[0,0,.7],[1.2,.45,.2]);
    let wild=1;L.shake=v=>{wild=Math.min(7,wild+v)};L.tick=(t,d)=>{wild+=(1-wild)*Math.min(1,d*.7);fl.forEach((m,i)=>{const u=m.userData;u.a+=d*(.15+(wild-1)*.9);u.y+=d*(wild>1.8?Math.sin(t*3+i)*.9*(wild-1)*.35:-u.s);if(u.y<-.22)u.y=wild>1.8?-.2:.78;if(u.y>.8)u.y=.78;const R=Math.min(u.r,Math.sqrt(Math.max(.02,.74-(u.y-.05)**2)));m.position.set(Math.cos(u.a)*R,u.y,Math.sin(u.a)*R)})}},
  G=>{ // candy canes
    const cane=k=>{const H=new T.Group(),P=new T.CurvePath();P.add(new T.LineCurve3(new T.Vector3(0,-1.1,0),new T.Vector3(0,.55,0)));
      const arc=[];for(let i=0;i<=16;i++){const a=Math.PI-i/16*3.5;arc.push(new T.Vector3(.36+Math.cos(a)*.36,.55+Math.sin(a)*.4,0))}P.add(new T.CatmullRomCurve3(arc));
      const n=22,up=new T.Vector3(0,1,0);for(let i=0;i<n;i++){const a=P.getPointAt(i/n),b=P.getPointAt((i+1)/n),m=add(H,cyl(.14,.14,a.distanceTo(b)*1.12,8),i%2?'white':'red');m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())}
      H.scale.x=k;H.position.set(-.12*k,0,k*.13);H.rotation.z=-.42*k;return H};
    G.add(cane(1),cane(-1));for(const k of[1,-1]){add(G,ball(.24,0),'green',[.27*k,-.22,.32],[0,0,.4*k],[1.25,.75,.5]);add(G,box(.15,.6,.05),'green',[.17*k,-.6,.32],[0,0,.35*k])}add(G,ball(.13,0),'pine',[0,-.22,.38])},
  G=>{ // warm socks
    const m=s=>{s.moveTo(-.34,.6);s.lineTo(-.34,-.4);s.quadraticCurveTo(-.36,-.95,.1,-.95);s.lineTo(.62,-.95);s.quadraticCurveTo(.98,-.9,.92,-.58);s.quadraticCurveTo(.85,-.36,.5,-.36);s.quadraticCurveTo(.32,-.3,.32,-.1);s.lineTo(.32,.6);s.closePath()};
    for(const k of[1,-1]){const H=new T.Group();add(H,slab(m,.3,.09),'green');add(H,box(.92,.38,.56),'red',[0,.76,0]);for(const x of[-.32,-.11,.11,.32])add(H,box(.05,.34,.58),'cream',[x,.76,0]);
      add(H,box(.88,.1,.52),'cream',[-.01,.3,0]);add(H,box(.88,.1,.52),'red',[-.01,.12,0]);add(H,box(.86,.1,.52),'cream',[-.01,-.06,0]);for(const z of[.25,-.25])add(H,slab(starShape(.15,.06,6),.03,0),'cream',[.05,-.55,z]);
      H.position.set(-.2-.05*k,.1*k,.36*k);H.rotation.set(0,-.12*k,.07*k);G.add(H)}},
  G=>{ // wooden nutcracker
    add(G,box(1.1,.16,.8),'green',[0,-1.3,0]);for(const k of[1,-1]){add(G,box(.3,.34,.44),'navy',[.2*k,-1.05,.03]);add(G,box(.27,.34,.3),'cream',[.2*k,-.72,0]);add(G,cyl(.11,.12,.66,7),'red',[.47*k,-.16,0],[0,0,.1*k]);add(G,ball(.12,0),'skin',[.51*k,-.53,0]);add(G,box(.24,.08,.36),'light',[.4*k,.2,0]);add(G,box(.07,.07,.03),'navy',[.13*k,.63,.27]);add(G,box(.18,.07,.05),'white',[.1*k,.43,.28],[0,0,-.25*k])}
    add(G,box(.72,.8,.46),'red',[0,-.18,0]);add(G,box(.74,.12,.48),'navy',[0,-.46,0]);add(G,box(.16,.14,.03),'light',[0,-.46,.25]);for(const y of[.1,-.08,-.26]){add(G,ball(.05,0),'light',[0,y,.25]);add(G,box(.42,.035,.02),'light',[0,y,.235])}
    add(G,box(.52,.58,.46),'skin',[0,.5,0]);add(G,box(.56,.42,.12),'white',[0,.42,-.24]);add(G,ball(.06,0),'pink',[0,.53,.28]);add(G,box(.24,.09,.03),'white',[0,.34,.24]);add(G,slab(s=>{s.moveTo(-.2,0);s.lineTo(.2,0);s.lineTo(0,-.36);s.closePath()},.1,.02),'white',[0,.28,.24]);
    add(G,box(.64,.08,.6),'light',[0,.8,.04]);add(G,cyl(.3,.27,.56,10),'navy',[0,1.1,0]);add(G,cyl(.31,.31,.07,10),'light',[0,1.37,0]);add(G,slab(starShape(.12,.05),.03,0),'light',[0,1.08,.29]);add(G,cyl(.02,.07,.3,6),'red',[0,1.52,0])},
  (G,L)=>{ // scented candle
    add(G,cyl(.98,.86,.14,14),'gold',[0,-.98,0]);add(G,cyl(.56,.58,1.5,10),'wax',[0,-.2,0]);add(G,cyl(.6,.6,.46,10),'red',[0,-.28,0]);add(G,cyl(.46,.5,.06,10),'cream',[0,.56,0]);add(G,cyl(.02,.02,.2,5),'nut',[0,.66,0]);
    add(G,slab(starShape(.17,.07),.04,0),'light',[0,-.28,.6]);
    for(let i=0;i<9;i++){const a=i*.698;add(G,cyl(0,.12,.46,5),i%2?'pine':'green',[Math.sin(a)*.72,-.86,Math.cos(a)*.72],[Math.cos(a)*1.25,0,-Math.sin(a)*1.25]);if(i%3===0)for(const q of[-.09,.09])add(G,ball(.075,0),'red',[Math.sin(a+q)*.76,-.74,Math.cos(a+q)*.76])}
    const F=new T.Group();add(F,new T.SphereGeometry(.13,8,6),new T.MeshBasicMaterial({color:'#ffb23e'}),[0,0,0],[0,0,0],[1,1.25,1]);add(F,cyl(0,.115,.3,8),new T.MeshBasicMaterial({color:'#ffb23e'}),[0,.24,0]);add(F,ball(.07,1),new T.MeshBasicMaterial({color:'#fff3b8'}),[0,-.03,.07]);F.position.y=.86;G.add(F);
    L.tick=t=>{F.scale.set(1+Math.sin(t*9)*.05,1+Math.sin(t*13)*.1+Math.sin(t*7)*.05,1);F.rotation.z=Math.sin(t*5)*.07}},
  G=>{ // golden star
    const v=[],R=1.15,r=.5,z=.36;for(let i=0;i<10;i++){const p=k=>{const a=Math.PI/2+k*Math.PI/5,q=k%2?r:R;return[Math.cos(a)*q,Math.sin(a)*q,0]},a=p(i),b=p(i+1);v.push(...a,...b,0,0,z,...b,...a,0,0,-z)}
    for(const half of[0,1]){const q=[];for(let i=0;i<20;i++)if((i>>1)%2===half)q.push(...v.slice(i*9,i*9+9));const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(q,3));e.setAttribute('uv',new T.Float32BufferAttribute(Array.from({length:q.length/3*2},(_,k)=>(k%5)/4),2));e.computeVertexNormals();add(G,e,half?'light':'gold',[0,.3,0])}
    for(let i=0;i<5;i++){const a=Math.PI/2+i*1.257;add(G,ball(.07,0),'cream',[Math.cos(a)*1.16,.3+Math.sin(a)*1.16,0])}
    for(let i=0;i<4;i++)add(G,ring(.15+i*.05,.035),'gold',[0,-.42-i*.2,0],[Math.PI/2,0,0]);add(G,cyl(.1,.1,.3,6),'gold',[0,-.24,0])},
  (G,L)=>{ // toy train
    const W=[];const wheel=(x,z,r)=>{const w=new T.Group();add(w,cyl(r,r,.1,12),'navy',[0,0,0],[Math.PI/2,0,0]);add(w,cyl(r*.45,r*.45,.13,6),'light',[0,0,0],[Math.PI/2,0,0]);add(w,box(r*1.5,.05,.12),'light');w.position.set(x,-.5,z);G.add(w);W.push(w)};
    add(G,box(1.36,.14,.62),'dark',[-.52,-.34,0]);add(G,cyl(.29,.29,.8,10),'green',[-.8,-.02,0],[0,0,Math.PI/2]);add(G,cyl(.31,.31,.09,10),'light',[-1.2,-.02,0],[0,0,Math.PI/2]);add(G,ball(.08,0),'light',[-1.27,-.02,0]);
    add(G,cyl(.15,.09,.34,8),'navy',[-1,.4,0]);add(G,cyl(.17,.17,.07,8),'light',[-1,.58,0]);add(G,ball(.12,1),'light',[-.62,.3,0]);add(G,box(.5,.78,.6),'red',[-.12,.12,0]);add(G,box(.62,.09,.74),'navy',[-.12,.55,0]);for(const z of[.31,-.31])add(G,box(.26,.24,.02),'light',[-.12,.26,z]);
    add(G,cyl(.34,.06,.24,4),'light',[-1.24,-.42,0],[0,.785,0],[.6,1,1]);add(G,box(.3,.06,.08),'nut',[.3,-.36,0]);add(G,box(.86,.12,.6),'dark',[.84,-.34,0]);add(G,box(.86,.26,.05),'green',[.84,-.18,.29]);add(G,box(.86,.26,.05),'green',[.84,-.18,-.29]);for(const x of[.43,1.25])add(G,box(.05,.26,.6),'green',[x,-.18,0]);
    add(G,box(.4,.4,.4),'cream',[.66,.02,0],[0,.2,0]);add(G,box(.42,.42,.08),'red',[.66,.02,0],[0,.2,0]);add(G,box(.28,.3,.3),'red',[1.05,-.03,.05],[0,-.3,0]);add(G,box(.07,.32,.32),'light',[1.05,-.03,.05],[0,-.3,0]);
    for(const z of[.36,-.36]){wheel(-.95,z,.19);wheel(-.52,z,.19);wheel(-.08,z,.22);wheel(.6,z,.17);wheel(1.08,z,.17)}
    G.scale.setScalar(.92);L.tick=(t,d,v)=>W.forEach(w=>w.rotation.z+=d*(1+Math.abs(v)*2))}];
  let R=null,scene,cam,holder,fire,cur=null,raf=0;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const boot=()=>{R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));scene=new T.Scene();cam=new T.PerspectiveCamera(32,1,.1,30);cam.position.set(0,.55,6.1);cam.lookAt(0,0,0);
    scene.add(new T.HemisphereLight('#fff1d8','#5a4a6a',1.75));const a=new T.DirectionalLight('#ffe2b0',2.5);a.position.set(-3,4,5);scene.add(a);const b=new T.DirectionalLight('#8fb0ff',.7);b.position.set(4,1,-3);scene.add(b);fire=new T.DirectionalLight('#ff8a3a',.9);fire.position.set(-5,-1,2.5);scene.add(fire);holder=new T.Group();scene.add(holder)};
  const drop=()=>{cancelAnimationFrame(raf);if(cur){holder.remove(cur.G);cur.G.traverse(o=>o.geometry&&o.geometry.dispose())}cur=null};
  return {count:MAKE.length,show(el,i){
    if(!R)boot();drop();const G=new T.Group(),L={};MAKE[i](G,L);holder.add(G);const c=R.domElement;el.appendChild(c);c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','A 3D present. Drag it or use the arrow keys to turn it.');
    let ry=i===11?.5:-.45,rx=.12,vy=0,vx=0,down=null,free=!calm,last=performance.now(),born=last;const me=cur={G};
    const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};size();
    c.onpointerdown=e=>{down=[e.clientX,e.clientY];free=false;try{c.setPointerCapture(e.pointerId)}catch(x){}c.classList.add('grab')};
    c.onpointermove=e=>{if(!down)return;const dx=e.clientX-down[0],dy=e.clientY-down[1];down=[e.clientX,e.clientY];vy=dx*.011;vx=dy*.008;ry+=vy;rx+=vx;if(L.shake)L.shake(Math.min(.5,(Math.abs(dx)+Math.abs(dy))*.012))};
    c.onpointerup=c.onpointercancel=()=>{down=null;c.classList.remove('grab')};
    c.onkeydown=e=>{const k={ArrowLeft:[-.3,0],ArrowRight:[.3,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];if(!k)return;e.preventDefault();free=false;ry+=k[0];rx+=k[1];if(L.shake)L.shake(.8)};
    const loop=now=>{if(cur!==me)return;if(!c.isConnected||c.parentNode!==el){drop();return}const d=Math.min(.05,(now-last)/1000);last=now;
      if(R.domElement.width!==Math.round(el.clientWidth*R.getPixelRatio()))size();
      if(!down){vy*=.94;vx*=.9;ry+=vy;rx+=vx}if(free)ry+=d*.45;rx=Math.max(-.75,Math.min(.95,rx));
      const q=calm?1:Math.min(1,(now-born)/450),z=1-(1-q)**3;holder.scale.setScalar(.55+.45*z);holder.rotation.set(rx,ry,0);holder.position.y=.02+(calm?0:Math.sin(now/900)*.035);
      if(!calm)fire.intensity=.9+Math.sin(now/170)*.14+Math.sin(now/71)*.1; // firelight
      if(L.tick)L.tick(now/1000,calm&&!down?0:d,vy*8);R.render(scene,cam);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    return {turn:(y,x=0)=>{free=false;ry=y;rx=x}}},
    stop:drop};
})();
