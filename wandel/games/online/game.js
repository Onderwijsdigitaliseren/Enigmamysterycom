/* Still Online – spel-logica (taalonafhankelijk; alle tekst staat in SO_DATA, data-xx.js). Gemaakt uit games/hond/game.js.
   Vereist platform.js, catalog.js, tiles.js, plan.js, move.js, walk.js, steps.js en data-xx.js.
   Eén vast verhaal: tien momenten uit het logbestand van Mirae, in vaste volgorde. Per moment loopt G.ph door de bladzijden:
   strip (panelen) → logbestand (chat, systeemlog of voorwerp) → bericht aan een oud-gildelid → denkvraag → logboek.
   Samen lopen: G.party spelers op één telefoon; elke plek is van één lantaarn (S.voice) en de speler met die lantaarn leest voor.
   Standen: gps (buiten), in (binnen op stappen), sofa (op de bank), demo (proefronde: de eerste twee momenten).
   Opdrachten (S.game): pose (foto in de houding van een lantaarn), kluis, typt (wie typt zo?), baas (tikken op het juiste moment), tijdlijn.
   Opslag: ss_so_ph (foto's van de pose-opdrachten, verkleind), ss_game_so_<taal>, ss_ways_so_<taal>, ss_so_where, ss_so_r, ss_so_signs (gevonden lantaarns, blijft staan). */
(function(){
"use strict";
var MW=window.MW,Wk=MW.Walk,LS=MW.LS,D=window.SO_DATA,T=D.T,L=D.lang,esc=MW.esc,fill=MW.fill,St=MW.Steps;
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var ID="so",GK="ss_game_so_"+L,WK="ss_ways_so_"+L,SK="ss_so_signs",PK="ss_so_ph",SEED=0x50a11e,N=D.ST.length,TRIAL_N=2;
var rngOf=Wk.rngOf,toast=Wk.toast,sheet=Wk.sheet,buzz=Wk.buzz,closeSheet=Wk.closeSheet;
var G=null,W=[],P={x:0,y:0,acc:0},map=null,sel=null,walkTo=null,arrived=null,lastT=0,INK={kind:"sensor",spm:100};
var WHERE=LS.get("ss_so_where","out"),R0=+LS.get("ss_so_r",300)||300;
var QS=new URLSearchParams(location.search);
/* DEV = testsite of lokaal: daar staat alles open en is er een testknop. Met ?live gedraagt de testsite zich als de live site. */
var DEV=(/(^|\.)github\.io$/.test(location.hostname)&&/^\/test\//.test(location.pathname))||/^(localhost|127\.0\.0\.1)$/.test(location.hostname),TEST=DEV&&!QS.has("live");
function locked(){return !TEST&&MW.pro.locked(ID)}
function num(n){try{return Math.round(n).toLocaleString(L==="nl"?"nl-NL":"en-GB")}catch(e){return String(Math.round(n))}}
function save(){if(G){G.px=P.x;G.py=P.y;LS.set(GK,G)}}
function tapWalk(){return G&&(G.mode==="demo"||G.mode==="sofa")}
function who(k){return D.SUS.filter(function(s){return s.k===k})[0]}
function first(n){return String(n).split(" ")[0]}
/* beelden: games/online/img/. Per moment twee panelen (pan-01a … pan-10b), per lantaarn een portret (por-<naam>).
   Ontbreekt een beeld, dan blijft het getekende vlak in de kleur van de lantaarn staan. */
var IMG=MW.root+"games/online/img/",POR={M:"mirae",K:"kestrel",S:"sol",D:"doru",V:"vesper",N:"nix"};
function col(k){var s=who(k);return s?s.c:"#9fb0d8"}
function gone(){return' onerror="this.remove()"'}
function panel(c,i){var S=D.ST[c],pn=S.panels[i];return'<figure class="pan p'+(i%2)+'" style="--c:'+col(S.voice)+'"><div class="panI"><b>'+esc(S.log[0])+'</b><img src="'+IMG+'pan-'+pn[0]+'.webp" alt="" width="1200" height="900" decoding="async"'+gone()+'>'+(pn[2]?'<em class="sfx" lang="ja" aria-hidden="true">'+pn[2]+'</em>':'')+'</div><figcaption>'+esc(pn[1])+'</figcaption></figure>'}
function av(k){var s=who(k);return'<span class="av" style="--c:'+col(k)+'">'+esc(s?s.n.charAt(0):"?")+(POR[k]?'<img src="'+IMG+'por-'+POR[k]+'.webp" alt="" width="96" height="96" decoding="async"'+gone()+'>':'')+'</span>'}
function cut(k,sub){var s=who(k);return'<div class="cut" style="--c:'+s.c+'"><i class="cutL" aria-hidden="true"></i><span class="cutP">'+esc(s.n.charAt(0))+(POR[k]?'<img src="'+IMG+'por-'+POR[k]+'.webp" alt="" width="256" height="256" decoding="async"'+gone()+'>':'')+'</span><div class="cutN"><b>'+esc(s.n)+'</b><small>'+esc(sub)+'</small></div></div>'}
/* vallende bloesem op het startscherm en op het toneel (uit bij minder beweging) */
function petals(el,n){if(!el||el.querySelector(".petals")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var h='<div class="petals" aria-hidden="true">',i;for(i=0;i<n;i++)h+='<i style="left:'+Math.round(Math.random()*100)+'%;--s:'+(7+Math.round(Math.random()*9))+'px;--d:'+(7+Math.random()*9).toFixed(1)+'s;--w:'+(Math.round(Math.random()*80)-40)+'px;animation-delay:-'+(Math.random()*12).toFixed(1)+'s"></i>';el.insertAdjacentHTML("afterbegin",h+'</div>')}
/* hoofdstuk-intro: schuine banen, groot hoofdstuknummer, titel die het beeld in slaat. Tikken of even wachten. */
function intro(c){var S=D.ST[c],st=$("#stage"),old=st.querySelector(".cin");if(old)old.remove();
  st.insertAdjacentHTML("beforeend",'<div class="cin" style="--c:'+col(S.voice)+'"><i class="s1"></i><i class="s2"></i><i class="s3"></i><em lang="ja" aria-hidden="true">第'+KAN[c]+'章</em><small>'+esc(T.stop)+' '+(c+1)+'</small><h2>'+esc(S.name)+'</h2><span>'+S.log[0]+'</span></div>');
  var el=st.querySelector(".cin"),off=function(){if(el.parentNode){el.classList.add("out");setTimeout(function(){if(el.parentNode)el.remove()},260)}};el.onclick=off;setTimeout(off,matchMedia("(prefers-reduced-motion: reduce)").matches?900:1900);sfx("intro")}
function preload(c){if(c<N)D.ST[c].panels.forEach(function(pn){var i=new Image();i.src=IMG+'pan-'+pn[0]+'.webp'})}
/* samen lopen: speler i (0…) draagt de lantaarns ROLES[j] met j % party === i */
function readerOf(k){var j=D.ROLES.indexOf(k);return j<0?0:j%(G.party||1)}
var KAN=["一","二","三","四","五","六","七","八","九","十"];
function chapter(c){var S=D.ST[c];return'<div class="chap" style="--c:'+col(S.voice)+'"><i lang="ja" aria-hidden="true">第'+KAN[c]+'章</i><small>'+esc(T.stop)+' '+(c+1)+' / '+N+'</small><h2>'+esc(S.name)+'</h2><span>'+S.log[0]+' · '+esc(S.log[1])+'</span></div>'}
/* XP en level: elke afgeronde plek, opdracht en denkvraag in één keer levert XP op */
function lvl(){return Math.floor(((G&&G.xp)||0)/100)+1}
function xp(n){if(!G)return;var l0=lvl();G.xp=(G.xp||0)+n;save();if(lvl()>l0){toast(fill(T.lvUp,{n:lvl()}));sfx("win")}}
function readerTag(c){if(!G||!(G.party>1))return"";var k=D.ST[c].voice;return'<div class="rdr" style="--c:'+col(k)+'">'+fill(T.reader,{c:esc(who(k).n),n:readerOf(k)+1})+'</div>'}

/* ---------- geluid ---------- */
var AC=null;
function tone(f,t0,d,v,type){try{var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.03)}catch(e){}}
function sfx(n){if(!Wk.sound())return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){return}
  if(n==="klik")tone(520,0,.06,.06,"triangle");
  else if(n==="ping"){tone(1320,0,.12,.06);tone(1760,.1,.25,.05)}          /* de tracker */
  else if(n==="goed"){tone(784,0,.16,.08);tone(1175,.09,.3,.08)}
  else if(n==="fout"){tone(196,0,.2,.07,"sawtooth");tone(147,.09,.24,.05,"sawtooth")}
  else if(n==="pin"){tone(300,0,.05,.09,"square");tone(180,.03,.08,.06,"triangle")}
  else if(n==="intro"){tone(220,0,.18,.07,"sawtooth");tone(440,.08,.2,.06,"square");tone(880,.16,.35,.05)}
  else if(n==="win")[523,659,784,1047].forEach(function(f,i){tone(f,i*.14,.8,.07)})}

/* ---------- startscherm ---------- */
function show(id){["home","play"].forEach(function(s){$("#"+s).hidden=s!==id});if(id==="play"&&map)map.resize()}
function whereUi(){$$("#where button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.w===WHERE)});$$("#len button").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.r===R0)});
  $("#len").hidden=$("#lenL").hidden=WHERE==="sofa";$("#whereNote").textContent=D.WN[WHERE];
  $("#sumT").textContent=(WHERE==="in"?T.sumIn:WHERE==="sofa"?T.sumSofa:T.sumOut)+(WHERE==="sofa"?"":" · "+(R0<=320?T.sumNear:T.sumFar))}
function home(){var lk=locked();$("#bResume").hidden=!LS.get(GK,null);$("#newBox").hidden=!lk&&!!LS.get(GK,null);$("#bStart").textContent=(lk?T.lockTag:"")+T.start;
  $("#bPro").hidden=!lk;if(lk)$("#bPro").textContent=MW.t(L).tBtn+" · "+MW.cfg.team.price;$("#status").textContent=TEST?T.testNote:MW.statusText(L,ID);$("#safe").textContent=D.SAFE;
  whereUi();signsUi();show("home");hero(true);petals($("#home"),16)}
$("#where").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;WHERE=b.dataset.w;LS.set("ss_so_where",WHERE);whereUi()});
$("#len").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;R0=+b.dataset.r;LS.set("ss_so_r",R0);whereUi()});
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
  try{LS.del(PK)}catch(e){}
  G={v:1,mode:mode,R:R,st:st,party:1,xp:0,gm:{},xpd:{},ch:0,ph:0,at:-1,asked:{},th:{},miss:0,ok1:0,t0:Date.now(),dist:0,tries:0,origin:origin,px:0,py:0,trial:mode==="demo",pro:false};
  if(mode==="in")G.in={kind:INK.kind,spm:INK.spm,steps:0,sl:Math.max(.25,Math.min(3,tourLen(st)/(R0<=320?2000:3200))),pause:false};
  W=ways;P={x:0,y:0,acc:0};LS.set(WK,W);save();enter(true);prologue()}

