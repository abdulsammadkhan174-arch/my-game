var T=THREE,P=100,R=24,N=10,WS=P*N,K={},run=false,paused=false,sel=0,level=1,best=1,bank=0;try{bank=Number(localStorage.getItem("cityRushCoins")||0)||0}catch(e){}
var CARS=[{n:"Ferrari F8",c:0xd8101c,max:62,acc:42,tr:2.3,t:0,style:"sport"},{n:"Scorpion",c:0x1d2a22,max:58,acc:46,tr:2.7,t:1,style:"offroad"},{n:"Lamborghini",c:0xf2c200,max:66,acc:40,tr:2.1,t:0,style:"super"},{n:"Bugatti",c:0x1c48d8,max:70,acc:38,tr:2,t:0,style:"hyper"},{n:"Porsche 911",c:0xe9e3d8,max:64,acc:44,tr:2.35,t:0,style:"classic"},{n:"McLaren 720S",c:0xff7a18,max:69,acc:43,tr:2.15,t:0,style:"super"},{n:"Mercedes AMG GT",c:0x20252d,max:65,acc:42,tr:2.25,t:0,style:"luxury"},{n:"Nissan GT-R",c:0x8d1725,max:63,acc:45,tr:2.4,t:0,style:"sport"}];
function rnd(a,b){return a+Math.random()*(b-a)}
function $(i){return document.getElementById(i)}
addEventListener("keydown",function(e){K[e.key.toLowerCase()]=1});
addEventListener("keyup",function(e){K[e.key.toLowerCase()]=0});
document.querySelectorAll("#pad button").forEach(function(b){var k="t"+b.dataset.k;
 b.addEventListener("pointerdown",function(e){e.preventDefault();K[k]=1;b.classList.add("on")});
 ["pointerup","pointerleave","pointercancel"].forEach(function(v){b.addEventListener(v,function(){K[k]=0;b.classList.remove("on")})})});
