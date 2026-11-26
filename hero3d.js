/* Pod2Pod 3D hero: Three.js pod, vapor, flavor themes. Started by app.js once products.json is loaded. */
window.__initHero=function(CFG){
  const cv=document.getElementById('c'),fb=document.getElementById('fb');
  let renderer;
  try{
    if(!window.THREE)throw 0;
    renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
  }catch(e){fb.style.display='grid';return;}
  const LOGO=window.P2P_LOGO;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputEncoding=THREE.sRGBEncoding;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(34,1,.1,100);cam.position.set(0,.5,14.5);cam.lookAt(0,0,0);

  // studio environment for chrome reflections
  (function(){
    const e=document.createElement('canvas');e.width=1024;e.height=512;const g=e.getContext('2d');
    const bg=g.createLinearGradient(0,0,0,512);bg.addColorStop(0,'#2a5a99');bg.addColorStop(.5,'#0a1c36');bg.addColorStop(1,'#030a16');
    g.fillStyle=bg;g.fillRect(0,0,1024,512);g.fillStyle='#fff';
    [[80,110,150,150],[400,60,260,70],[760,110,120,200],[560,230,40,160]].forEach(r=>{g.globalAlpha=.9;g.fillRect(r[0],r[1],r[2],r[3]);});
    g.globalAlpha=.5;g.fillStyle='#5cc8ff';g.fillRect(0,300,1024,24);
    const t=new THREE.CanvasTexture(e);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;
    const p=new THREE.PMREMGenerator(renderer);scene.environment=p.fromEquirectangular(t).texture;p.dispose();
  })();

  scene.add(new THREE.AmbientLight(0x6f8fbf,.5));
  const key=new THREE.DirectionalLight(0xffffff,1.2);key.position.set(4,6,8);scene.add(key);
  const rim=new THREE.PointLight(0x22b8ff,6,30);rim.position.set(-6,2,-3);scene.add(rim);
  const glow=new THREE.PointLight(0x22b8ff,3.5,14);glow.position.set(0,2,4);scene.add(glow);

  // ---- helpers ----
  function rr(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;
    s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
    s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);
    s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
  function slab(w,h,r,d,b){const g=new THREE.ExtrudeGeometry(rr(w,h,r),{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:10,curveSegments:24});g.center();return g;}
  function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  function tex(c){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;}
  function rgba(hex,a){const c=new THREE.Color(hex);return 'rgba('+(c.r*255|0)+','+(c.g*255|0)+','+(c.b*255|0)+','+a+')';}
  function light(hex,k){return '#'+new THREE.Color(hex).lerp(new THREE.Color(0xffffff),k).getHexString();}
  function rect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
  function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  function smoke(g,w,h,hex,seed,low){
    const r=rng(seed);
    for(let i=0;i<60;i++){
      const x=r()*w,y=low?h*(.3+r()*.7):r()*h,rad=w*(.16+r()*.3),a=.06+r()*.16;
      const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,rgba(hex,a));gr.addColorStop(1,rgba(hex,0));
      g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);
    }
    g.lineCap='round';
    for(let i=0;i<9;i++){
      const x0=r()*w,y0=h*(low?.5+r()*.5:r()),L=h*(.15+r()*.2);
      g.beginPath();g.moveTo(x0,y0);
      g.bezierCurveTo(x0+(r()-.5)*w*.8,y0-L*.4,x0+(r()-.5)*w*.8,y0-L*.8,x0+(r()-.5)*w*.5,y0-L);
      g.strokeStyle=rgba(light(hex,.5),.28);g.lineWidth=3+r()*8;g.shadowColor=hex;g.shadowBlur=18;g.stroke();
    }
    g.shadowBlur=0;
  }

  const col=new THREE.Color('#22b8ff'),target=col.clone();
  const acc=[];function A(m){acc.push(m);return m;}
  const device=new THREE.Group();scene.add(device);
  const H=1.78;

  // ---- materials ----
  const chrome=new THREE.MeshStandardMaterial({color:0xe3ecf7,metalness:1,roughness:.14,envMapIntensity:1.7});
  const glass=new THREE.MeshPhysicalMaterial({color:0x040b18,metalness:.75,roughness:.08,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6});
  const podMat=new THREE.MeshPhysicalMaterial({color:0x0a1830,metalness:.3,roughness:.04,clearcoat:1,clearcoatRoughness:.02,transparent:true,opacity:.93,envMapIntensity:2});

  // ---- canvases (redrawn per flavor) ----
  const cS=mk(400,460),tS=tex(cS),cB=mk(256,256),tB=tex(cB),cF=mk(416,464),tF=tex(cF),cL=mk(512,512),tL=tex(cL);
  const logoImg=new Image();let logoOK=false,curHue=0,recolor=true;
  function drawScreen(hex){
    const g=cS.getContext('2d'),w=400,h=460;g.clearRect(0,0,w,h);
    rect(g,6,6,w-12,h-12,60);g.fillStyle='#02060f';g.fill();g.lineWidth=4;g.strokeStyle=rgba(hex,.5);g.stroke();
    g.fillStyle='#35e06b';rect(g,118,46,36,20,4);g.fill();g.fillRect(154,52,4,8);
    g.fillStyle='#fff';g.font='bold 26px Arial';g.textAlign='left';g.fillText('100%',166,64);
    g.shadowColor=hex;g.shadowBlur=26;g.font='bold 150px Arial';g.textAlign='center';g.fillText('30',165,240);
    g.font='bold 54px Arial';g.textAlign='left';g.fillText('w',262,240);
    g.shadowBlur=0;g.strokeStyle='#fff';g.lineWidth=7;rect(g,176,316,48,38,7);g.stroke();
    g.beginPath();g.arc(200,316,16,Math.PI,0);g.stroke();
    g.strokeStyle=hex;g.lineWidth=9;g.lineCap='round';g.shadowColor=hex;g.shadowBlur=16;
    g.beginPath();g.arc(70,330,70,.18*Math.PI,.5*Math.PI);g.stroke();
    g.beginPath();g.arc(330,330,70,.5*Math.PI,.82*Math.PI);g.stroke();g.shadowBlur=0;
    tS.needsUpdate=true;
  }
  function drawBtn(hex){
    const g=cB.getContext('2d');g.clearRect(0,0,256,256);
    const r=g.createRadialGradient(128,128,10,128,128,112);r.addColorStop(0,'#0a1a33');r.addColorStop(1,'#030a16');
    g.fillStyle=r;g.beginPath();g.arc(128,128,112,0,7);g.fill();
    g.strokeStyle=hex;g.lineWidth=12;g.shadowColor=hex;g.shadowBlur=26;g.beginPath();g.arc(128,128,104,0,7);g.stroke();
    g.strokeStyle=light(hex,.35);g.lineWidth=13;g.lineCap='round';
    g.beginPath();g.arc(128,134,40,-Math.PI/2+.75,-Math.PI/2-.75+Math.PI*2);g.stroke();
    g.beginPath();g.moveTo(128,72);g.lineTo(128,124);g.stroke();g.shadowBlur=0;
    tB.needsUpdate=true;
  }
  function drawFront(hex){const g=cF.getContext('2d');g.clearRect(0,0,416,464);g.save();rect(g,0,-300,416,764,190);g.clip();smoke(g,416,464,hex,7,true);g.restore();tF.needsUpdate=true;}
  function drawBadge(){
    if(!logoOK)return;
    const g=cL.getContext('2d');g.clearRect(0,0,512,512);g.save();
    g.beginPath();g.arc(256,256,256,0,7);g.clip();g.fillStyle='#061226';g.fillRect(0,0,512,512);
    if(recolor&&'filter' in g)g.filter='hue-rotate('+curHue+'deg)';
    const iw=logoImg.naturalWidth||512,ih=logoImg.naturalHeight||512,k=Math.max(512/iw,512/ih),w=iw*k,hh=ih*k;
    g.drawImage(logoImg,(512-w)/2,(512-hh)/2,w,hh);g.restore();tL.needsUpdate=true;badgeMat.opacity=1;
  }

  // ---- body (chrome frame) + glass panels ----
  device.add(new THREE.Mesh(slab(1.5,3.4,.72,.7,.08),chrome));
  const fp=new THREE.Mesh(slab(1.34,3.2,.6,.02,.012),glass);fp.position.z=.425;device.add(fp);
  const bp=new THREE.Mesh(slab(1.34,3.2,.6,.02,.012),glass);bp.position.z=-.425;device.add(bp);
  function plane(w,h,map,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:map,transparent:true,depthWrite:false}));m.position.set(x,y,z);m.rotation.y=ry||0;device.add(m);return m;}
  plane(1.3,1.45,tF,0,-.88,.455);
  plane(1.0,1.15,tS,0,.8,.46);
  plane(.62,.62,tB,0,-.05,.465);
  // logo badge on a chrome-ringed lens
  const badgeMat=new THREE.MeshBasicMaterial({map:tL,transparent:true,opacity:0});
  const badge=new THREE.Mesh(new THREE.CircleGeometry(.46,64),badgeMat);badge.position.set(0,-1.0,.47);device.add(badge);
  const lens=new THREE.Mesh(new THREE.TorusGeometry(.48,.04,16,64),chrome);lens.position.set(0,-1.0,.47);device.add(lens);
  // bottom LED bar
  const barMat=A(new THREE.MeshBasicMaterial({color:col.clone()}));
  const bar=new THREE.Mesh(slab(.42,.035,.017,.02,.008),barMat);bar.position.set(0,-1.57,.46);device.add(bar);
  // side LED strips + slider
  const stripMat=A(new THREE.MeshBasicMaterial({color:col.clone()}));
  const darkM=new THREE.MeshStandardMaterial({color:0x0a1426,metalness:.6,roughness:.2});
  [-1,1].forEach(s=>{
    const st=new THREE.Mesh(new THREE.BoxGeometry(.02,1.5,.06),stripMat);st.position.set(s*.835,-.4,0);device.add(st);
    const sl=new THREE.Mesh(new THREE.BoxGeometry(.05,.34,.13),darkM);sl.position.set(s*.84,.6,0);device.add(sl);
  });
  // pod top (tapered dark glass dome) + chrome ring
  const ps=new THREE.Shape();
  ps.moveTo(-.7,0);ps.lineTo(.7,0);ps.bezierCurveTo(.7,.7,.55,1.05,.34,1.35);ps.quadraticCurveTo(0,1.62,-.34,1.35);ps.bezierCurveTo(-.55,1.05,-.7,.7,-.7,0);
  const pg=new THREE.ExtrudeGeometry(ps,{depth:.5,bevelEnabled:true,bevelThickness:.07,bevelSize:.07,bevelSegments:8,curveSegments:24});
  pg.computeBoundingBox();pg.translate(0,0,-(pg.boundingBox.max.z+pg.boundingBox.min.z)/2);
  const pod=new THREE.Mesh(pg,podMat);pod.position.y=H;device.add(pod);
  const ringT=new THREE.Mesh(slab(1.62,.12,.05,.62,.04),chrome);ringT.position.y=H+.02;device.add(ringT);
  // bottom USB-C
  const usb=new THREE.Mesh(slab(.56,.24,.1,.05,.02),chrome);usb.rotation.x=Math.PI/2;usb.position.y=-1.79;device.add(usb);
  const usbIn=new THREE.Mesh(slab(.4,.13,.06,.04,.01),glass);usbIn.rotation.x=Math.PI/2;usbIn.position.y=-1.815;device.add(usbIn);

  device.scale.setScalar(1.1);device.position.y=-.95;device.rotation.z=-.06;

  // ---- floor rings + glow ----
  const rm=A(new THREE.MeshBasicMaterial({color:col.clone(),transparent:true,opacity:.6}));
  const rm2=A(new THREE.MeshBasicMaterial({color:col.clone(),transparent:true,opacity:.28}));
  const r1=new THREE.Mesh(new THREE.TorusGeometry(2.4,.014,8,140),rm);r1.rotation.x=Math.PI/2;r1.position.y=-2.88;scene.add(r1);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(3.3,.01,8,140),rm2);r2.rotation.x=Math.PI/2;r2.position.y=-2.88;scene.add(r2);
  const gc=mk(256,256),gx=gc.getContext('2d'),gg=gx.createRadialGradient(128,128,0,128,128,128);
  gg.addColorStop(0,'rgba(255,255,255,.9)');gg.addColorStop(1,'rgba(255,255,255,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);
  const gMat=A(new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,opacity:.6,color:col.clone(),depthWrite:false,blending:THREE.AdditiveBlending}));
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(8,8),gMat);ground.rotation.x=-Math.PI/2;ground.position.y=-2.9;scene.add(ground);

  // ---- vapor ----
  const sc=mk(64,64),sx=sc.getContext('2d'),sg=sx.createRadialGradient(32,32,0,32,32,32);
  sg.addColorStop(0,'rgba(255,255,255,1)');sg.addColorStop(.4,'rgba(255,255,255,.4)');sg.addColorStop(1,'rgba(255,255,255,0)');
  sx.fillStyle=sg;sx.fillRect(0,0,64,64);const sprite=new THREE.CanvasTexture(sc);
  function points(n,size,op){
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
    const m=new THREE.PointsMaterial({size:size,map:sprite,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,color:col.clone()});
    const p=new THREE.Points(geo,m);p.frustumCulled=false;scene.add(p);
    return {geo:geo,m:m,pos:geo.attributes.position.array,n:n,life:new Float32Array(n).map(Math.random),seed:new Float32Array(n).map(()=>Math.random()*10)};
  }
  const V=points(200,1.5,.2),V2=points(120,.55,.5),S=points(40,.14,.9);
  const VY=2.6,VX=.25;
  function spawn(s,i,sp){s.pos[i*3]=VX+(Math.random()-.5)*sp;s.pos[i*3+1]=VY;s.pos[i*3+2]=(Math.random()-.5)*sp;s.life[i]=0;}
  [[V,.3],[V2,.4],[S,6]].forEach(a=>{for(let i=0;i<a[0].n;i++){spawn(a[0],i,a[1]);a[0].pos[i*3+1]=VY+a[0].life[i]*0;const l=Math.random();a[0].life[i]=l;a[0].pos[i*3+1]=VY+l*5;}});

  // ---- interaction ----
  let mx=0,my=0,drag=false,lx=0,spin=0,vspin=0,burst=0;
  addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();
    mx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));my=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
    if(drag){vspin=(e.clientX-lx)*.01;spin+=vspin;lx=e.clientX;}});
  cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;cv.style.cursor='grabbing';});
  addEventListener('pointerup',()=>{drag=false;cv.style.cursor='grab';});

  // ---- flavor = whole-site theme ----
  const root=document.documentElement;
  function apply(f){
    const t=window.p2pTheme(f),hex=f.color;target.set(hex);curHue=t.hue;
    root.style.setProperty('--accent',hex);root.style.setProperty('--acc2',t.a2);
    root.style.setProperty('--fbg',t.bg);root.style.setProperty('--fbg2',t.bg2);
    drawScreen(hex);drawBtn(hex);drawFront(hex);drawBadge();
  }
  function setFlavor(id,kick){
    const f=CFG.flavors.find(x=>x.id===id);if(!f)return;
    document.querySelectorAll('#fl button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.id===id));
    const b=document.querySelector('#fl button[data-id="'+id+'"]');
    apply(f);if(b)document.getElementById('fn').textContent=b.textContent;
    if(kick){burst=1;vspin+=.22;}
    document.dispatchEvent(new CustomEvent('p2p:flavor',{detail:id}));
  }
  window.setFlavor=function(id){setFlavor(id,true);};
  document.getElementById('fl').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setFlavor(b.dataset.id,true);});
  const IM=CFG.images||{};
  logoImg.crossOrigin='anonymous';
  logoImg.onload=function(){
    const own=logoImg.src!==LOGO;
    if(own){try{const c=mk(2,2).getContext('2d');c.drawImage(logoImg,0,0,2,2);c.getImageData(0,0,1,1);}catch(e){logoImg.src=LOGO;return;}}
    recolor=own?!!IM.logoRecolor:true;logoOK=true;drawBadge();
  };
  logoImg.onerror=function(){if(logoImg.src!==LOGO)logoImg.src=LOGO;};
  logoImg.src=IM.logo?window.p2pImg(IM.logo):LOGO;
  apply(CFG.flavors[0]);

  function size(){const r=cv.parentElement.getBoundingClientRect();renderer.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.fov=r.width<700?40:34;cam.updateProjectionMatrix();}
  addEventListener('resize',size);size();

  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tmp=new THREE.Color(),white=new THREE.Color(0xffffff);let tm=0;
  function tick(){
    requestAnimationFrame(tick);if(window.__off)return;tm+=.016;
    col.lerp(target,.09);
    acc.forEach(m=>m.color.copy(col));rim.color.copy(col);glow.color.copy(col);V.m.color.copy(col);
    V2.m.color.set(0xffffff).lerp(col,.55);S.m.color.copy(col).lerp(white,.5);
    chrome.color.set(0xe3ecf7).lerp(col,.16);
    podMat.color.set(0x0a1830).lerp(col,.22);glass.emissive.copy(col).multiplyScalar(.05);
    burst*=.965;V.m.opacity=.2+.5*burst;V2.m.opacity=.5+.4*burst;
    stripMat.opacity=1;barMat.color.copy(col).lerp(white,.25+.25*Math.sin(tm*2.2));
    if(!drag){vspin*=.95;spin+=vspin+(still?0:.005);}
    device.rotation.y=spin+mx*.3;device.rotation.x=my*.1;
    device.position.y=-.95+(still?0:Math.sin(tm*1.2)*.1);
    if(!still){r1.scale.setScalar(1+.03*Math.sin(tm*1.5));r2.scale.setScalar(1+.04*Math.sin(tm*1.1+1));}
    [[V,.006,.3,.004],[V2,.009,.4,.006],[S,.004,6,.01]].forEach(a=>{
      const s=a[0];
      for(let i=0;i<s.n;i++){
        s.life[i]+=a[1];if(s.life[i]>1)spawn(s,i,a[2]);
        const l=s.life[i],k=s.seed[i];
        s.pos[i*3]+=Math.sin(tm*1.6+k)*a[3]*(1+l*2);s.pos[i*3+2]+=Math.cos(tm*1.3+k)*a[3]*(1+l*2);
        s.pos[i*3+1]+=(.012+(a[0]===S?.004:.01*(1-l)))*(1+burst*2.5);
      }
      s.geo.attributes.position.needsUpdate=true;
    });
    renderer.render(scene,cam);
  }
  tick();
};
