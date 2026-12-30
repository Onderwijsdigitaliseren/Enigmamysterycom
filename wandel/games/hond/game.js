/* Eenendertig minuten (eerder: De hond kwam alleen thuis) – spel-logica (taalonafhankelijk; alle tekst staat in HW_DATA, data-xx.js).
   Vereist platform.js, catalog.js, tiles.js, plan.js, move.js, walk.js, steps.js en data-xx.js.
   Eén vast verhaal: veertien stops van de tracker in de halsband van de hond, in vaste volgorde. Weinig puzzels: per stop één aanwijzing
   (spoor, getuige, beeld of trackerregel), bij een getuige één vraag naar keuze, en op vier stops een denkvraag.
   Per stop loopt G.ph door de bladzijden: stop (log + wat je ziet) → aanwijzing → getuige → denkvraag → dossier.
   Standen: gps (buiten), in (binnen op stappen, de workout), sofa (op de bank: tikken op de getekende kaart), demo (proefronde: de eerste drie stops).
   Opslag: ss_game_hw_<taal> (lopende wandeling), ss_ways_hw_<taal> (straten). */
(function(){
"use strict";
var MW=window.MW,Wk=MW.Walk,LS=MW.LS,D=window.HW_DATA,T=D.T,L=D.lang,esc=MW.esc,fill=MW.fill,St=MW.Steps;
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var ID="hw",GK="ss_game_hw_"+L,WK="ss_ways_hw_"+L,SEED=0x40efd,N=D.ST.length,TRIAL_N=3;
var rngOf=Wk.rngOf,toast=Wk.toast,sheet=Wk.sheet,buzz=Wk.buzz,closeSheet=Wk.closeSheet;
var G=null,W=[],P={x:0,y:0,acc:0},map=null,sel=null,walkTo=null,arrived=null,lastT=0,INK={kind:"sensor",spm:100};
var WHERE=LS.get("ss_hw_where","out"),R0=+LS.get("ss_hw_r",300)||300;
var QS=new URLSearchParams(location.search);
/* DEV = testsite of lokaal: daar staat alles open en is er een testknop. Met ?live gedraagt de testsite zich als de live site. */
var DEV=(/(^|\.)github\.io$/.test(location.hostname)&&/^\/test\//.test(location.pathname))||/^(localhost|127\.0\.0\.1)$/.test(location.hostname),TEST=DEV&&!QS.has("live");
function locked(){return !TEST&&MW.pro.locked(ID)}
function num(n){try{return Math.round(n).toLocaleString(L==="nl"?"nl-NL":"en-GB")}catch(e){return String(Math.round(n))}}
function save(){if(G){G.px=P.x;G.py=P.y;LS.set(GK,G)}}
function tapWalk(){return G&&(G.mode==="demo"||G.mode==="sofa")}
function who(k){return D.SUS.filter(function(s){return s.k===k})[0]}
function first(n){return String(n).split(" ")[0]}
/* beelden: games/hond/img/. Per stop één sfeerbeeld, per persoon een portret; taalonafhankelijk (tekst in beeld komt uit D.ART) */
var IMG=MW.root+"games/hond/img/",STIMG=["01-voordeur","02-schutting","03-brievenbus","04-bankje","05-buurtkastje","06-lantaarnpaal","07-deurbel","08-hek","09-parkeerhaven","10-vijver","11-struiken","12-pleintje","13-bushokje","14-thuis"],
  POR={H:"hanneke",S:"sanne",R:"ruud",M:"marleen",D:"daan",P:"petra",B:"brands",W:"woef"};
function stPic(c){return'<img class="stPic" src="'+IMG+'st-'+STIMG[c]+'.webp" alt="" width="1200" height="800" decoding="async">'}
function av(k){var s=who(k);return POR[k]?'<img class="av" src="'+IMG+'por-'+POR[k]+'.webp" alt="" width="96" height="96" decoding="async">':'<span class="av">'+esc(s?s.n.charAt(0):"?")+'</span>'}
function preload(c){if(c<N){var i=new Image();i.src=IMG+'st-'+STIMG[c]+'.webp'}}

/* ---------- geluid ---------- */
var AC=null;
function tone(f,t0,d,v,type){try{var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.03)}catch(e){}}
function sfx(n){if(!Wk.sound())return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){return}
  if(n==="klik")tone(520,0,.06,.06,"triangle");
  else if(n==="ping"){tone(1320,0,.12,.06);tone(1760,.1,.25,.05)}          /* de tracker */
  else if(n==="goed"){tone(784,0,.16,.08);tone(1175,.09,.3,.08)}
  else if(n==="fout"){tone(196,0,.2,.07,"sawtooth");tone(147,.09,.24,.05,"sawtooth")}
  else if(n==="pin"){tone(300,0,.05,.09,"square");tone(180,.03,.08,.06,"triangle")}
  else if(n==="win")[523,659,784,1047].forEach(function(f,i){tone(f,i*.14,.8,.07)})}

/* ---------- startscherm ---------- */
function show(id){["home","play"].forEach(function(s){$("#"+s).hidden=s!==id});if(id==="play"&&map)map.resize()}
function whereUi(){$$("#where button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.w===WHERE)});$$("#len button").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.r===R0)});
  $("#len").hidden=$("#lenL").hidden=WHERE==="sofa";$("#whereNote").textContent=D.WN[WHERE];
  $("#sumT").textContent=(WHERE==="in"?T.sumIn:WHERE==="sofa"?T.sumSofa:T.sumOut)+(WHERE==="sofa"?"":" · "+(R0<=320?T.sumNear:T.sumFar))}
function home(){var lk=locked();$("#bResume").hidden=!LS.get(GK,null);$("#newBox").hidden=!lk&&!!LS.get(GK,null);$("#bStart").textContent=(lk?T.lockTag:"")+T.start;
  $("#bPro").hidden=!lk;if(lk)$("#bPro").textContent=MW.t(L).tBtn+" · "+MW.cfg.team.price;$("#status").textContent=TEST?T.testNote:MW.statusText(L,ID);$("#safe").textContent=D.SAFE;
  whereUi();show("home");hero(true)}
$("#where").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;WHERE=b.dataset.w;LS.set("ss_hw_where",WHERE);whereUi()});
$("#len").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;R0=+b.dataset.r;LS.set("ss_hw_r",R0);whereUi()});
$("#sumB").onclick=function(){var s=$("#set");s.hidden=!s.hidden;this.setAttribute("aria-expanded",!s.hidden);this.textContent=s.hidden?T.edit+" ▾":T.editX+" ▴"};
function proSheet(){sheet(MW.proHTML(L,"team",ID)+'<button type="button" class="btn ghost dk" id="shX">'+T.cancel+'</button>');$("#shX").onclick=closeSheet;MW.bindPro($("#sheetBody"),L,function(r,msg){closeSheet();home();toast(msg)},ID)}
function confirmSheet(title,text,yes,fn){sheet('<h2>'+title+'</h2><p>'+text+'</p><button type="button" class="btn red" id="cfY">'+yes+'</button><button type="button" class="btn ghost dk" id="cfN">'+T.cancel+'</button>',true);$("#cfY").onclick=function(){closeSheet();fn()};$("#cfN").onclick=closeSheet}
function demoW(){var w=Wk.demoWorld(D.DEMO),m=D.STREETS||{};w.ways.forEach(function(x){if(x.n&&m[x.n])x.n=m[x.n]});return w}
function awayT(i){var d=dTo(G.st[i]);return G.mode==="in"?fill(T.radarIn,{n:i+1,d:num(Math.ceil(d/G.in.sl))}):fill(T.radar,{n:i+1,d:Math.round(d)})}
function begin(mode){if(LS.get(GK,null))return confirmSheet(T.newH,T.newT,T.newY,function(){LS.del(GK);LS.del(WK);begin(mode)});
  sfx("klik");if(mode==="gps")startGps();else if(mode==="in")startIn();else{var w=demoW();build(mode,w.pois,w.ways,null)}}