var rd=new T.WebGLRenderer({canvas:$("cv"),antialias:true});
rd.setPixelRatio(Math.min(devicePixelRatio||1,2));rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
var sc=new T.Scene();sc.background=new T.Color(0x0a0f22);sc.fog=new T.Fog(0x0a0f22,70,380);
var cam=new T.PerspectiveCamera(65,1,.5,900);
function rs(){rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}rs();addEventListener("resize",rs);
sc.add(new T.HemisphereLight(0x9ab0ff,0x2a2a3c,1));
var sun=new T.DirectionalLight(0xc4d4ff,.8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
var sh=sun.shadow.camera;sh.left=sh.bottom=-32;sh.right=sh.top=32;sh.far=250;sc.add(sun,sun.target);
var gr=new T.Mesh(new T.PlaneGeometry(WS+600,WS+600),new T.MeshStandardMaterial({color:0x181c28}));
gr.rotation.x=-Math.PI/2;gr.position.set(WS/2,0,WS/2);gr.receiveShadow=true;sc.add(gr);
(function(){
 var c=document.createElement("canvas");c.width=64;c.height=128;var x=c.getContext("2d");
 x.fillStyle="#10131b";x.fillRect(0,0,64,128);x.fillStyle="#e8e2c8";x.fillRect(30,10,4,50);x.fillStyle="#5a5f70";x.fillRect(0,0,3,128);x.fillRect(61,0,3,128);
 var t=new T.CanvasTexture(c);t.wrapT=T.RepeatWrapping;t.repeat.set(1,WS/20);t.anisotropy=8;
 var m=new T.MeshStandardMaterial({map:t,roughness:.85}),g=new T.PlaneGeometry(R,WS);
 for(var i=0;i<N;i++){
  var v=new T.Mesh(g,m);v.rotation.x=-Math.PI/2;v.position.set(i*P+R/2,.03,WS/2);v.receiveShadow=true;sc.add(v);
  var p=new T.Object3D(),h=new T.Mesh(g,m);h.rotation.x=-Math.PI/2;h.receiveShadow=true;p.add(h);p.rotation.y=Math.PI/2;p.position.set(WS/2,.02,i*P+R/2);sc.add(p);
 }
 var wc=document.createElement("canvas");wc.width=wc.height=64;x=wc.getContext("2d");x.fillStyle="#141826";x.fillRect(0,0,64,64);
 for(var a=0;a<4;a++)for(var b=0;b<4;b++){x.fillStyle=Math.random()<.55?(Math.random()<.7?"#ffd98a":"#8fc4ff"):"#1b2133";x.fillRect(a*16+3,b*16+3,10,10)}
 var wt=new T.CanvasTexture(wc);wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.magFilter=T.NearestFilter;
 function bld(x,z,w,d,h){var t=wt.clone();t.needsUpdate=true;t.repeat.set(w/9,h/9);
  var m=new T.MeshStandardMaterial({color:new T.Color().setHSL(rnd(.5,.68),.15,.72),map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.75,roughness:.6});
  var b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,h/2,z);sc.add(b)}
 for(var i=0;i<N;i++)for(var j=0;j<N;j++){if(i==5&&j==5)continue;
  var bx=i*P+R,bz=j*P+R,hb=Math.max(0,8-Math.hypot(i-5,j-5))*4;
  bld(bx+21,bz+38,34,68,rnd(14,46)+hb);bld(bx+59,bz+38,34,68,rnd(14,46)+hb)}
 var bm=new T.MeshStandardMaterial({color:0xb9dcff,emissive:0x3d74b8,emissiveIntensity:.8,metalness:.6,roughness:.3});bm.fog=false;
 var cx=5*P+R+38,y=0;
 [[17,70],[14,66],[11,60],[8,52],[5,44]].forEach(function(t){var m=new T.Mesh(new T.CylinderGeometry(t[0]*.85,t[0],t[1],6),bm);m.position.set(cx,y+t[1]/2,cx);sc.add(m);y+=t[1]});
 var sp=new T.Mesh(new T.CylinderGeometry(.2,1.2,60,6),bm);sp.position.set(cx,y+30,cx);sc.add(sp);
 var bc=new T.Mesh(new T.SphereGeometry(2,12,12),new T.MeshBasicMaterial({color:0xff3344,fog:false}));bc.position.set(cx,y+62,cx);sc.add(bc);
 var pl=new T.Mesh(new T.CylinderGeometry(34,34,1,24),new T.MeshStandardMaterial({color:0x2a3350}));pl.position.set(cx,.5,cx);sc.add(pl);
})();
var GL=new T.MeshStandardMaterial({color:0x06080e,metalness:.9,roughness:.1}),WH=new T.MeshStandardMaterial({color:0x0b0b0e}),
HL=new T.MeshBasicMaterial({color:0xfff3c4}),TL=new T.MeshBasicMaterial({color:0xff2233});
function box(w,h,d,m,x,y,z){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o}
function mk(col,type,cop){
  var g=new T.Group(), paint=new T.MeshStandardMaterial({color:col,metalness:.72,roughness:.2}),
      dark=new T.MeshStandardMaterial({color:0x10141d,metalness:.35,roughness:.18}),
      glass=new T.MeshStandardMaterial({color:0x14283b,metalness:.55,roughness:.12,transparent:true,opacity:.88}),
      rubber=new T.MeshStandardMaterial({color:0x08090c,roughness:.92}),
      rim=new T.MeshStandardMaterial({color:0xb9c4d0,metalness:.9,roughness:.22}),
      lamp=new T.MeshBasicMaterial({color:0xfff0c4}), tail=new T.MeshBasicMaterial({color:0xff1735});
  function part(w,h,d,mat,x,y,z,rx,ry,rz){
    var o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);
    o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;
  }
  // Low, sculpted body, bonnet and rear deck
  part(4.55,.55,2.08,paint,0,.62,0);
  part(1.35,.22,1.98,paint,1.52,.79,0);
  part(1.18,.2,1.98,paint,-1.62,.78,0);
  part(2.1,.48,1.68,dark,-.12,1.04,0);
  // Sloped windshield and rear glass
  var wind=part(.92,.07,1.55,glass,.48,1.31,0,0,0,-.34);
  var rear=part(.82,.07,1.52,glass,-.76,1.29,0,0,0,.38);
  // Roof and side windows
  part(1.05,.12,1.48,paint,-.12,1.48,0);
  [-.82,.82].forEach(function(z){
    part(1.2,.34,.055,glass,-.12,1.27,z);
    part(.12,.22,.12,paint,1.28,1.05,z*1.12);
    part(.12,.18,.12,paint,-1.25,1.04,z*1.12);
  });
  // Front grille, headlights, rear lights and bumpers
  part(.18,.24,1.1,dark,2.22,.52,0);
  [-.68,.68].forEach(function(z){
    part(.09,.15,.42,lamp,2.18,.78,z);
    part(.08,.14,.4,tail,-2.2,.75,z);
  });
  part(.16,.18,1.8,dark,-2.2,.48,0);
  // Four detailed wheels with alloy hubs
  [[1.35,.0,1], [1.35,.0,-1],[-1.35,.0,1],[-1.35,.0,-1]].forEach(function(p){
    var w=new T.Mesh(new T.CylinderGeometry(.43,.43,.34,20),rubber);
    w.rotation.x=Math.PI/2;w.position.set(p[0],.43,p[2]*1.03);g.add(w);
    var h=new T.Mesh(new T.CylinderGeometry(.22,.22,.355,16),rim);
    h.rotation.x=Math.PI/2;h.position.set(p[0],.43,p[2]*1.03);g.add(h);
    var cap=new T.Mesh(new T.CylinderGeometry(.08,.08,.37,12),dark);
    cap.rotation.x=Math.PI/2;cap.position.set(p[0],.43,p[2]*1.03);g.add(cap);
  });
  // Sport details: splitter, side skirts and rear diffuser
  part(.22,.12,2.0,dark,2.22,.34,0);
  part(.16,.16,1.8,dark,-2.2,.34,0);
  [-.92,.92].forEach(function(z){part(2.3,.12,.12,dark,0,.38,z)});
  if(type==1){
    // Scorpion off-road roll bar and raised ride-height details
    part(.16,.55,.16,dark,-.85,1.65,.68);part(.16,.55,.16,dark,-.85,1.65,-.68);
    part(.16,.12,1.5,dark,-.85,1.94,0);
    part(.5,.1,2.25,paint,-2.12,1.18,0);
  } else {
    // Rear wing for performance models
    part(.12,.42,.12,dark,-1.85,1.18,.68);
    part(.12,.42,.12,dark,-1.85,1.18,-.68);
    part(.55,.1,2.05,paint,-2.02,1.42,0);
  }
  if(cop){
    var r=part(.38,.16,.42,new T.MeshBasicMaterial({color:0xff2233}),-.2,1.68,.28);
    var b=part(.38,.16,.42,new T.MeshBasicMaterial({color:0x2a6bff}),-.2,1.68,-.28);
    g.userData.l=[r,b];
  }
  g.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  return g;
}
var me={x:412,z:512,a:0,v:0,nit:100,g:null},dyn=new T.Group(),cars=[],cops=[],coins=[],heat=0,base=0,got=0,need=0,tl=0,bust=0,shake=0,orb=0;sc.add(dyn);
function road(x,z){return ((x%P)+P)%P<R||((z%P)+P)%P<R}
function mover(c,thr,st,mx,ac,tr,dt){
 c.v+=thr*ac*dt;c.v-=c.v*.35*dt;if(c.v>mx)c.v=mx;if(c.v<-mx/2)c.v=-mx/2;
 c.a+=st*tr*dt*Math.max(-1,Math.min(1,c.v/10));
 var cx=Math.cos(c.a),cz=Math.sin(c.a),nx=c.x+cx*c.v*dt,nz=c.z+cz*c.v*dt;
 if(nx<3||nz<3||nx>WS-3||nz>WS-3||!road(nx,nz)||!road(nx+cx*2.6,nz+cz*2.6)){c.v*=-.4;return 1}
 c.x=nx;c.z=nz;return 0}