/* ---------- toneel ---------- */
var stg={skipFn:null,onX:null};
function stClear(){var b=$("#stBody");b.onclick=null;b.innerHTML="";b.className="";setSkip(null)}
function openStage(title,tag){$("#stage").hidden=false;petals($("#stage"),12);$("#stT").textContent=title;$("#stF").textContent=tag||""}
function closeStage(){var ci=$("#stage .cin");if(ci)ci.remove();stClear();stg.onX=null;$("#stage").hidden=true}
function stCard(html){stClear();var b=$("#stBody");b.className="scroll";b.innerHTML='<div class="smCard">'+html+'</div>';b.scrollTop=0;return b}
function setSkip(fn){stg.skipFn=fn;$("#stSkip").hidden=!(fn&&TEST)}
$("#stSkip").onclick=function(){if(stg.skipFn)stg.skipFn()};
$("#stX").onclick=function(){if(stg.onX){var f=stg.onX;closeStage();f();return}closeStage();if(G){save();chip()}};
function ps(a){return a.map(function(p){return"<p>"+esc(p)+"</p>"}).join("")}
function starsHTML(n){return'<div class="starsRow" aria-label="'+n+'/3">'+[1,2,3].map(function(i){return'<i class="'+(i<=n?"on":"")+'">★</i>'}).join("")+'</div>'}
function stopTitle(c){return T.stop+" "+(c+1)+" · "+D.ST[c].name}
function logLine(c){var S=D.ST[c];return'<div class="trk"><small>'+esc(T.logH)+'</small><b>'+S.log[0]+' · '+esc(S.name)+'</b><span>'+esc(S.log[1])+'</span></div>'}
function kindTag(k){return'<span class="kind k-'+k+'">'+esc(T.kinds[k])+'</span>'}