$("#bStart").onclick=function(){if(locked())return proSheet();begin(WHERE==="in"?"in":WHERE==="sofa"?"sofa":"gps")};
$("#bTrial").onclick=function(){begin("demo")};
if($("#lang"))$("#lang").onclick=function(){try{LS.set("ss_lang",D.ALT.lang)}catch(e){}location.href=MW.root+D.ALT.url};
$("#bPro").onclick=proSheet;
$("#bResume").onclick=function(){G=LS.get(GK,null);W=LS.get(WK,[]);if(!G)return home();P={x:G.px||0,y:G.py||0,acc:0};
  if(G.mode==="in"&&G.in.kind==="sensor")St.ask().then(function(ok){if(!G)return;if(!ok){G.in.kind="tempo";toast(T.inNoSensor)}enter()});else enter()};
$("#bHow").onclick=function(){sheet('<h2>'+T.howH+'</h2><ol class="how">'+D.HOW.map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+'</ol><p class="note">'+esc(D.SAFE)+'</p><button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');$("#shX").onclick=closeSheet};
$("#bWipe").onclick=function(){if(!LS.get(GK,null))return toast(T.wiped);confirmSheet(T.wipeH,T.wipeT,T.wipeY,function(){LS.del(GK);LS.del(WK);home();toast(T.wiped)})};

/* ---------- wereld ophalen ---------- */
function fail(m){Wk.loading("");sheet('<h2>'+T.fail+'</h2><p>'+m+'</p><button type="button" class="btn" id="shX">'+T.back+'</button>');$("#shX").onclick=closeSheet}
function startGps(){Wk.loading(T.loc);
  Wk.locate().then(function(pos){return Wk.fetchWorld({lat:pos.coords.latitude,lon:pos.coords.longitude,R:R0,status:function(s){if(s==="pois")Wk.loading(T.pois);if(s==="nomap")toast(T.nomap)}}).then(function(w){
      Wk.loading("");build("gps",w.pois,w.ways,w.origin);var mine=G;w.later.then(function(ways){if(ways&&G&&G===mine){W=ways;LS.set(WK,W)}})})
  }).catch(function(e){fail(e==="nogps"?T.noGps:T.denied)})}
function inSheet(cb){var sens=St.supported();
  sheet('<h2>'+T.inH+'</h2><p>'+T.inT+'</p>'+(sens?'<button type="button" class="btn two" id="inS"><b>'+T.inSensor+'</b><small>'+T.inSensorS+'</small></button>':'')+'<button type="button" class="btn two'+(sens?' ghost dk':'')+'" id="inT"><b>'+T.inTempo+'</b><small>'+T.inTempoS+'</small></button><button type="button" class="btn ghost dk" id="shX">'+T.cancel+'</button>');
  $("#shX").onclick=closeSheet;if(sens)$("#inS").onclick=function(){St.ask().then(function(ok){closeSheet();if(!ok)toast(T.inNoSensor);cb(ok?"sensor":"tempo",100)})};
  $("#inT").onclick=function(){closeSheet();cb("tempo",100)}}
function startIn(){inSheet(function(kind,spm){INK={kind:kind,spm:spm};
    var demo=function(){Wk.loading("");var w=demoW();build("in",w.pois,w.ways,null,true);toast(T.inNoLoc)},c=LS.get("ss_map",null);
    if(c&&c.R>=R0&&c.pois&&c.pois.length>=4){build("in",c.pois,c.ways||[],null);return}
    Wk.loading(T.loc);
    Wk.locate().then(function(pos){return Wk.fetchWorld({lat:pos.coords.latitude,lon:pos.coords.longitude,R:R0,status:function(s){if(s==="pois")Wk.loading(T.pois)}}).then(function(w){
        if(!w.pois.length)return demo();Wk.loading("");build("in",w.pois,w.ways,null);var mine=G;w.later.then(function(ways){if(ways&&G&&G===mine){W=ways;LS.set(WK,W)}})})}).catch(demo)})}
/* het rondje: steeds de dichtstbijzijnde plek, kruisingen eruit (2-opt), en dan zo draaien dat het bij huis eindigt */
function orderRoute(a){var left=a.slice(),out=[],x=0,y=0;while(left.length){var bi=0,bd=1e9;left.forEach(function(s,i){var d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;bi=i}});var s=left.splice(bi,1)[0];out.push(s);x=s.x;y=s.y}
  var pts=[{x:0,y:0}].concat(out),n=pts.length,d=function(i,j){return Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y)},imp=true,it=0;
  while(imp&&it++<40){imp=false;for(var i=1;i<n-1;i++)for(var j=i+1;j<n;j++){var bf=d(i-1,i)+(j+1<n?d(j,j+1):d(j,0)),af=d(i-1,j)+(j+1<n?d(i,j+1):d(i,0));if(af<bf-1){var seg=pts.slice(i,j+1).reverse();for(var k=0;k<seg.length;k++)pts[i+k]=seg[k];imp=true}}}
  return pts.slice(1)}