function lane(){return Math.floor(rnd(0,N))*P}
function spawnCoin(){var h=Math.random()<.5,o=lane()+R/2,t=rnd(20,WS-20),x=h?t:o,z=h?o:t;
 if(Math.hypot(x-me.x,z-me.z)<40)return spawnCoin();
 var g=new T.Group(),m=new T.Mesh(new T.CylinderGeometry(1.3,1.3,.28,18),new T.MeshStandardMaterial({color:0xffc830,emissive:0xcc8a00,emissiveIntensity:.9,metalness:.8,roughness:.2}));
 m.rotation.x=Math.PI/2;m.position.y=1.7;var bm=new T.Mesh(new T.CylinderGeometry(.6,.6,40,8),new T.MeshBasicMaterial({color:0xffc830,transparent:true,opacity:.22}));bm.position.y=20;
 g.add(m,bm);g.position.set(x,0,z);dyn.add(g);coins.push({x:x,z:z,g:g,m:m})}
function spawnTraffic(){var h=Math.random()<.5,d=Math.random()<.5?1:-1,o=lane(),off=d>0?R*.28:R*.72,
 c={s:rnd(10,20),g:mk([0x5ec4a8,0xc79bf2,0xe8e8e8,0x6c8cff,0xf08a5d,0x888c99][Math.floor(rnd(0,6))],0)},t=rnd(0,WS);
 if(h){c.x=t;c.z=o+off;c.a=d>0?0:Math.PI}else{c.x=o+off;c.z=t;c.a=d>0?Math.PI/2:-Math.PI/2}
 dyn.add(c.g);cars.push(c)}