/* het logbestand: chatregels in de kleur van de lantaarn, systeemregels in het grijs; daarna losse alinea's en eventueel een tekening */
function chatHTML(a){return'<div class="chat">'+a.map(function(r,i){var sys=r[0]==="SYS",w=sys?null:who(r[0]);return sys?'<div class="sys" style="--i:'+i+'"><time>'+r[1]+'</time><span>'+esc(r[2])+'</span></div>':'<div class="ln" style="--c:'+w.c+';--i:'+i+'">'+av(r[0])+'<b>'+esc(w.n)+'</b><time>'+r[1]+'</time><span>'+esc(r[2])+'</span></div>'}).join("")+'</div>'}
function clueBody(C){return art(C.art,true)+(C.chat?chatHTML(C.chat):"")+art(C.art,false)+ps(C.p||[])}
function art(key,top){
  if(key==="offer"&&top)return'<div class="offer"><small>'+esc(D.ART.offerH)+'</small><b>'+esc(D.ART.offerP)+'</b><i>bazaar_77</i></div>';
  if(key==="ping"&&!top)return'<div class="ping"><h4>'+esc(D.ART.pingH)+'</h4>'+D.PING.map(function(r){var w=who(r[0]);return'<div style="--c:'+w.c+'"><b>'+esc(w.n)+'</b><u style="width:'+Math.min(100,r[1]/2.4)+'%"></u><i>'+r[1]+' '+D.ART.ms+'</i></div>'}).join("")+'</div>';
  return""}

/* ---------- proloog ---------- */
function logTable(now,upto){return'<div class="logT">'+D.ST.map(function(S,i){var vis=i<=upto;return'<div class="'+(vis?"on":"")+(i===now?" now":"")+'"><b>'+(i+1)+'</b><span>'+S.log[0]+'</span><span>'+(vis?esc(S.name):T.logQ)+'</span><i style="--c:'+col(S.voice)+'"></i></div>'}).join("")+'</div>'}
function prologue(){openStage(T.title,"");var b=stCard('<div class="online"><i></i>'+esc(T.online)+'</div>'+cut("M",who("M").r)+'<div class="msgs">'+D.PRO.msg.map(function(m,i){return'<div class="say" style="animation-delay:'+(i*.5)+'s">'+esc(m)+'</div>'}).join("")+'</div><button type="button" class="btn" id="go">'+T.next+'</button>');sfx("ping");
  $("#go").onclick=function(){var b2=stCard('<div class="eyebrow">'+esc(T.partyH)+'</div><p>'+esc(T.partyT)+'</p><div class="seg seg5" id="pty">'+[1,2,3,4,5].map(function(n){return'<button type="button" data-n="'+n+'" aria-pressed="'+(n===(G.party||1))+'">'+(n===1?T.partyOne:n)+'</button>'}).join("")+'</div><div id="ptyL"></div><button type="button" class="btn" id="go">'+T.next+'</button>');
    var list=function(){var n=G.party||1;$("#ptyL").innerHTML=n<2?"":'<div class="ptyL">'+D.ROLES.map(function(k){var w=who(k);return'<div style="--c:'+w.c+'">'+av(k)+'<b>'+esc(w.n)+' · '+esc(w.r)+'</b><small>'+fill(T.partyYou,{n:readerOf(k)+1})+' · '+esc(w.cn)+', '+esc(w.at)+'</small></div>'}).join("")+'</div>'};list();
    b2.onclick=function(e){var bt=e.target.closest("[data-n]");if(!bt)return;G.party=+bt.dataset.n;save();$$("#pty button").forEach(function(x){x.setAttribute("aria-pressed",x===bt)});list();sfx("klik")};
    $("#go").onclick=function(){stCard('<div class="eyebrow">'+esc(T.logH)+'</div><p style="text-align:center">'+esc(D.PRO.logT)+'</p>'+logTable(-1,-1)+'<div class="say">'+esc(D.PRO.ask)+'</div><button type="button" class="btn" id="go">'+esc(D.PRO.go)+'</button>');sfx("ping");
      $("#go").onclick=function(){G.pro=true;save();preload(0);closeStage();chip();toast(tapWalk()?T.demoTip:awayT(0))}}}}

/* ---------- een stop: de bladzijden ---------- */
function pages(c){var S=D.ST[c],a=["stop","clue"];if(S.game)a.push("game");if(S.wit)a.push("wit");if(S.think)a.push("think");a.push("board");return a}
function stopGo(){var c=G.ch;if(c>=N)return verdict();if(trialOver())return paywall();if(!G.pro)return prologue();
  if(G.at!==c){G.at=c;G.ph=0}save();openStage(stopTitle(c),D.ST[c].log[0]);page(c)}
function nextPage(c){G.ph++;save();page(c)}
function page(c){var S=D.ST[c],pg=pages(c),k=pg[Math.min(G.ph,pg.length-1)];setSkip(null);
  if(k==="stop"){if(!G.seen)G.seen={};if(!G.seen[c]){G.seen[c]=1;save();intro(c)}stCard(chapter(c)+readerTag(c)+'<div class="strip">'+S.panels.map(function(x,i){return panel(c,i)}).join("")+'</div><button type="button" class="btn" id="go">'+T.toClue+'</button>');sfx("ping");$("#go").onclick=function(){nextPage(c)}}
  else if(k==="clue"){var C=S.clue;stCard('<div class="doc">'+kindTag(C.k)+'<h3>'+esc(C.t)+'</h3>'+clueBody(C)+'</div><button type="button" class="btn" id="go">'+(S.game?D.GAMES[S.game].go:afterGame(c))+'</button>');sfx("klik");$("#go").onclick=function(){nextPage(c)}}
  else if(k==="game")gamePage(c);
  else if(k==="wit")witPage(c);
  else if(k==="think")thinkPage(c);
  else boardPage(c)}