function tourLen(st){var x=0,y=0,t=0;st.forEach(function(s){t+=Math.hypot(s.x-x,s.y-y);x=s.x;y=s.y});return t}
function build(mode,pois,ways,origin,wide){var tap=mode==="demo"||mode==="sofa",R=tap||wide?620:R0,
  r=rngOf(SEED^Math.floor(Date.now()/864e5)),spots=Wk.pickSpots(pois,ways,R,N-1,r,T.corner);
  while(spots.length<N-1){var a=r()*6.283,dd=R*(.35+.6*r());spots.push({x:Math.round(Math.cos(a)*dd),y:Math.round(Math.sin(a)*dd),type:"hoek",name:""})}
  /* stop 14 is ‘thuis’: vlak bij waar je begint, zodat het rondje rond is */
  var st=orderRoute(spots).map(function(p){return{x:p.x,y:p.y,type:p.type,name:p.name||D.TYPES[p.type]||D.TYPES.hoek}});
  st.push({x:Math.round(18+r()*10),y:Math.round(-14-r()*10),type:"hoek",name:D.ART.home});
  G={v:1,mode:mode,R:R,st:st,ch:0,ph:0,at:-1,asked:{},th:{},miss:0,ok1:0,t0:Date.now(),dist:0,tries:0,origin:origin,px:0,py:0,trial:mode==="demo",pro:false};
  if(mode==="in")G.in={kind:INK.kind,spm:INK.spm,steps:0,sl:Math.max(.25,Math.min(3,tourLen(st)/(R0<=320?2800:4200))),pause:false};
  W=ways;P={x:0,y:0,acc:0};LS.set(WK,W);save();enter(true);prologue()}

/* ---------- toneel ---------- */
var stg={skipFn:null,onX:null};
function stClear(){var b=$("#stBody");b.onclick=null;b.innerHTML="";b.className="";setSkip(null)}
function openStage(title,tag){$("#stage").hidden=false;$("#stT").textContent=title;$("#stF").textContent=tag||""}
function closeStage(){stClear();stg.onX=null;$("#stage").hidden=true}
function stCard(html){stClear();var b=$("#stBody");b.className="scroll";b.innerHTML='<div class="smCard">'+html+'</div>';b.scrollTop=0;return b}
function setSkip(fn){stg.skipFn=fn;$("#stSkip").hidden=!(fn&&TEST)}
$("#stSkip").onclick=function(){if(stg.skipFn)stg.skipFn()};
$("#stX").onclick=function(){if(stg.onX){var f=stg.onX;closeStage();f();return}closeStage();if(G){save();chip()}};
function ps(a){return a.map(function(p){return"<p>"+esc(p)+"</p>"}).join("")}
function starsHTML(n){return'<div class="starsRow" aria-label="'+n+'/3">'+[1,2,3].map(function(i){return'<i class="'+(i<=n?"on":"")+'">★</i>'}).join("")+'</div>'}
function stopTitle(c){return T.stop+" "+(c+1)+" · "+D.ST[c].name}
function logLine(c){var S=D.ST[c],l=S.log;return'<div class="trk"><small>'+esc(T.logH)+'</small><b>'+l[0]+' · '+esc(S.name)+'</b><span>'+(c===0||c===N-1?esc(l[3]):(l[1]?fill(T.logStay,{m:l[1]}):T.logNoStay))+(l[2]?' · '+fill(T.logLeg,{d:l[2]}):'')+(l[3]&&c>0&&c<N-1?' · <i>'+esc(l[3])+'</i>':'')+'</span></div>'}
function kindTag(k){return'<span class="kind k-'+k+'">'+esc(T.kinds[k])+'</span>'}

/* beelden en tekeningen bij de aanwijzingen. Stukken met tekst (lijst, handtekeningen, blaadje) tekent de pagina zelf, zodat de tekst per taal klopt. */
function camPic(i){return'<div class="picW cam"><img class="art" src="'+IMG+'ev-camera-'+(i?"2236":"2204")+'.webp" alt="" width="1200" height="800" decoding="async"><span class="ts"><i></i>'+esc(D.ART.cam[i])+'</span></div>'}
/* de aanwijzing zelf; bij de camera staat het tweede beeld vóór de laatste alinea */
function clueBody(C){if(C.art==="cam")return camPic(0)+ps(C.p.slice(0,-1))+camPic(1)+ps(C.p.slice(-1));return art(C.art)+ps(C.p)}
function art(key){
  if(key==="lijst")return'<div class="lijst"><h4>'+esc(D.ART.lijstH)+'</h4>'+D.LIJST.map(function(r){var b=r[0]==="17";return'<div class="'+(b?"x b17":"")+'"><span>'+r[0]+'</span><span>'+esc(r[1])+'</span><span>'+esc(r[2])+'</span><span>'+esc(b?"J. Brands":r[1])+'</span></div>'}).join("")+'</div>';
  if(key==="note")return'<div class="noteP">'+ps(D.NOTE)+'</div>';
  if(key==="cam")return camPic(0);
  if(key==="glove")return'<div class="picW"><img class="art" src="'+IMG+'ev-handschoen.webp" alt="" width="1200" height="800" decoding="async"><span class="rh">R.H.</span></div>';
  if(key==="sig")return'<svg class="art" viewBox="0 0 320 190" role="img" aria-label="" style="background:#fffdf5"><text x="12" y="20" font-family="monospace" font-size="10" fill="#4f6670">'+esc(D.ART.sigA)+'</text>'+
    '<path d="M28 66c4-22 10-30 14-30 6 0 0 34-6 40-6 5-10-2-4-8 10-10 26-18 30-10 3 6-12 14-10 16 4 4 14-14 20-12 5 2-2 12 2 12 6 0 8-14 14-12 5 1-2 12 3 12 6 0 10-16 16-14 4 2-4 14 2 14 8 0 8-18 16-20 6-1 2 20 8 18 8-2 12-22 20-22M40 84c50 10 130 6 190-6-40 16-130 22-196 12" fill="none" stroke="#1d3a4a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<line x1="12" y1="104" x2="308" y2="104" stroke="#cfc6ae" stroke-dasharray="3 4"/><text x="12" y="122" font-family="monospace" font-size="10" fill="#4f6670">'+esc(D.ART.sigB)+'</text>'+
    '<g fill="none" stroke="#1d3a4a" stroke-width="2" stroke-linecap="round"><path d="M34 140v26c0 6-6 8-9 3"/><path d="M26 140h16"/><circle cx="50" cy="168" r="1" fill="#1d3a4a"/>'+
    '<path d="M66 140v30M66 140c12 0 13 13 0 14 15 0 15 16 0 16"/><path d="M92 156v14M92 160c3-4 7-4 9-2"/><path d="M118 158c-8-4-12 12-4 12 4 0 5-6 5-12v12"/><path d="M130 156v14M130 160c4-6 11-5 11 2v8"/>'+
    '<path d="M162 140v30M162 160c-8-6-13 10-5 10 3 0 5-3 5-6"/><path d="M182 158c-3-3-9-2-8 2s9 2 9 6-6 5-9 2"/></g></svg>';
  return""}