function buildMe(){if(me.g)sc.remove(me.g);me.g=mk(CARS[sel].c,CARS[sel].t);sc.add(me.g)}
function begin(){
 sc.remove(dyn);dyn=new T.Group();sc.add(dyn);cars=[];cops=[];coins=[];
 Object.assign(me,{x:412,z:512,a:0,v:0,nit:100});
 need=5+level;tl=42+level*6;got=0;bust=0;base=Math.min(3,Math.floor((level-1)/4));heat=base;
 for(var i=0;i<10+level*2;i++)spawnTraffic();for(i=0;i<need;i++)spawnCoin();
 $("ov").style.display="none";run=true}
function fin(t,m,b){run=false;ui(t,m,b)}
function step(dt){
 var C=CARS[sel],thr=(K.arrowup||K.w||K.tg?1:0)-(K.arrowdown||K.s||K.tb?1:0),st=(K.arrowright||K.d||K.tr?1:0)-(K.arrowleft||K.a||K.tl?1:0),
 nit=(K[" "]||K.shift||K.tn)&&me.nit>0,mx=C.max,ac=C.acc;
 if(nit){mx*=1.45;ac*=2.2;thr=1;me.nit-=34*dt}else me.nit=Math.min(100,me.nit+9*dt);
 if(mover(me,thr,st,mx,ac,C.tr,dt)&&Math.abs(me.v)>6)shake=.25;
 cars.forEach(function(c){var dx=Math.cos(c.a),dz=Math.sin(c.a),fx=c.x+dx*12,fz=c.z+dz*12,bl=Math.abs(me.x-fx)<6&&Math.abs(me.z-fz)<6;
  cars.forEach(function(o){if(o!==c&&Math.abs(o.x-fx)<5&&Math.abs(o.z-fz)<5)bl=true});
  if(!bl){c.x+=dx*c.s*dt;c.z+=dz*c.s*dt}c.x=(c.x+WS)%WS;c.z=(c.z+WS)%WS;
  var d=Math.hypot(c.x-me.x,c.z-me.z);
  if(d<3.6){var an=Math.atan2(me.z-c.z,me.x-c.x),nx=me.x+Math.cos(an)*1.2,nz=me.z+Math.sin(an)*1.2;if(road(nx,nz)){me.x=nx;me.z=nz}
   if(Math.abs(me.v)>12){heat=Math.min(3,heat+.5);shake=.3}me.v*=.45}});
 coins=coins.filter(function(c){if(Math.hypot(c.x-me.x,c.z-me.z)<4){dyn.remove(c.g);got++;bank++;try{localStorage.setItem("cityRushCoins",String(bank))}catch(e){}return false}c.m.rotation.z+=dt*3;return true});
 if(got>=need){level++;if(level>15){level=1;fin("LEGEND!","Tumne saare 15 levels jeet liye. Burj Khalifa ke shehar ka badshah tum ho.","Phir se shuru")}else{if(level>best)best=level;fin("Level clear!","Agla level: "+level+" / 15","Level "+level+" shuru karo")}return}
 var want=Math.ceil(heat-.01);
 while(cops.length<want){var an=rnd(0,6.28),x=Math.round((me.x+Math.cos(an)*130-R/2)/P)*P+R/2,z=Math.round((me.z+Math.sin(an)*130-R/2)/P)*P+R/2;
  x=Math.max(R/2,Math.min((N-1)*P+R/2,x));z=Math.max(R/2,Math.min((N-1)*P+R/2,z));
  var cp={x:x,z:z,a:0,v:0,g:mk(0xf2f4fa,0,1)};dyn.add(cp.g);cops.push(cp)}
 var near=false;
 cops.forEach(function(c){var w=Math.atan2(me.z-c.z,me.x-c.x),df=w-c.a;while(df>Math.PI)df-=6.283;while(df<-Math.PI)df+=6.283;
  if(mover(c,1,Math.max(-1,Math.min(1,df*2.2)),44+level*.8+heat*3,30,2.4,dt))c.a+=(Math.random()<.5?1:-1)*.7;
  if(Math.hypot(c.x-me.x,c.z-me.z)<4.2)near=true;
  var f=Math.floor(Date.now()/130)%2;c.g.userData.l[0].visible=!!f;c.g.userData.l[1].visible=!f});
 if(near)bust+=dt;else bust=Math.max(0,bust-2*dt);
 if(!near&&cops.length)heat=Math.max(base,heat-.03*dt);
 if(bust>1.8){fin("BUSTED","Police ne pakad liya. Level "+level+" dobara.","Retry level "+level);return}
 tl-=dt;if(tl<=0){fin("Time up","Waqt khatam. Level "+level+" dobara.","Retry level "+level)}
 if(shake>0)shake-=dt}