function afterGame(c){var S=D.ST[c];return S.wit?fill(T.toWit,{n:first(who(S.wit.who).n)}):S.think?T.toThink:T.toBoard}
function witHead(w){var s=who(w.who);return cut(w.who,s.r+" · "+T.now)}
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
      if(i===t.a){st.ok=true;if(st.n===1){G.ok1++;xp(30)}save();sfx("goed");buzz(60);draw()}else{st.x.push(i);G.miss++;save();sfx("fout");buzz(150);draw(T.thinkWrong+" "+t.hint)}}};
  draw();setSkip(function(){if(!st.ok){st.ok=true;st.n=st.n||1;save();draw()}})}
function boardPage(c){var S=D.ST[c],rows=[S.board];if(S.wit&&G.asked[c]!=null)rows.push(first(who(S.wit.who).n)+": "+S.wit.q[G.asked[c]][2]);if(S.think&&S.think.note)rows.push(S.think.note[1]);
  stCard('<div class="eyebrow">'+T.boardNew+'</div>'+rows.map(function(r,i){return'<div class="pin"><em>'+esc(stopTitle(c))+'</em>'+esc(r)+'</div>'}).join("")+'<button type="button" class="btn" id="go">'+(c===N-1?T.vH:T.toMap)+'</button>');sfx("pin");if(!G.xpd[c]){G.xpd[c]=1;xp(40)}
  $("#go").onclick=function(){if(c===N-1){G.ch=N;G.at=-1;G.ph=0;save();verdict()}else nextStop()}}
function trialOver(){return !!G&&G.trial&&G.ch>=TRIAL_N&&G.ch<N}
function paywall(){var lk=locked();sheet('<h2>'+T.trialEndH+'</h2><p>'+T.trialEndT+'</p>'+(lk?MW.proHTML(L,"team",ID):'')+'<button type="button" class="btn ghost dk" id="shX">'+T.back+'</button>',true);
  $("#shX").onclick=function(){closeSheet();LS.del(GK);LS.del(WK);quit(false)};if(lk)MW.bindPro($("#sheetBody"),L,function(r,msg){closeSheet();toast(msg);if(G){G.trial=false;chip()}},ID)}
function nextStop(){G.ch++;G.ph=0;G.at=-1;G.force=null;save();closeStage();sel=null;arrived=null;
  if(trialOver())return paywall();preload(G.ch);chip();toast(awayT(G.ch))}

/* ---------- opdrachten ---------- */
function turnTag(i){return G.party>1?'<div class="rdr" style="--c:var(--gold)">'+fill(T.turn,{n:(i%G.party)+1})+'</div>':""}
function gameHead(k,c){var g=D.GAMES[k],p=k==="pose"?D.ST[c].pose:g;return'<div class="gHead"><span class="kind k-game">'+esc(T.mission)+'</span><h3>'+esc(p.t)+'</h3><p>'+esc(p.p)+'</p></div>'}
function gameWin(c,html,bonus){var first=!G.gm[c];G.gm[c]=1;save();if(first&&bonus!==0)xp(50);sfx("goed");buzz(60);
  stCard('<div class="gWin"><i class="burst" aria-hidden="true"></i><em lang="ja" aria-hidden="true">クリア!</em><b>'+esc(T.clear)+' · +50 XP</b></div>'+html+'<button type="button" class="btn" id="go">'+afterGame(c)+'</button>');$("#go").onclick=function(){nextPage(c)}}