/* ---------- proloog ---------- */
function logTable(now,upto){return'<div class="logT">'+D.ST.map(function(S,i){var l=S.log,vis=i<=upto;return'<div class="'+(vis?"on":"")+(i===now?" now":"")+'"><b>'+(i+1)+'</b><span>'+l[0]+'</span><span>'+(vis?esc(S.name):T.logQ)+(l[1]?'<u style="width:'+Math.min(100,l[1]*3.2)+'%"></u>':'')+'</span><i>'+(l[1]?l[1]+' min':'')+'</i></div>'}).join("")+'</div>'}
function prologue(){openStage(T.title,"");var b=stCard('<div class="wit">'+av("S")+'<b>'+esc(D.PRO.from)+'</b><small>'+esc(who("S").r)+'</small></div><div class="msgs">'+D.PRO.msg.map(function(m,i){return'<div class="say" style="animation-delay:'+(i*.5)+'s">'+esc(m)+'</div>'}).join("")+'</div><button type="button" class="btn" id="go">'+T.next+'</button>');sfx("ping");
  $("#go").onclick=function(){stCard('<div class="eyebrow">'+esc(T.logH)+'</div><p style="text-align:center">'+esc(D.PRO.logT)+'</p>'+logTable(-1,-1)+'<div class="say">'+esc(D.PRO.ask)+'</div><button type="button" class="btn" id="go">'+esc(D.PRO.go)+'</button>');sfx("ping");
    $("#go").onclick=function(){G.pro=true;save();preload(0);closeStage();chip();toast(tapWalk()?T.demoTip:awayT(0))}}}

/* ---------- een stop: de bladzijden ---------- */
function pages(c){var S=D.ST[c],a=["stop","clue"];if(S.wit)a.push("wit");if(S.think)a.push("think");a.push("board");return a}
function stopGo(){var c=G.ch;if(c>=N)return verdict();if(trialOver())return paywall();if(!G.pro)return prologue();
  if(G.at!==c){G.at=c;G.ph=0}save();openStage(stopTitle(c),D.ST[c].log[0]);page(c)}
function nextPage(c){G.ph++;save();page(c)}
function page(c){var S=D.ST[c],pg=pages(c),k=pg[Math.min(G.ph,pg.length-1)];setSkip(null);
  if(k==="stop"){stCard(stPic(c)+logLine(c)+'<div class="scene">'+ps(S.scene)+'</div><button type="button" class="btn" id="go">'+T.toClue+'</button>');sfx("ping");$("#go").onclick=function(){nextPage(c)}}
  else if(k==="clue"){var C=S.clue;stCard('<div class="doc">'+kindTag(C.k)+'<h3>'+esc(C.t)+'</h3>'+clueBody(C)+'</div><button type="button" class="btn" id="go">'+(S.wit?fill(T.toWit,{n:first(who(S.wit.who).n)}):S.think?T.toThink:T.toBoard)+'</button>');sfx("klik");$("#go").onclick=function(){nextPage(c)}}
  else if(k==="wit")witPage(c);
  else if(k==="think")thinkPage(c);
  else boardPage(c)}
function witHead(w){var s=who(w.who);return'<div class="wit">'+av(w.who)+'<b>'+esc(s.n)+'</b><small>'+esc(s.r)+'</small></div>'}
function witPage(c){var S=D.ST[c],w=S.wit,done=G.asked[c]!=null,nx=S.think?T.toThink:T.toBoard;
  var h=witHead(w)+'<div class="say">'+ps(w.say)+'</div>';
  if(done){var q=w.q[G.asked[c]];h+='<div class="say me">'+esc(q[0])+'</div><div class="say">'+ps(q[1])+'</div><button type="button" class="btn" id="go">'+nx+'</button>'}
  else h+='<div class="askB"><div class="eyebrow">'+T.askH+'</div>'+w.q.map(function(q,i){return'<button type="button" data-q="'+i+'">'+esc(q[0])+'</button>'}).join("")+'<span class="note">'+T.askNote+'</span></div>';
  var b=stCard(h);if(done)$("#go").onclick=function(){nextPage(c)};
  else{b.onclick=function(e){var bt=e.target.closest("[data-q]");if(!bt)return;G.asked[c]=+bt.dataset.q;save();sfx("klik");witPage(c);var bd=$("#stBody");bd.scrollTop=bd.scrollHeight};setSkip(function(){G.asked[c]=0;save();witPage(c)})}}