function ui(t,m,b){$("ot").textContent=t;$("op").textContent=m;$("go").textContent=b;$("ov").style.display="flex";pk()}
function pk(){var p=$("pk");p.innerHTML="";CARS.forEach(function(c,i){var b=document.createElement("button");b.textContent=c.n;if(i==sel)b.className="sel";b.onclick=function(){sel=i;buildMe();pk()};p.appendChild(b)})}
$("go").onclick=begin;
$("pauseBtn").onclick=function(){if(!run)return;paused=!paused;$("pauseBtn").textContent=paused?"▶ Resume":"Ⅱ Pause";$("ot").textContent=paused?"PAUSED":"City Rush 3D";$("op").textContent=paused?"Game paused. Resume when ready.":"";$("go").textContent=paused?"Resume":"Start";$("ov").style.display=paused?"flex":"none";if(paused)$("go").onclick=function(){paused=false;$("pauseBtn").textContent="Ⅱ Pause";$("ov").style.display="none";$("go").onclick=begin;};else $("go").onclick=begin;};
var mm=$("mm"),mc=mm.getContext("2d"),MS=260,MK=MS/WS,mr=document.createElement("canvas");
mm.width=mm.height=mr.width=mr.height=MS;
(function(){var x=mr.getContext("2d");x.fillStyle="#10131b";x.fillRect(0,0,MS,MS);x.fillStyle="#4a5168";
 for(var i=0;i<N;i++){x.fillRect(i*P*MK,0,R*MK,MS);x.fillRect(0,i*P*MK,MS,R*MK)}
 var bc=(5*P+R+38)*MK;x.fillStyle="#8fd0ff";x.beginPath();x.arc(bc,bc,7,0,6.283);x.fill();x.strokeStyle="#fff";x.lineWidth=2;x.stroke()})();