function shake(el){if(!el)return;el.classList.remove("shk");void el.offsetWidth;el.classList.add("shk")}
function gamePage(c){var k=D.ST[c].game;if(G.gm[c])return gameWin(c,'<p>'+esc(k==="pose"?T.poseDone:D.GAMES[k].done)+'</p>');GM[k](c);setSkip(function(){gameWin(c,'<p>'+esc(k==="pose"?T.poseSkip:D.GAMES[k].done)+'</p>',k==="pose"?0:1)})}
var GM={
  /* foto in de houding van een lantaarn; de foto wordt verkleind en blijft op het toestel */
  pose:function(c){var S=D.ST[c],b=stCard(gameHead("pose",c)+turnTag(c)+'<div class="poseF" id="poV"><em lang="ja" aria-hidden="true">パシャ</em></div><label class="btn" for="poF">'+T.poseBtn+'</label><input id="poF" type="file" accept="image/*" capture="environment" hidden><button type="button" class="btn ghost" id="poS">'+T.poseNo+'</button><p class="note">'+esc(T.poseNote)+'</p>');
    $("#poS").onclick=function(){gameWin(c,'<p>'+esc(T.poseSkip)+'</p>',0)};
    $("#poF").onchange=function(){var f=this.files&&this.files[0];if(!f)return;var im=new Image();im.onload=function(){var m=720/Math.max(im.width,im.height),w=Math.round(im.width*Math.min(1,m)),h=Math.round(im.height*Math.min(1,m)),cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.getContext("2d").drawImage(im,0,0,w,h);
        var url=cv.toDataURL("image/jpeg",.72),all=LS.get(PK,{});all[c]=url;try{LS.set(PK,all)}catch(e){}
        gameWin(c,'<div class="poseF done"><img src="'+url+'" alt=""><em lang="ja" aria-hidden="true">パシャ</em></div><p>'+esc(T.poseDone)+'</p>')};im.src=URL.createObjectURL(f)}},
  /* het kluiswoord samenstellen uit losse stukken */
  kluis:function(c){var g=D.GAMES.kluis,seq=[],fails=0,b=stCard(gameHead("kluis",c)+turnTag(c)+'<div class="vault" id="vl"><div class="vDoor"><i></i><i></i><i></i></div><div class="vSlots" id="vS"></div></div><div class="tiles" id="vT">'+g.tiles.map(function(t,i){return'<button type="button" data-t="'+i+'">'+esc(t)+'</button>'}).join("")+'</div><p class="warn" id="gM"></p>');
    var draw=function(){$("#vS").innerHTML=g.a.map(function(x,i){return'<span class="'+(seq[i]!=null?"on":"")+'">'+(seq[i]!=null?esc(g.tiles[seq[i]]):"")+'</span>'}).join("");$$("#vT button").forEach(function(x){x.disabled=seq.indexOf(+x.dataset.t)>=0})};draw();
    b.onclick=function(e){var bt=e.target.closest("[data-t]");if(!bt||bt.disabled||seq.length>=g.a.length)return;seq.push(+bt.dataset.t);sfx("klik");draw();
      if(seq.length<g.a.length)return;
      if(seq.join()===g.a.join()){$("#vl").classList.add("open");sfx("goed");setTimeout(function(){if($("#vl"))gameWin(c,'<div class="vault open still"><div class="vDoor"><i></i><i></i><i></i></div><div class="vShelf"></div></div><p>'+esc(g.done)+'</p>')},1100)}
      else{fails++;G.miss++;sfx("fout");buzz(150);shake($("#vl"));$("#gM").textContent=g.wrong+(fails>1?" "+g.hint:"");setTimeout(function(){seq=[];if($("#vS"))draw()},450)}}},
  /* chatregels zonder naam: wie typt zo? De laatste twee kun je niet uit elkaar houden. */
  typt:function(c){var g=D.GAMES.typt,i=0,got=[],b;
    var draw=function(msg){b=stCard(gameHead("typt",c)+turnTag(i)+'<div class="chat">'+g.lines.map(function(l,j){var w=j<i?who(got[j]):null;return j>i?"":'<div class="ln'+(j===i?" cur":"")+'" style="--c:'+(w?w.c:"#d9ccff")+'">'+(w?av(got[j]):'<span class="av" style="--c:#d9ccff">?</span>')+'<b>'+(w?esc(w.n):"???")+'</b><time>'+l[0]+'</time><span>'+esc(l[1])+'</span></div>'}).join("")+'</div><div class="cdPick dkbg" id="tyP">'+D.SUS.map(function(w){return'<button type="button" data-k="'+w.k+'" style="--c:'+w.c+'">'+av(w.k)+'<span>'+esc(w.n)+'</span></button>'}).join("")+'</div><p class="warn" id="gM">'+esc(msg||"")+'</p>');
      b.onclick=function(e){var bt=e.target.closest("[data-k]");if(!bt)return;var k=bt.dataset.k,ok=g.lines[i][2].indexOf(k)>=0&&!(i===g.lines.length-1&&got.indexOf(k)>=0&&g.lines[i][2].length>1);
        if(!ok){G.miss++;sfx("fout");buzz(150);shake(bt);$("#gM").textContent=g.wrong;return}
        got[i]=k;i++;sfx("klik");if(i>=g.lines.length)return gameWin(c,'<div class="chat">'+g.lines.slice(-2).map(function(l){return'<div class="ln" style="--c:#d9ccff"><span class="av" style="--c:#d9ccff">?</span><b>Sol? Nix?</b><time>'+l[0]+'</time><span>'+esc(l[1])+'</span></div>'}).join("")+'</div><p>'+esc(g.done)+'</p>');draw()}};draw()},
  /* de torenwachter: tik als de ring in het doel valt. In beurt 3 en 4 komt er geen genezing. */
  baas:function(c){var g=D.GAMES.baas,hp=100,boss=g.hits,turn=0,t0=performance.now(),P=1350,busy=false,raf=0;
    stCard(gameHead("baas",c)+'<div id="bsR"></div><div class="boss" id="bs"><img src="'+IMG+'baas.webp" alt=""'+gone()+'><div class="bBar"><small>'+esc(g.boss)+'</small><u id="bsB"></u></div><div class="ringT"></div><div class="ring" id="bsG"></div><em id="bsFx" lang="ja" aria-hidden="true"></em></div><div class="hpBar"><small>HP</small><u id="bsH"></u></div><div class="chat" id="bsC"></div><button type="button" class="btn red" id="bsA">'+esc(g.btn)+'</button>');
    var ph=function(){return((performance.now()-t0)%P)/P},say=function(k,t){var w=who(k),el=$("#bsC");if(!el)return;el.innerHTML='<div class="ln" style="--c:'+w.c+'">'+av(k)+'<b>'+esc(w.n)+'</b><time></time><span>'+esc(t)+'</span></div>'};
    var ui=function(){$("#bsB").style.width=Math.max(0,boss/g.hits*100)+"%";$("#bsH").style.width=Math.max(0,hp)+"%";$("#bsH").className=hp<40?"low":"";$("#bsR").innerHTML=turnTag(turn)};ui();
    var loop=function(){var r=$("#bsG");if(!r)return;if(!busy)r.style.transform="scale("+(2.6-2.1*ph())+")";raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    $("#bsA").onclick=function(){if(busy||!$("#bsG"))return;busy=true;var p=ph(),hit=p>.66&&p<.9,fx=$("#bsFx");
      if(hit){boss--;sfx("goed");buzz(40);fx.textContent="ガキン";shake($("#bs"))}else{hp-=10;G.miss++;sfx("fout");buzz(120);fx.textContent="スカ"}
      fx.className="";void fx.offsetWidth;fx.className="go";turn++;
      if(boss<=0){ui();cancelAnimationFrame(raf);return setTimeout(function(){if($("#bs"))gameWin(c,'<p>'+esc(g.done)+'</p>')},700)}
      hp-=14;var dry=turn===3||turn===4;if(dry)say(turn===3?"D":"S",turn===3?g.dry[0]:g.dry[1]);else{hp=Math.min(100,hp+16);say("S",g.heal)}
      if(hp<=0){hp=35;say("D",g.save)}
      ui();setTimeout(function(){busy=false;t0=performance.now()},520)}},
  /* gebeurtenissen in de goede volgorde aantikken */
  tijdlijn:function(c){var g=D.GAMES.tijdlijn,n=0,b=stCard(gameHead("tijdlijn",c)+turnTag(c)+'<div class="tlDone" id="tlD"></div><div class="tlPick" id="tlP">'+g.show.map(function(i){return'<button type="button" data-e="'+i+'">'+esc(g.ev[i][1])+'</button>'}).join("")+'</div><p class="warn" id="gM"></p>');
    b.onclick=function(e){var bt=e.target.closest("[data-e]");if(!bt)return;var i=+bt.dataset.e;
      if(i!==n){G.miss++;sfx("fout");buzz(150);shake(bt);$("#gM").textContent=g.wrong;return}
      sfx("klik");$("#gM").textContent="";bt.remove();$("#tlD").insertAdjacentHTML("beforeend",'<div><time>'+g.ev[i][0]+'</time><span>'+esc(g.ev[i][1])+'</span></div>');n++;var r=$("#bsR");
      if(n>=g.ev.length)setTimeout(function(){if($("#tlD"))gameWin(c,'<div class="tlDone">'+g.ev.map(function(x){return'<div><time>'+x[0]+'</time><span>'+esc(x[1])+'</span></div>'}).join("")+'</div><p>'+esc(g.done)+'</p>')},500)}}
};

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
  if(G.sign==null){var have=LS.get(SK,[]),free=D.SIGNS.map(function(x,i){return i}).filter(function(i){return have.indexOf(i)<0});G.sign=free.length?free[Math.floor(Math.random()*free.length)]:Math.floor(Math.random()*D.SIGNS.length);if(have.indexOf(G.sign)<0){have.push(G.sign);LS.set(SK,have)}}
  if(!G.won){G.won=true;try{MW.profile.award({game:ID,xp:120+sc*10,stars:stars,gps:G.mode==="gps",min:min,km:km,title:T.title,code:""})}catch(e){}save()}
  sfx("win");stCard('<div class="eyebrow">'+T.endH+'</div><div class="rank r'+rk+'"><b>'+"CBAS".charAt(rk)+'</b><small>RANK · LV '+lvl()+'</small></div><h2>'+T.endRank[rk]+'</h2><p style="text-align:center">'+fill(T.endScore,{n:G.ok1,m:nT})+' · '+durT(min)+(G.mode==="gps"?' · '+fill(T.endKm,{k:km.toFixed(1).replace(".",",")}):G.mode==="in"?' · '+fill(T.endSteps,{k:num(G.in.steps)}):'')+'</p><p style="text-align:center">'+(G.q4?T.endQ4ok:T.endQ4no)+'</p><div class="sign"><small>'+esc(T.signH)+' · '+fill(T.signNo,{n:G.sign+1})+'</small><b>'+esc(D.SIGNS[G.sign])+'</b><p>'+esc(T.signT)+'</p></div><button type="button" class="btn" id="cd">'+T.cardBtn+'</button><button type="button" class="btn ghost" id="go">'+T.endHome+'</button>');
  var end=function(){LS.del(GK);LS.del(WK);quit(false)};$("#go").onclick=end;$("#cd").onclick=cardSheet;stg.onX=end}