function thinkPage(c){var S=D.ST[c],t=S.think,st=G.th[c]||(G.th[c]={n:0,ok:false,x:[]});
  var draw=function(msg){var b=stCard('<div class="think"><div class="eyebrow">'+T.thinkH+'</div><h3>'+esc(t.q)+'</h3>'+t.o.map(function(o,i){return'<button type="button" data-o="'+i+'" class="'+(st.ok&&i===t.a?"ok":st.x.indexOf(i)>=0?"no":"")+'"'+(st.ok||st.x.indexOf(i)>=0?" disabled":"")+'>'+esc(o)+'</button>'}).join("")+
      (st.ok?'<div class="why">'+esc(t.why)+'</div>':'<div class="warn">'+esc(msg||"")+'</div>')+'</div>'+(st.ok?'<button type="button" class="btn" id="go">'+T.toBoard+'</button>':'<button type="button" class="btn ghost" id="lg">'+T.barLog+'</button>'));
    if(st.ok)$("#go").onclick=function(){nextPage(c)};else $("#lg").onclick=function(){dossier("log")};
    b.onclick=function(e){var bt=e.target.closest("[data-o]");if(!bt||st.ok)return;var i=+bt.dataset.o;st.n++;
      if(i===t.a){st.ok=true;if(st.n===1)G.ok1++;save();sfx("goed");buzz(60);draw()}else{st.x.push(i);G.miss++;save();sfx("fout");buzz(150);draw(T.thinkWrong+" "+t.hint)}}};
  draw();setSkip(function(){if(!st.ok){st.ok=true;st.n=st.n||1;save();draw()}})}
function boardPage(c){var S=D.ST[c],rows=[S.board];if(S.wit&&G.asked[c]!=null)rows.push(first(who(S.wit.who).n)+": "+S.wit.q[G.asked[c]][2]);if(S.think&&S.think.note)rows.push(S.think.note[1]);
  stCard('<div class="eyebrow">'+T.boardNew+'</div>'+rows.map(function(r,i){return'<div class="pin"><em>'+esc(stopTitle(c))+'</em>'+esc(r)+'</div>'}).join("")+'<button type="button" class="btn" id="go">'+(c===N-1?T.vH:T.toMap)+'</button>');sfx("pin");
  $("#go").onclick=function(){if(c===N-1){G.ch=N;G.at=-1;G.ph=0;save();verdict()}else nextStop()}}
function trialOver(){return !!G&&G.trial&&G.ch>=TRIAL_N&&G.ch<N}
function paywall(){var lk=locked();sheet('<h2>'+T.trialEndH+'</h2><p>'+T.trialEndT+'</p>'+(lk?MW.proHTML(L,"team",ID):'')+'<button type="button" class="btn ghost dk" id="shX">'+T.back+'</button>',true);
  $("#shX").onclick=function(){closeSheet();LS.del(GK);LS.del(WK);quit(false)};if(lk)MW.bindPro($("#sheetBody"),L,function(r,msg){closeSheet();toast(msg);if(G){G.trial=false;chip()}},ID)}
function nextStop(){G.ch++;G.ph=0;G.at=-1;G.force=null;save();closeStage();sel=null;arrived=null;
  if(trialOver())return paywall();preload(G.ch);chip();toast(awayT(G.ch))}

/* ---------- de aanklacht en het slot ---------- */
function verdict(){openStage(T.vH,"");var pick=[],b=stCard('<h2>'+T.vH+'</h2><p style="text-align:center">'+T.vT+'</p>'+D.V.map(function(q,qi){return'<div class="qBlock" data-q="'+qi+'"><b>'+esc(q.q)+'</b>'+q.o.map(function(o,oi){return'<button type="button" data-o="'+oi+'" aria-pressed="false">'+esc(o)+'</button>'}).join("")+'</div>'}).join("")+'<p class="warn" id="vMsg"></p><button type="button" class="btn red" id="vGo">'+T.vGo+'</button><button type="button" class="btn ghost" id="vB">'+T.dosH+'</button>');
  b.onclick=function(e){var bt=e.target.closest(".qBlock button");if(!bt)return;pick[+bt.parentNode.dataset.q]=+bt.dataset.o;[].forEach.call(bt.parentNode.querySelectorAll("button"),function(x){x.setAttribute("aria-pressed",x===bt)});sfx("klik")};
  $("#vB").onclick=function(){dossier("ev")};
  setSkip(function(){D.V.forEach(function(q,i){pick[i]=q.a});$("#vGo").click()});
  $("#vGo").onclick=function(){if(D.V.some(function(q,i){return pick[i]==null})){$("#vMsg").textContent=T.vPick;return}
    var ok=0,i;for(i=0;i<3;i++)if(pick[i]===D.V[i].a)ok++;G.tries++;
    if(ok<3){$("#vMsg").textContent=fill(T.vWrong,{n:ok});sfx("fout");buzz(150);save();return}
    G.q4=pick[3]===D.V[3].a;save();sfx("win");
    stCard('<h2>'+T.vRight+'</h2><div class="scene">'+ps(D.END.said)+'</div><button type="button" class="btn" id="go">'+T.next+'</button>');
    $("#go").onclick=function(){stCard('<div class="doc">'+ps(D.END.will)+'</div><button type="button" class="btn" id="go">'+T.next+'</button>');$("#go").onclick=finish}}}
function durT(min){var m=Math.max(1,Math.round(min)),h=Math.floor(m/60),r=m%60;return m<60?(m===1?T.endMin1:fill(T.endTime,{m:m})):r?fill(T.endHour,{h:h,m:r}):fill(T.endHour0,{h:h})}
function finish(){var nT=D.ST.filter(function(S){return S.think}).length,sc=G.ok1+(G.tries===1?1:0)+(G.q4?1:0),mx=nT+2,stars=sc>=mx-1?3:sc>=mx-3?2:1,rk=sc>=mx?3:sc>=mx-1?2:sc>=mx-3?1:0,min=(Date.now()-G.t0)/60000,km=G.dist/1000;
  if(!G.won){G.won=true;try{MW.profile.award({game:ID,xp:120+sc*10,stars:stars,gps:G.mode==="gps",min:min,km:km,title:T.title,code:""})}catch(e){}save()}
  sfx("win");stCard('<div class="eyebrow">'+T.endH+'</div>'+starsHTML(stars)+'<h2>'+T.endRank[rk]+'</h2><p style="text-align:center">'+fill(T.endScore,{n:G.ok1,m:nT})+' · '+durT(min)+(G.mode==="gps"?' · '+fill(T.endKm,{k:km.toFixed(1).replace(".",",")}):G.mode==="in"?' · '+fill(T.endSteps,{k:num(G.in.steps)}):'')+'</p><p style="text-align:center">'+(G.q4?T.endQ4ok:T.endQ4no)+'</p><button type="button" class="btn" id="go">'+T.endHome+'</button>');
  var end=function(){LS.del(GK);LS.del(WK);quit(false)};$("#go").onclick=end;stg.onX=end}