function drawMap(){mc.drawImage(mr,0,0);
 coins.forEach(function(c){mc.fillStyle="#ffc830";mc.beginPath();mc.arc(c.x*MK,c.z*MK,5,0,6.283);mc.fill()});
 var f=Math.floor(Date.now()/130)%2;
 cops.forEach(function(c){mc.fillStyle=f?"#ff2233":"#2a6bff";mc.beginPath();mc.arc(c.x*MK,c.z*MK,6,0,6.283);mc.fill()});
 mc.save();mc.translate(me.x*MK,me.z*MK);mc.rotate(me.a);mc.fillStyle="#ffffff";mc.strokeStyle="#000";mc.lineWidth=2;
 mc.beginPath();mc.moveTo(11,0);mc.lineTo(-8,-7);mc.lineTo(-8,7);mc.closePath();mc.fill();mc.stroke();mc.restore()}
var ck=new T.Clock();
function loop(){requestAnimationFrame(loop);var dt=Math.min(.05,ck.getDelta());
 if(run&&!paused)step(dt);
 var fx=Math.cos(me.a),fz=Math.sin(me.a);
 me.g.position.set(me.x,0,me.z);me.g.rotation.y=-me.a;
 sun.position.set(me.x+40,90,me.z+30);sun.target.position.set(me.x,0,me.z);
 if(run){var k=Math.min(1,dt*6);cam.position.x+=(me.x-fx*9-cam.position.x)*k;cam.position.z+=(me.z-fz*9-cam.position.z)*k;cam.position.y=4.3+Math.abs(me.v)*.02;
  if(shake>0){cam.position.x+=rnd(-.3,.3);cam.position.y+=rnd(-.3,.3)}
  cam.lookAt(me.x+fx*8,1.3,me.z+fz*8);var tf=65+Math.min(1,Math.abs(me.v)/70)*18;cam.fov+=(tf-cam.fov)*.1;cam.updateProjectionMatrix();
  $("lv").textContent="L"+level+"  Coins "+got+"/"+need+"  Bank "+bank;$("tm").textContent=Math.max(0,Math.ceil(tl))+"s";
  var s="";for(var i=0;i<3;i++)s+=i<Math.ceil(heat-.01)?"★":"☆";$("ht").textContent=s;$("sp").textContent=Math.round(Math.abs(me.v)*3.6)+" km/h";
  $("ni").style.width=me.nit+"%";
  var bd=1e9,ba=0;coins.forEach(function(c){var d=Math.hypot(c.x-me.x,c.z-me.z);if(d<bd){bd=d;ba=Math.atan2(c.z-me.z,c.x-me.x)-me.a}});
  $("ar").style.transform="rotate("+ba+"rad)";drawMap()}
 else{orb+=dt*.35;cam.position.set(me.x+Math.cos(orb)*8,3.2,me.z+Math.sin(orb)*8);cam.lookAt(me.x,1,me.z);cam.fov=65;cam.updateProjectionMatrix()}
 cars.forEach(function(c){c.g.position.set(c.x,0,c.z);c.g.rotation.y=-c.a});
 cops.forEach(function(c){c.g.position.set(c.x,0,c.z);c.g.rotation.y=-c.a});
 rd.render(sc,cam)}
buildMe();ui("City Rush 3D","Burj Khalifa ke shehar mein gold coins jama karo, time khatam hone se pehle. Traffic se takraoge to police lagegi. 15 levels. Keys: Arrows/WASD, Space = nitro.","Level 1 shuru karo");
loop();