function quit(keep){closeStage();closeSheet();if(keep)save();Wk.stopWatch();stopSteps();G=null;home()}

/* ---------- kaart ---------- */
var dTo=function(t){return Math.hypot(t.x-P.x,t.y-P.y)};
function inRange(t){return dTo(t)<=Math.max(30,Math.min(P.acc||0,55))||G.force===t}
function target(){return G&&G.ch<N?G.st[G.ch]:null}
function cur(){return target()}
var MAPFONT="600 12px 'Chakra Petch','Arial Narrow',sans-serif";
function items(){var it=[],c=G.ch;
  /* het spoor van de tracker: een stippellijn van stop naar stop */
  it.push({x:0,y:0,tap:false,draw:function(cx,X,Y,t,api){var pts=[{x:0,y:0}].concat(G.st),i,k;
      for(i=1;i<pts.length;i++){var ax=api.sx(pts[i-1].x),ay=api.sy(pts[i-1].y),bx=api.sx(pts[i].x),by=api.sy(pts[i].y),n=Math.floor(Math.hypot(bx-ax,by-ay)/13),seg=i-1;if(n<2)continue;
        cx.fillStyle=seg<c?"rgba(127,227,224,.85)":seg===c?"rgba(255,143,177,"+(api.still?.85:.55+.35*Math.sin(t/300))+")":"rgba(170,180,230,.22)";
        for(k=1;k<n;k++){cx.beginPath();cx.arc(ax+(bx-ax)*k/n,ay+(by-ay)*k/n,2.2,0,7);cx.fill()}}}});
  G.st.forEach(function(s,i){it.push({x:s.x,y:s.y,ref:s,idx:i,tap:true,draw:function(cx,X,Y,t,api){var done=i<c,now=i===c,r=now?19:14,pu=(t/1500)%1;
      cx.save();if(now&&!api.still){cx.strokeStyle="#ff3d9a";cx.globalAlpha=.8*(1-pu);cx.lineWidth=2;cx.beginPath();cx.arc(X,Y,r+pu*24,0,7);cx.stroke();cx.globalAlpha=1}
      cx.globalAlpha=done?.8:now?1:.6;cx.shadowColor="rgba(20,16,60,.6)";cx.shadowBlur=8;cx.fillStyle=done?"#2ff3ff":now?"#ffe14a":"#5b2bd6";cx.beginPath();cx.arc(X,Y,r,0,7);cx.fill();cx.shadowBlur=0;cx.strokeStyle=done||now?"#f6f1ff":"#aab4e6";cx.lineWidth=2;cx.stroke();
      if(done){cx.strokeStyle="#231d5c";cx.lineWidth=2.6;cx.lineCap="round";cx.beginPath();cx.moveTo(X-5,Y);cx.lineTo(X-1.5,Y+4);cx.lineTo(X+5.5,Y-4);cx.stroke()}else{cx.fillStyle=now?"#231d5c":"#f6f1ff";cx.font="600 "+(now?17:13)+"px 'Barlow Condensed','Arial Narrow',sans-serif";cx.textAlign="center";cx.fillText(String(i+1),X,Y+(now?6:5))}
      cx.restore();if(now||done||sel===s){cx.font=MAPFONT;cx.textAlign="center";cx.shadowColor="#14103c";cx.shadowBlur=6;cx.fillStyle=now?"#f2c14e":"#f6f1ff";cx.fillText((done||now?D.ST[i].name:D.ST[i].log[0]).toUpperCase().slice(0,26),X,Y+r+15);cx.shadowBlur=0}}})});
  return it}