function quit(keep){closeStage();closeSheet();if(keep)save();Wk.stopWatch();stopSteps();G=null;home()}

/* ---------- kaart ---------- */
var dTo=function(t){return Math.hypot(t.x-P.x,t.y-P.y)};
function inRange(t){return dTo(t)<=Math.max(30,Math.min(P.acc||0,55))||G.force===t}
function target(){return G&&G.ch<N?G.st[G.ch]:null}
function cur(){return target()}
var MAPFONT="600 12px 'Barlow Condensed','Arial Narrow',sans-serif";
function items(){var it=[],c=G.ch;
  /* het spoor van de tracker: een stippellijn van stop naar stop */
  it.push({x:0,y:0,tap:false,draw:function(cx,X,Y,t,api){var pts=[{x:0,y:0}].concat(G.st),i,k;
      for(i=1;i<pts.length;i++){var ax=api.sx(pts[i-1].x),ay=api.sy(pts[i-1].y),bx=api.sx(pts[i].x),by=api.sy(pts[i].y),n=Math.floor(Math.hypot(bx-ax,by-ay)/13),seg=i-1;if(n<2)continue;
        cx.fillStyle=seg<c?"rgba(127,212,217,.85)":seg===c?"rgba(217,180,95,"+(api.still?.85:.55+.35*Math.sin(t/300))+")":"rgba(159,184,194,.22)";
        for(k=1;k<n;k++){cx.beginPath();cx.arc(ax+(bx-ax)*k/n,ay+(by-ay)*k/n,2.2,0,7);cx.fill()}}}});
  G.st.forEach(function(s,i){it.push({x:s.x,y:s.y,ref:s,idx:i,tap:true,draw:function(cx,X,Y,t,api){var done=i<c,now=i===c,r=now?19:14,pu=(t/1500)%1;
      cx.save();if(now&&!api.still){cx.strokeStyle="#d9b45f";cx.globalAlpha=.7*(1-pu);cx.lineWidth=2;cx.beginPath();cx.arc(X,Y,r+pu*24,0,7);cx.stroke();cx.globalAlpha=1}
      cx.globalAlpha=done?.8:now?1:.6;cx.shadowColor="rgba(6,26,32,.6)";cx.shadowBlur=8;cx.fillStyle=done?"#7fd4d9":now?"#d9b45f":"#1f4453";cx.beginPath();cx.arc(X,Y,r,0,7);cx.fill();cx.shadowBlur=0;cx.strokeStyle=done||now?"#f4eee0":"#9fb8c2";cx.lineWidth=2;cx.stroke();
      if(done){cx.strokeStyle="#0f2832";cx.lineWidth=2.6;cx.lineCap="round";cx.beginPath();cx.moveTo(X-5,Y);cx.lineTo(X-1.5,Y+4);cx.lineTo(X+5.5,Y-4);cx.stroke()}else{cx.fillStyle=now?"#12262e":"#f4eee0";cx.font="600 "+(now?17:13)+"px 'Barlow Condensed','Arial Narrow',sans-serif";cx.textAlign="center";cx.fillText(String(i+1),X,Y+(now?6:5))}
      cx.restore();if(now||done||sel===s){cx.font=MAPFONT;cx.textAlign="center";cx.shadowColor="#061a20";cx.shadowBlur=6;cx.fillStyle=now?"#d9b45f":"#f4eee0";cx.fillText((done||now?D.ST[i].name:D.ST[i].log[0]).toUpperCase().slice(0,26),X,Y+r+15);cx.shadowBlur=0}}})});
  return it}
function enter(quiet){show("play");hero(false);
  if(!map)map=Wk.createMap($("#map"),{player:function(){return P},ways:function(){return W},R:function(){return G?G.R:650},
    theme:{bg:"#143039",water:"#0e3947",waterEdge:"#2a6a7c",ripple:"rgba(150,190,230,.14)",park:"#173f3c",parkEdge:"#2a5a55",river:"#134556",major:"#5b8492",minor:"#234653",road:"#32606f",label:"#9fc0c9",waterLabel:"#6fb4c4",ring:"rgba(217,180,95,.25)",me:"#f4eee0",meHalo:"rgba(244,238,224,.14)",meRing:"rgba(244,238,224,.6)",font:MAPFONT},
    items:items,spots:function(){return G?G.st.map(function(s,i){return{x:s.x,y:s.y,ref:s,idx:i}}).filter(function(o){return o.idx===G.ch}):[]},
    move:{points:function(){return G?G.st:[]},can:function(p){return !!G&&G.st.indexOf(p)>=G.ch&&G.st.indexOf(p)<N-1},target:function(){return G?G.st[G.ch]:null},done:function(){sel=null;chip();save()}},
    onTap:function(hit,w){if(!G)return;if(hit&&hit.ref){var i=G.st.indexOf(hit.ref);if(i<G.ch&&i>=0){reread(i);return}sel=hit.ref;chip()}else if(tapWalk()){walkTo=w;sel=null;map.follow();chip()}else{sel=null;chip()}}});
  map.resize();map.fit(G.R);sel=null;walkTo=null;arrived=null;$("#chip").hidden=true;
  Wk.stopWatch();stopSteps();if(G.mode==="gps")Wk.watch(G.origin,P,function(d){if(d>3&&d<80)G.dist+=d});
  if(G.mode==="in")startSteps();
  var hs=$$("#hud span");T.hud.forEach(function(x,i){if(hs[i])hs[i].textContent=i===3&&G.mode==="in"?T.hudIn:x});
  $("#bDos").textContent=T.barBoard;$("#bSus").textContent=T.barPeople;$("#bLog").textContent=T.barLog;
  if(!quiet&&tapWalk())toast(T.demoTip);
  lastT=0;requestAnimationFrame(loop)}