function enter(quiet){show("play");hero(false);
  if(!map)map=Wk.createMap($("#map"),{player:function(){return P},ways:function(){return W},R:function(){return G?G.R:650},
    theme:{bg:"#2a1170",water:"#1b3fc4",waterEdge:"#2ff3ff",ripple:"rgba(47,243,255,.2)",park:"#5b1f9e",parkEdge:"#ff3d9a",river:"#1b3fc4",major:"#ff7ac0",minor:"#5b2bd6",road:"#9a6bff",label:"#ffe14a",waterLabel:"#2ff3ff",ring:"rgba(255,61,154,.4)",me:"#f6f1ff",meHalo:"rgba(246,241,255,.14)",meRing:"rgba(246,241,255,.6)",font:MAPFONT},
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
  $("#hT").textContent=Math.floor(el/60)+":"+String(el%60).padStart(2,"0");$("#hS").textContent=Math.min(N,G.ch+1)+"/"+N;$("#hF").textContent="LV "+lvl();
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
  h+='<details'+(open?" open":"")+'><summary>'+T.reread+'</summary>'+S.panels.map(function(x){return'<p>'+esc(x[1])+'</p>'}).join("")+clueBody(C)+(S.wit?ps(S.wit.say)+(G.asked[c]!=null?'<p><i>'+esc(S.wit.q[G.asked[c]][0])+'</i></p>'+ps(S.wit.q[G.asked[c]][1]):''):'')+'</details></div>';return h}
function reread(c){var b=sheet('<h2>'+esc(stopTitle(c))+'</h2>'+stopBlock(c,true)+'<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');$("#shX").onclick=closeSheet}
function dossier(tab){var up=doneUpto(),c,h='<h2>'+T.dosH+'</h2><div class="tabs">'+[["ev",T.tabEv],["sus",T.tabSus],["log",T.tabLog]].map(function(x){return'<button type="button" data-tab="'+x[0]+'" aria-pressed="'+(tab===x[0])+'">'+x[1]+'</button>'}).join("")+'</div>';
  if(tab==="ev"){var bl="";for(c=up;c>=0;c--)bl+=stopBlock(c);h+=bl||'<p class="note">'+T.dosEmpty+'</p>'}
  else if(tab==="sus"){var notes={},add=function(k,t,lie){(notes[k]=notes[k]||[]).push([t,lie])};
    for(c=0;c<=up;c++){var S=D.ST[c];(S.notes||[]).forEach(function(n){add(n[0],n[1])});if(S.wit&&G.asked[c]!=null)add(S.wit.who,S.wit.q[G.asked[c]][2]);if(S.think&&S.think.note&&G.th[c]&&G.th[c].ok)add(S.think.note[0],S.think.note[1],true)}
    h+=D.SUS.map(function(s){var n=notes[s.k]||[];return'<div class="who">'+av(s.k)+'<b>'+esc(s.n)+(s.a?" ("+s.a+")":"")+'</b><small>'+esc(s.r)+'</small><small>'+esc(s.l)+'</small><div class="bars"><u style="width:'+s.st[0]+'%"></u><u class="mp" style="width:'+s.st[1]+'%"></u></div><ul>'+(n.length?n.map(function(x){return'<li'+(x[1]?' class="lie"':'')+'>'+esc(x[0])+'</li>'}).join(""):'<li class="note">'+T.susNone+'</li>')+'</ul></div>'}).join("")}
  else h+='<p class="note">'+T.logT+'</p>'+logTable(G&&G.ch<N?G.ch:-1,seenUpto());
  h+='<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>';var b=sheet(h);$("#shX").onclick=closeSheet;
  b.onclick=function(e){var t=e.target.closest("[data-tab]");if(t)dossier(t.dataset.tab)}}

/* ---------- menu ---------- */
function menuSheet(){sheet('<h2>'+T.menu+'</h2><button type="button" class="btn" id="mBack">'+T.mMap+'</button><button type="button" class="btn ghost dk" id="mHow">'+T.howH+'</button><button type="button" class="btn ghost dk" id="mSnd">'+fill(T.mSnd,{v:Wk.sound()?T.on:T.off})+'</button>'+(TEST?'<button type="button" class="btn ghost dk" id="mSkip">'+T.mSkip+'</button>':'')+'<button type="button" class="btn ghost dk" id="mStop">'+T.mStop+'</button><button type="button" class="btn ghost dk" id="mWipe">'+T.mWipe+'</button>');
  $("#mBack").onclick=closeSheet;$("#mSnd").onclick=function(){Wk.sound(!Wk.sound());sndUi();menuSheet()};$("#mHow").onclick=function(){$("#bHow").onclick()};
  if(TEST)$("#mSkip").onclick=function(){closeSheet();var t=target();if(t){G.force=t;P.x=t.x;P.y=t.y;stopGo()}else verdict()};
  $("#mStop").onclick=function(){quit(true)};$("#mWipe").onclick=function(){confirmSheet(T.wipeH,T.wipeT,T.wipeY,function(){LS.del(GK);LS.del(WK);quit(false);toast(T.wiped)})}}

/* ---------- lantaarns verzamelen (blijft staan, ook na wissen van een wandeling) ---------- */
function signsUi(){var b=$("#bSigns");if(b)b.textContent=fill(T.signsBtn,{n:LS.get(SK,[]).length})}
function signsSheet(msg){var have=LS.get(SK,[]),all=have.length>=D.SIGNS.length;
  var b=sheet('<h2>'+T.signsH+'</h2><p>'+T.signsT+'</p><div class="lants">'+D.SIGNS.map(function(w,i){var on=have.indexOf(i)>=0;return'<div class="'+(on?"on":"")+'"><i></i><b>'+(i+1)+'</b><span>'+(on?esc(w):"…")+'</span></div>'}).join("")+'</div>'+
    (all?'<button type="button" class="btn" id="sgE">'+T.signsOpen+'</button>':'<label class="lbl dk" for="sgI">'+T.signsIn+'</label><div class="sgRow"><input id="sgI" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="24"><button type="button" class="btn sm" id="sgA">'+T.signsAdd+'</button></div>')+'<p class="warn dk" id="sgM">'+esc(msg||"")+'</p><button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');
  $("#shX").onclick=closeSheet;
  if(all)$("#sgE").onclick=function(){var b2=sheet('<h2>'+esc(D.EPI.h)+'</h2>'+ps(D.EPI.p)+'<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');$("#shX").onclick=closeSheet;sfx("win")};
  else{var add=function(){var v=$("#sgI").value.trim().toLowerCase(),i=D.SIGNS.indexOf(v);if(i<0&&D.SIGNS_ALT)i=D.SIGNS_ALT.indexOf(v);if(i<0){$("#sgM").textContent=T.signsBad;sfx("fout");return}if(have.indexOf(i)>=0){$("#sgM").textContent=T.signsHave;return}have.push(i);LS.set(SK,have);sfx("goed");signsUi();signsSheet(fill(T.signsNew,{n:i+1}))};
    $("#sgA").onclick=add;$("#sgI").onkeydown=function(e){if(e.key==="Enter")add()}}}
if($("#bSigns"))$("#bSigns").onclick=function(){signsSheet()};

/* ---------- personagekaart: kies een lantaarn, eventueel een eigen foto erbij; alles blijft op het toestel ---------- */
function cardSheet(){var pick=D.ROLES[0],photo=null;
  var b=sheet('<h2>'+T.cardH+'</h2><p>'+T.cardT+'</p><div class="cdPick" id="cdP">'+D.SUS.map(function(w){return'<button type="button" data-k="'+w.k+'" aria-pressed="'+(w.k===pick)+'" style="--c:'+w.c+'">'+av(w.k)+'<span>'+esc(w.n)+'</span></button>'}).join("")+'</div><p class="note" id="cdW"></p><div class="cdPh" id="cdPh"></div><canvas id="cdC" width="1080" height="1350"></canvas><label class="btn ghost dk" for="cdF">'+T.cardPhoto+'</label><input id="cdF" type="file" accept="image/*" hidden><button type="button" class="btn" id="cdS">'+T.cardSave+'</button><button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');
  var cv=$("#cdC"),g=cv.getContext("2d");
  var draw=function(){var w=who(pick),W2=1080,H=1350;$("#cdW").textContent=fill(T.cardWear,{c:w.cn,a:w.at});
    var gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#2b2470");gr.addColorStop(1,"#3b2a7d");g.fillStyle=gr;g.fillRect(0,0,W2,H);
    if(photo){var r=Math.max(W2/photo.width,980/photo.height),pw=photo.width*r,ph=photo.height*r;g.save();g.beginPath();g.rect(40,40,1000,980);g.clip();g.drawImage(photo,540-pw/2,530-ph/2,pw,ph);g.restore()}
    else{var rg=g.createRadialGradient(540,520,40,540,520,560);rg.addColorStop(0,w.c);rg.addColorStop(.5,"rgba(90,82,173,.55)");rg.addColorStop(1,"rgba(43,36,112,0)");g.fillStyle=rg;g.fillRect(40,40,1000,980);g.fillStyle="rgba(246,241,255,.92)";g.font="700 420px 'Chakra Petch','Arial Narrow',sans-serif";g.textAlign="center";g.fillText(w.n.charAt(0),540,670)}
    g.lineWidth=14;g.strokeStyle=w.c;g.strokeRect(40,40,1000,980);
    g.fillStyle=w.c;g.fillRect(40,1020,1000,14);g.textAlign="left";g.fillStyle="#f6f1ff";g.font="700 120px 'Chakra Petch','Arial Narrow',sans-serif";g.fillText(w.n,60,1170);
    g.fillStyle=w.c;g.font="600 46px 'Chakra Petch','Arial Narrow',sans-serif";g.fillText(w.r.toUpperCase(),64,1236);
    g.fillStyle="#c3bdf5";g.font="500 34px 'Chakra Petch','Arial Narrow',sans-serif";g.fillText(D.ART.card,64,1296);
    g.textAlign="right";g.fillStyle="#f6f1ff";g.font="700 54px 'Chakra Petch','Arial Narrow',sans-serif";g.fillText("STILL ONLINE",1020,1236);g.fillStyle="#ff8fb1";g.font="500 34px 'Chakra Petch','Arial Narrow',sans-serif";g.fillText(D.ART.date,1020,1296)};
  draw();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if($("#cdC"))draw()});
  $("#shX").onclick=closeSheet;
  $("#cdP").onclick=function(e){var bt=e.target.closest("[data-k]");if(!bt)return;pick=bt.dataset.k;$$("#cdP button").forEach(function(x){x.setAttribute("aria-pressed",x===bt)});draw();sfx("klik")};
  var phs=LS.get(PK,{}),ks=Object.keys(phs);$("#cdPh").innerHTML=ks.map(function(k){return'<button type="button" data-ph="'+k+'"><img src="'+phs[k]+'" alt=""></button>'}).join("");
  $("#cdPh").onclick=function(e){var bt=e.target.closest("[data-ph]");if(!bt)return;var im=new Image();im.onload=function(){photo=im;draw()};im.src=phs[bt.dataset.ph]};
  if(ks.length){var im0=new Image();im0.onload=function(){photo=im0;draw()};im0.src=phs[ks[ks.length-1]]}
  $("#cdF").onchange=function(){var f=this.files&&this.files[0];if(!f)return;var im=new Image();im.onload=function(){photo=im;draw()};im.src=URL.createObjectURL(f)};
  $("#cdS").onclick=function(){cv.toBlob(function(bl){if(!bl)return;var a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="still-online-"+who(pick).n.toLowerCase()+".png";document.body.appendChild(a);a.click();a.remove();toast(T.cardSaved)},"image/png")}}

/* ---------- startscherm: zes lantaarns die opstijgen; twee ervan bewegen precies gelijk ---------- */
var heroRaf=0;
function hero(on){cancelAnimationFrame(heroRaf);var cv=$("#hero");if(!on||!cv)return;var g=cv.getContext("2d"),w=0,h=0,dpr=1,still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rs=function(){dpr=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr};rs();
  var f=function(t){if($("#home").hidden)return;if(cv.clientWidth!==w||cv.clientHeight!==h)rs();g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
    D.SUS.forEach(function(s,i){var tw=s.k==="N"?2:i,per=16000+tw*1700,u=still?.45:((t+tw*3100)%per)/per,x=w*(.12+.152*i)+Math.sin(u*6.283+tw)*14,y=h*(.98-.62*u),a=Math.sin(u*3.1416);
      var rg=g.createRadialGradient(x,y,1,x,y,34);rg.addColorStop(0,s.c);rg.addColorStop(1,"rgba(0,0,0,0)");g.globalAlpha=.5*a;g.fillStyle=rg;g.beginPath();g.arc(x,y,34,0,7);g.fill();
      g.globalAlpha=.9*a;g.fillStyle=s.c;g.beginPath();g.arc(x,y,4.5,0,7);g.fill()});
    g.globalAlpha=1;if(!still)heroRaf=requestAnimationFrame(f)};heroRaf=requestAnimationFrame(f)}

document.addEventListener("visibilitychange",function(){if(document.hidden&&G)save()});
/* voor tests en voor het snel doorlopen op de testsite */
if(DEV)window.SO={state:function(){return G},skip:function(){if(stg.skipFn)stg.skipFn()},P:function(){return P},goto:function(){var t=target();if(t){P.x=t.x;P.y=t.y}}};
MW.pro.ready.then(function(){if(!G)home()});
home();
})();