function loop(t){if($("#play").hidden||!G)return;var dt=Math.min(.1,(t-lastT)/1000)||0;lastT=t;
  if(tapWalk()&&walkTo&&$("#stage").hidden){var d=Math.hypot(walkTo.x-P.x,walkTo.y-P.y),step=150*dt;if(d<=step){P.x=walkTo.x;P.y=walkTo.y;G.dist+=d;walkTo=null}else{P.x+=(walkTo.x-P.x)/d*step;P.y+=(walkTo.y-P.y)/d*step;G.dist+=step}}
  if($("#stage").hidden)map.draw(t);if(!loop.n||t-loop.n>500){loop.n=t;tick()}requestAnimationFrame(loop)}
function clueCount(){if(!G)return 0;var n=0,c;for(c=0;c<Math.min(N,G.ch);c++){n++;if(D.ST[c].wit)n++}return n}
function tick(){if(!G)return;var el=Math.floor((Date.now()-G.t0)/1000);
  $("#hT").textContent=Math.floor(el/60)+":"+String(el%60).padStart(2,"0");$("#hS").textContent=Math.min(N,G.ch+1)+"/"+N;$("#hF").textContent=clueCount();
  $("#hD").textContent=G.mode==="in"?num(G.in.steps):(G.dist/1000).toFixed(1).replace(".",",")+" km";
  var t=target(),inn=G.mode==="in",contd=G.at===G.ch&&G.ph>0,rd=$("#radar");
  if(!t)rd.textContent=T.radarAll;else{var d=dTo(t),n=G.ch+1;
    rd.textContent=contd?fill(T.radarCont,{n:n}):inRange(t)?fill(T.radarHere,{n:n}):inn?fill(T.radarIn,{n:n,d:num(Math.ceil(d/G.in.sl))}):fill(d<60?T.radarHot:d<140?T.radarWarm:T.radar,{n:n,d:Math.round(d)})}
  if($("#stage").hidden&&$("#sheet").hidden){var here=t&&!contd&&inRange(t)?t:null;
    if(here&&arrived!==here){arrived=here;buzz(inn?[200,80,200]:[80,60,80]);sfx("ping")}if(!here)arrived=null}
  chip();if(el%10===0)save()}
function chip(){var c=$("#chip");if(!G){c.hidden=true;return}var s=cur();if(!s){c.hidden=G.ch<N;if(G.ch>=N){c.hidden=false;$("#cName").textContent=T.vH;$("#cDist").textContent="";$("#cHint").textContent="";$("#cAct").hidden=false;$("#cAct").className="btn";$("#cAct").textContent=T.vH}return}
  var d=dTo(s),ok=inRange(s),inn=G.mode==="in",contd=G.at===G.ch&&G.ph>0;
  if(!(sel||ok||contd||inn||tapWalk()||d<150)){c.hidden=true;return}c.hidden=false;
  $("#cName").textContent=ok||contd?stopTitle(G.ch):T.stop+" "+(G.ch+1)+" · "+D.ST[G.ch].log[0];
  $("#cDist").textContent=ok||contd?"":inn?num(Math.ceil(d/G.in.sl))+" "+T.inSteps:Math.round(d)+" m";
  $("#cHint").textContent=contd?"":inn&&!ok?(G.in.pause?T.inPaused:T.inGoing):fill(T.at,{p:s.name});
  var b=$("#cAct"),cls="btn";b.hidden=false;
  if(contd)b.textContent=fill(T.cont,{n:G.ch+1});else if(ok)b.textContent=T.open;else if(inn)b.textContent=G.in.pause?T.inResume:T.inPause;else if(tapWalk())b.textContent=T.walk;
  else if(d<150){b.textContent=T.force;cls="btn ghost sm"}else b.hidden=true;
  if(b.className!==cls)b.className=cls}
$("#cAct").onclick=function(){if(!G)return;var s=cur();if(!s){if(G.ch>=N)verdict();return}var contd=G.at===G.ch&&G.ph>0;
  if(contd||inRange(s))return stopGo();
  if(G.mode==="in"){G.in.pause=!G.in.pause;chip();return}
  if(tapWalk()){walkTo={x:s.x,y:s.y};map.follow();return}
  if(dTo(s)<150){G.force=s;stopGo()}};
$("#zIn").onclick=function(){map.zoom(1.4)};$("#zOut").onclick=function(){map.zoom(1/1.4)};$("#zMe").onclick=function(){map.follow()};
function sndUi(){$("#zS").style.opacity=Wk.sound()?1:.4}sndUi();
$("#zS").onclick=function(){Wk.sound(!Wk.sound());sndUi();sfx("klik")};
$("#zM").onclick=menuSheet;$("#bDos").onclick=function(){dossier("ev")};$("#bSus").onclick=function(){dossier("sus")};$("#bLog").onclick=function(){dossier("log")};

/* ---------- binnen: lopen op stappen (de workout) ---------- */
function stepIn(n){if(!G||G.mode!=="in")return;G.in.steps+=n;var t=target();if(!t||(G.at===G.ch&&G.ph>0))return;var d=dTo(t),m=n*G.in.sl;if(d<=m){P.x=t.x;P.y=t.y;G.dist+=d}else{P.x+=(t.x-P.x)/d*m;P.y+=(t.y-P.y)/d*m;G.dist+=m}}
function startSteps(){G.in.pause=false;
  St.start({mode:G.in.kind,spm:G.in.spm,onStep:stepIn,active:function(){return !!G&&G.mode==="in"&&!$("#play").hidden&&$("#sheet").hidden&&$("#stage").hidden&&!G.in.pause},
    onDead:function(){if(!G||G.mode!=="in")return;G.in.kind="tempo";save();toast(T.inNoSensor);startSteps()}});St.awake(true)}
function stopSteps(){if(St){St.stop();St.awake(false)}}

/* ---------- het dossier ---------- */
function doneUpto(){return G?Math.min(N,G.ch)-1:-1}                 /* laatste stop die helemaal af is */
function seenUpto(){return G?(G.at===G.ch&&G.ch<N?G.ch:doneUpto()):-1}   /* laatste stop waar je bent geweest */
function stopBlock(c,open){var S=D.ST[c],C=S.clue,h='<div class="evi k-'+C.k+'"><em>'+esc(stopTitle(c))+' · '+S.log[0]+' · '+esc(T.kinds[C.k])+'</em><b>'+esc(C.t)+'</b><p>'+esc(S.board)+'</p>';
  if(S.wit&&G.asked[c]!=null)h+='<p><i>'+esc(first(who(S.wit.who).n))+':</i> '+esc(S.wit.q[G.asked[c]][2])+'</p>';
  if(S.think&&G.th[c]&&G.th[c].ok&&S.think.note)h+='<p><b style="font-size:14.5px;font-family:inherit;font-weight:600">→ '+esc(S.think.note[1])+'</b></p>';
  h+='<details'+(open?" open":"")+'><summary>'+T.reread+'</summary>'+ps(S.scene)+clueBody(C)+(S.wit?ps(S.wit.say)+(G.asked[c]!=null?'<p><i>'+esc(S.wit.q[G.asked[c]][0])+'</i></p>'+ps(S.wit.q[G.asked[c]][1]):''):'')+'</details></div>';return h}
function reread(c){var b=sheet('<h2>'+esc(stopTitle(c))+'</h2>'+stopBlock(c,true)+'<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');$("#shX").onclick=closeSheet}
function dossier(tab){var up=doneUpto(),c,h='<h2>'+T.dosH+'</h2><div class="tabs">'+[["ev",T.tabEv],["sus",T.tabSus],["log",T.tabLog]].map(function(x){return'<button type="button" data-tab="'+x[0]+'" aria-pressed="'+(tab===x[0])+'">'+x[1]+'</button>'}).join("")+'</div>';
  if(tab==="ev"){var bl="";for(c=up;c>=0;c--)bl+=stopBlock(c);h+=bl||'<p class="note">'+T.dosEmpty+'</p>'}
  else if(tab==="sus"){var notes={},add=function(k,t,lie){(notes[k]=notes[k]||[]).push([t,lie])};
    for(c=0;c<=up;c++){var S=D.ST[c];(S.notes||[]).forEach(function(n){add(n[0],n[1])});if(S.wit&&G.asked[c]!=null)add(S.wit.who,S.wit.q[G.asked[c]][2]);if(S.think&&S.think.note&&G.th[c]&&G.th[c].ok)add(S.think.note[0],S.think.note[1],true)}
    h+=D.SUS.map(function(s){var n=notes[s.k]||[];return'<div class="who">'+av(s.k)+'<b>'+esc(s.n)+(s.a?" ("+s.a+")":"")+'</b><small>'+esc(s.r)+'</small><small>'+esc(s.l)+'</small><ul>'+(n.length?n.map(function(x){return'<li'+(x[1]?' class="lie"':'')+'>'+esc(x[0])+'</li>'}).join(""):'<li class="note">'+T.susNone+'</li>')+'</ul></div>'}).join("")}
  else h+='<p class="note">'+T.logT+'</p>'+logTable(G&&G.ch<N?G.ch:-1,seenUpto());
  h+='<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>';var b=sheet(h);$("#shX").onclick=closeSheet;
  b.onclick=function(e){var t=e.target.closest("[data-tab]");if(t)dossier(t.dataset.tab)}}

/* ---------- menu ---------- */
function menuSheet(){sheet('<h2>'+T.menu+'</h2><button type="button" class="btn" id="mBack">'+T.mMap+'</button><button type="button" class="btn ghost dk" id="mHow">'+T.howH+'</button><button type="button" class="btn ghost dk" id="mSnd">'+fill(T.mSnd,{v:Wk.sound()?T.on:T.off})+'</button>'+(TEST?'<button type="button" class="btn ghost dk" id="mSkip">'+T.mSkip+'</button>':'')+'<button type="button" class="btn ghost dk" id="mStop">'+T.mStop+'</button><button type="button" class="btn ghost dk" id="mWipe">'+T.mWipe+'</button>');
  $("#mBack").onclick=closeSheet;$("#mSnd").onclick=function(){Wk.sound(!Wk.sound());sndUi();menuSheet()};$("#mHow").onclick=function(){$("#bHow").onclick()};
  if(TEST)$("#mSkip").onclick=function(){closeSheet();var t=target();if(t){G.force=t;P.x=t.x;P.y=t.y;stopGo()}else verdict()};
  $("#mStop").onclick=function(){quit(true)};$("#mWipe").onclick=function(){confirmSheet(T.wipeH,T.wipeT,T.wipeY,function(){LS.del(GK);LS.del(WK);quit(false);toast(T.wiped)})}}

/* ---------- startscherm: het spoor van de tracker; bij één stop blijft het licht staan ---------- */
var heroRaf=0;
function hero(on){cancelAnimationFrame(heroRaf);var cv=$("#hero");if(!on||!cv)return;var g=cv.getContext("2d"),w=0,h=0,dpr=1,still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rs=function(){dpr=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr};rs();
  var f=function(t){if($("#home").hidden)return;if(cv.clientWidth!==w||cv.clientHeight!==h)rs();g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
    var n=42,per=14000,ph=still?1:(t%per)/per,i,stop=27;
    for(i=0;i<n;i++){var u=i/n,x=w*(.1+.8*u)+Math.sin(u*7)*22,y=h*(.93-.5*u)+Math.cos(u*11)*8,on=u<=ph*1.25;if(!on)continue;
      g.globalAlpha=i===stop?.9:.28;g.fillStyle=i===stop?"#d9b45f":"#7fd4d9";g.beginPath();g.arc(x,y,i===stop?4.5:2,0,7);g.fill();
      if(i===stop){var pu=still?.5:(t/1800)%1;g.globalAlpha=.6*(1-pu);g.strokeStyle="#d9b45f";g.lineWidth=1.5;g.beginPath();g.arc(x,y,6+pu*26,0,7);g.stroke();
        g.globalAlpha=.85;g.fillStyle="#d9b45f";g.font="600 12px 'JetBrains Mono',monospace";g.textAlign="left";g.fillText("22:05 · 31 min",x+14,y+4)}}
    g.globalAlpha=1;if(!still)heroRaf=requestAnimationFrame(f)};heroRaf=requestAnimationFrame(f)}

document.addEventListener("visibilitychange",function(){if(document.hidden&&G)save()});
/* voor tests en voor het snel doorlopen op de testsite */
if(DEV)window.HW={state:function(){return G},skip:function(){if(stg.skipFn)stg.skipFn()},P:function(){return P},goto:function(){var t=target();if(t){P.x=t.x;P.y=t.y}}};
MW.pro.ready.then(function(){if(!G)home()});
home();
})();
