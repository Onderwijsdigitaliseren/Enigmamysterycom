/* Thirty-One Minutes (formerly The Dog Came Home Alone) – all text (EN). Same keys as data-nl.js; see games/hond/README.md.
   The setting stays Dutch (the street, the names, number 17). */
window.HW_DATA={
lang:"en",
ALT:{lang:"nl",url:"nl/eenendertig-minuten.html"},
/* text that sits in or on a picture */
ART:{lijstH:"Save the lime tree!",sigA:"WILL · 2011 · J. BRANDS",sigB:"PETITION ‘SAVE THE LIME TREE’ · THIS YEAR · NO. 17",cam:["TUE 22:04:17 · no. 17","TUE 22:36:40 · no. 17"],home:"home"},
T:{title:"Thirty-One Minutes",stop:"Stop",corner:"Corner of",back:"Back",cancel:"Cancel",close:"Close",next:"Continue",toMap:"Back to the map",
  start:"Start the walk",lockTag:"🔒 ",edit:"Change",editX:"Done",
  sumOut:"Outdoors, in your own streets",sumIn:"Indoors, on steps",sumSofa:"On the sofa, no walking",sumNear:"compact, ± 2 km",sumFar:"roomy, ± 3 km",
  testNote:"Test version: everything is open.",
  newH:"Start again?",newT:"You still have a walk in progress. If you start again, it is gone.",newY:"Start again",
  wipeH:"Wipe progress?",wipeT:"Your walk in progress will be wiped.",wipeY:"Wipe",wiped:"Wiped.",
  fail:"That didn't work",loc:"Finding your location…",pois:"Mapping your streets…",nomap:"The map won't load. You're walking on the street plan.",
  noGps:"This device doesn't share a location. Choose Indoors or On the sofa.",denied:"Your location isn't available. Turn location on, or choose Indoors or On the sofa.",
  inH:"Walking indoors",inT:"You walk Hanneke's round on steps: around the house, on a treadmill or on the spot. At each stop you pause for the clue. How do you want to walk?",
  inSensor:"Count my steps",inSensorS:"Keep the phone in your hand or pocket",inTempo:"Steady pace",inTempoS:"The phone lies still; the steps tick by themselves",
  inNoSensor:"This device doesn't report movement. You're walking at a steady pace.",inNoLoc:"Your streets aren't known, so you're walking on a drawn map.",
  inSteps:"steps",inPaused:"Paused. The route will wait.",inGoing:"Keep walking. Mos came this way too.",inPause:"Pause",inResume:"Walk on",
  hud:["Time","Stop","Clues","Distance"],hudIn:"Steps",
  barBoard:"Case file",barPeople:"People",barLog:"Tracker",
  radar:"Stop {n} · {d} m to go",radarWarm:"Stop {n} · close, {d} m",radarHot:"Stop {n} · nearly there, {d} m",radarIn:"Stop {n} · {d} steps to go",radarHere:"You're at stop {n}",radarCont:"Stop {n} · you were busy here",radarAll:"All stops walked",
  at:"Tracker stop at {p}",open:"Look at this stop",cont:"Carry on at stop {n}",walk:"Walk there",force:"I can't get there: open the stop",
  demoTip:"Tap the map or ‘Walk there’ to walk.",
  logH:"Tracker Mos · Tuesday",logStay:"{m} min still",logNoStay:"didn't stop",logLeg:"{d} m",toClue:"What's here?",toWit:"Talk to {n}",toThink:"Think it over",toBoard:"To the case file",
  kinds:{spoor:"Trace",getuige:"Witness",beeld:"Image",data:"Tracker"},
  askH:"You may ask one question",askNote:"The other question stays unasked. Sometimes you find the answer further on.",asked:"Your question",
  thinkH:"Think it over",thinkWrong:"That doesn't fit what you have.",thinkRight:"That's right.",
  boardH:"In the case file",boardNew:"New in the case file",
  dosH:"The case file",tabEv:"Clues",tabSus:"People",tabLog:"Tracker",dosEmpty:"Nothing yet. Walk to the first stop.",susNone:"Nothing known yet.",reread:"Read again",
  logT:"The round normally takes forty minutes. On Tuesday it took an hour and thirty-nine.",logQ:"?",
  vH:"The accusation",vT:"Sanne is calling the detectives. What do you tell them?",vGo:"This is what happened",vPick:"Choose an answer to every question.",vWrong:"That doesn't fit the case file. {n} out of 3 right. Look again.",vRight:"Within the hour the detectives are at the door of no. 17.",
  endH:"Solved",endRank:["Passer-by","Witness","Detective","Chief inspector"],endMin1:"1 minute",endTime:"{m} minutes",endHour:"{h} h {m} min",endHour0:"{h} h",endKm:"{k} km",endSteps:"{k} steps",
  endScore:"{n} of the {m} thinking questions right first time",endQ4ok:"And you knew how Mos got to the pond.",endQ4no:"Only how Mos got to the pond you had wrong: he was in the estate car.",endHome:"Back to the start",
  trialEndH:"End of the practice round",trialEndT:"You've walked the first three stops. The other eleven, with the camera, the gate and the pond, are in the full walk.",
  menu:"Menu",mMap:"Back to the map",mSnd:"Sound: {v}",on:"on",off:"off",mSkip:"Test: jump to the stop",mStop:"Stop and save",mWipe:"Wipe the walk",
  howH:"How does it work?",skip:"Test ⏭"},
WN:{out:"You walk past fourteen real places in your own streets, close together.",in:"Workout: you walk the round on steps, around the house, on the spot or on a treadmill.",sofa:"No walking: you tap a drawn map to go from stop to stop."},
HOW:["On Tuesday evening the tracker in Mos's collar logged fourteen stops. The map puts them on real places around you.","Walk from stop to stop. Each stop holds one clue: a trace, a witness, an image or a line from the tracker.","With a witness you may ask one question. Everyone lies about one thing. The tracker never lies.","Everything goes into your case file. After stop 14 you say where Hanneke died, who did it and why."],
SAFE:"Stay on public roads and mind the traffic. You never have to go inside or ring a doorbell: everyone in this story is made up.",
TYPES:{kerk:"the church",hotel:"the hotel",bank:"the bank",apotheek:"the pharmacy",cafe:"the café",bieb:"the library",park:"the park",school:"the school",kunst:"the artwork",tank:"the petrol station",winkel:"the shop",halte:"the bus stop",post:"the post box",bankje:"the bench",hoek:"the street corner"},
STREETS:{"Strand Lane":"Lime Tree Lane"},
DEMO:[["bankje","The bench"],["post","The post box"],["park","The green"],["cafe","The Lime Tree café"],["kerk","The church"],["winkel","The corner shop"],["halte","Lime Tree Lane stop"],["school","The school"],["bieb","The library"],["kunst","The statue"],["bank","The bank"],["apotheek","The pharmacy"],["hotel","The hotel"]],

/* ---------- people ---------- */
SUS:[
  {k:"H",n:"Hanneke Vos",a:63,r:"The victim",l:"Worked at a notary's office for thirty years. Widow. Wrote everything down."},
  {k:"S",n:"Sanne Vos",a:34,r:"Her niece",l:"Doesn't believe in a fall. Gave you the tracker log."},
  {k:"R",n:"Ruud Hendriks",a:58,r:"The neighbour",l:"Wants the lime tree between their gardens cut down."},
  {k:"M",n:"Marleen de Wit",a:61,r:"A friend",l:"Runs a flower shop. Has known Hanneke for forty years."},
  {k:"D",n:"Daan",a:19,r:"Delivery rider",l:"Rides a scooter for the pizzeria."},
  {k:"P",n:"Petra Koster",a:47,r:"Looks after Mr Brands",l:"Has done his shopping, his post and his house for two years."},
  {k:"B",n:"Mr Brands",a:88,r:"Lives at no. 17",l:"Never leaves the house any more, everyone says."},
  {k:"W",n:"Mos",a:0,r:"The dog",l:"A Frisian pointer, six years old. The only one who was there."}],

/* ---------- prologue ---------- */
PRO:{from:"Sanne Vos",
  msg:["My aunt walked her dog every evening at half past nine. The same round, forty minutes. For eleven years.","On Tuesday Mos stood at the door alone at ten past eleven. His lead was dragging behind him.","On Wednesday morning she lay by the pond. The police call it an accident. The file is closed.","Mos wears a tracker. Fourteen stops. At one of them he stood still for thirty-one minutes."],
  logT:"Fourteen stops. An hour and thirty-nine minutes.",
  ask:"Walk it for me. I want to know what happened in that half hour.",go:"I'll walk it"},

/* ---------- the fourteen stops ---------- */
ST:[
{name:"The front door",log:["21:31",0,0,"set off"],
 scene:["This is where the round begins. Hanneke's coat is still on the rack, Sanne says. Her walking shoes are not."],
 clue:{k:"spoor",t:"The lead",p:["Mos's lead is back on its hook. The handle has been wet and dried hard.","There's a poo-bag holder on the lead. On the collar, a little copper address tube, screwed shut.","Sanne: ‘She walked this round for eleven years. She never tripped.’"]},
 board:"Set off 21:31. Normally forty minutes. On Tuesday: an hour and thirty-nine.",notes:[["S","Has you walk the round again."],["W","Came home alone on Tuesday at 23:10, lead dragging behind him."]]},

{name:"The fence",log:["21:33",2,130],
 scene:["Two minutes still at the neighbour's fence. An old lime tree leans over it. A letter from the council is stapled to the post."],
 clue:{k:"spoor",t:"Application to fell a tree",p:["‘Applicant: R. Hendriks. Reason: shade on solar panels.’","Underneath, in pen: ‘Objection lodged by Mrs H. Vos, with 23 signatures.’"]},
 wit:{who:"R",say:["‘Tuesday? I didn't see her. I was in all evening. Football.’"],
  q:[["What was the row about?",["‘That tree. I've got eight thousand euros of panels sitting in the shade.’","‘And she goes round the whole street with a petition. Even old Brands at number 17 signed it. That man doesn't even get out of bed any more.’"],"Says even Mr Brands signed the petition."],
     ["Can anyone confirm you were home?",["‘I live alone. So no.’","‘But I'm not going to push someone into a pond over a tree, if that's what you mean.’ Nobody had said anything about pushing."],"Nobody can confirm he was at home."]]},
 board:"A row about the lime tree. Hanneke collected 23 signatures.",notes:[["R","Says: in all evening, football."]]},

{name:"The post box",log:["21:38",1,240],
 scene:["One minute. Just long enough to post something."],
 clue:{k:"spoor",t:"The draft",p:["On Hanneke's desk Sanne found a draft, in her neat handwriting:","‘To: Akkermans & Vliet, notaries. Attn Mr Akkermans. Re: signature B., will 2011. Copy please. Urgent.’","Akkermans & Vliet is the office where she worked for thirty years."]},
 board:"On Tuesday evening Hanneke posted a letter to her old notary's office: ‘signature B.’",notes:[["H","Asked her old office for a signature from 2011."]]},

{name:"The bench",log:["21:42",6,230],
 scene:["Six minutes still. Sanne has pulled up the logs of earlier weeks: Mos never stopped here."],
 clue:{k:"spoor",t:"Two cups",p:["Under the bench lie two paper cups from the snack bar. One has lipstick on it.","Hanneke didn't wear lipstick."]},
 wit:{who:"M",say:["Marleen lives on the little square further on. She only half opens the door.","‘Tuesday? No, I didn't see her. I had an early night.’"],
  q:[["Is it true you borrowed money from her?",["‘Eight thousand euros. For the shop, after covid.’","‘She'd get it back. She knew that. She never nagged about it.’ She looks past you."],"Borrowed eight thousand euros from Hanneke."],
     ["When did you last speak to her?",["‘Last week. At the market.’","‘Her mind was somewhere else. She kept on about a lamp that came on every evening to the second. I thought: Hanneke, take a holiday.’"],"Hanneke talked about a lamp that came on every evening to the second."]]},
 board:"Six minutes on the bench. Two cups, one with lipstick.",notes:[["M","Says: didn't see her on Tuesday, early night."]]},

{name:"The book box",log:["21:51",3,250],
 scene:["A little free library on a post. Behind the glass hangs a copy of the petition: ‘Save the lime tree’."],
 clue:{k:"beeld",t:"The petition",art:"lijst",p:["Twenty-three names. Next to number 17 there is a small pencil cross, so faint you almost miss it.","It is the only name Hanneke marked."]},
 board:"On the petition, ‘J. Brands, no. 17’ has a pencil cross by Hanneke.",notes:[["B","His signature is on the petition for the lime tree. Hanneke put a cross next to it."]]},

{name:"The lamp post",log:["21:57",6,240,"opposite no. 17"],
 scene:["This isn't part of the old round. Until three weeks ago Mos walked straight past here.","Since then he stood here for six, seven minutes every evening. Right opposite number 17."],
 clue:{k:"data",t:"Three weeks of detour",p:["What you see from here: the curtains of no. 17 are closed. The front garden is neat. The letterbox is empty.","One lamp is on in the front room. Sanne checked: on at 19:00, off at 23:00. Every evening, to the second.","No person lives like that. A timer does."]},
 board:"For three weeks Hanneke stood opposite no. 17 for six minutes every evening. The lamp there is on a timer.",notes:[["B","Curtains closed, lamp on a timer."],["H","Watched no. 17 for three weeks."]]},

{name:"The doorbell",log:["22:04",1,60,"across from no. 17"],
 scene:["The neighbours across the road have a doorbell with a camera. Mrs Yilmaz shows you Tuesday's footage."],
 clue:{k:"beeld",t:"Camera across the road",art:"cam",p:["22:04. Hanneke ties Mos to the gate of no. 17 and rings the bell. The door opens. In the doorway: an arm in a pale sleeve.","Mrs Yilmaz: ‘It only records when something moves. After that there's nothing for half an hour.’","22:36. A grey estate car reverses off the drive of no. 17. Its lights are off."]},
 board:"22:04: Hanneke goes into no. 17. 22:36: a grey estate car leaves the drive, lights off.",notes:[["H","Went into no. 17 at 22:04. Never came out again on camera."]]},

{name:"The gate of no. 17",log:["22:05",31,20],
 scene:["This is where Mos was tied up. There are fresh tooth marks in the gatepost, and the grass beneath it is scratched bare."],
 clue:{k:"data",t:"Thirty-one minutes",p:["Arrived 22:05. Left 22:36.","A dog that pulls at a gate for half an hour wants to get somewhere. Or away from something."]},
 wit:{who:"P",say:["Petra Koster opens the door before you can ring. She smiles. The smile stays a little too long.","‘Hanneke? Yes, she was here on Tuesday. She rang, asked how Mr Brands was doing. He was already asleep. Two minutes, then she walked on.’","‘Terrible. She was such a careful person. Always writing everything down.’ She looks at your hands, as if you were holding something."],
  q:[["May I speak to Mr Brands for a moment?",["‘He sleeps a lot. The doctor doesn't want visitors.’","‘I do everything for him. Shopping, post, the bank. For two years now. He has nobody else.’","Behind her the hall smells of bleach. Upstairs it is dead quiet."],"Nobody is allowed to see Mr Brands. She does his banking too."],
     ["Whose is the grey estate car?",["‘It's his. He hasn't driven for years.’","‘I use it for the shopping. Tuesday? No, it stood on the drive all evening.’"],"Drives Mr Brands's grey estate car. Says it stood on the drive all Tuesday evening."]]},
 think:{q:"Petra says: two minutes. What does the tracker say?",o:["About two minutes as well","Thirty-one minutes","That Mos was never here"],a:1,
  why:"Mos stood here from 22:05 to 22:36. And on the camera Hanneke never comes out again.",hint:"Look at this stop's line in the tracker.",note:["P","Lies about the time: not two minutes but thirty-one."]},
 board:"Mos stood at the gate for 31 minutes. Petra says: two minutes.",notes:[["P","Says: Hanneke was there for two minutes and walked on."]]},

{name:"The lay-by",log:["22:37",4,420,"420 m in 50 seconds"],
 scene:["A lay-by at the edge of the green. Left the gate at 22:36:40. Arrived here at 22:37:30."],
 clue:{k:"data",t:"Four hundred and twenty metres",p:["Every other stretch of the round was at walking pace: eighty metres a minute.","This stretch went six times as fast. In one straight line, down the middle of the road."]},
 wit:{who:"D",say:["Daan is standing by his scooter. He delivers for the pizzeria.","‘On Tuesday there was a grey estate car here. Boot open, lights off. I thought: someone dumping rubbish.’"],
  q:[["What exactly did you see?",["‘Someone lifted something heavy out of the boot. In a blanket or something.’","‘And a dog jumped out. It went running round it like mad. Then I rode on, I still had two addresses.’"],"Saw someone lift something heavy out of the boot. A dog jumped out of the car."],
     ["What time was that?",["‘Just after half ten. My shift ends at half ten, this was my last run.’","‘I'm sure, because my boss texted at 22:41 asking where I was.’"],"Saw the estate car here just after half past ten, before 22:41."]]},
 think:{q:"How did Mos get from the gate to the lay-by?",o:["He ran, lead trailing behind him","In a car","The tracker lost its way for a moment"],a:1,
  why:"Thirty kilometres an hour, dead straight down the road, and it starts the very second the estate car leaves the drive.",hint:"Work it out: 420 metres in 50 seconds.",note:["P","The estate car did not stand on the drive all Tuesday evening."]},
 board:"420 metres in 50 seconds: Mos was in a car. Daan saw a grey estate car here.",notes:[["D","Saw a grey estate car by the green on Tuesday, boot open, lights off."]]},

{name:"The pond",log:["22:42",5,70],
 scene:["This is where Hanneke was found on Wednesday morning. Someone has left flowers. They have already gone brown.","Mos stayed here for five minutes. His paw prints are in the mud, in circles around one spot."],
 clue:{k:"spoor",t:"The police report",p:["‘Presumably slipped, striking the head on the timber edging.’","Sanne reads on: ‘Footwear clean, soles dry. Glasses not found.’","It rained for three days. The bank is one big mud bath."]},
 think:{q:"What doesn't fit a fall?",o:["It was too dark to fall there","Her shoes are clean, and the bank is mud","Mos would have stopped her"],a:1,
  why:"Anyone who walks here has mud on their soles. Hanneke didn't walk here. She was laid here.",hint:"Read the report again, then look at the ground.",note:["H","Did not fall by the pond. She was laid there."]},
 board:"Clean shoes in the mud. Glasses gone. Hanneke was laid by the pond.",notes:[]},

{name:"The bushes",log:["22:49",9,190],
 scene:["Nine minutes in the bushes. A tuft of brown-and-white hair still hangs on a branch, at lead height.","Next to it lies a heap of fresh prunings. Lime branches."],
 clue:{k:"spoor",t:"The glove",art:"glove",p:["Among the branches lies a work glove. On the label, in marker pen: ‘R.H.’"]},
 wit:{who:"R",say:["Ruud goes red right down his neck.","‘All right. I was here. I'd already pruned that lime, without a permit, and I dumped it here.’","‘There was a dog stuck in the bushes. Lead round a branch. I untangled him and he was gone. I said nothing, because then I'd have had to say what I was doing here.’"],
  q:[["What did you see by the pond?",["‘As I walked up, a car drove away from the lay-by. No lights. An estate car.’","‘I didn't look at the pond itself. I wish I had.’"],"Saw an estate car drive away from the green without lights, around a quarter to eleven."],
     ["Why was the dog in here?",["‘He was terrified. He kept looking back at the pond.’","‘Someone chased him off, if you ask me. A dog doesn't just walk away from its owner.’"],"Thinks someone chased Mos away from the pond."]]},
 board:"Ruud wasn't at home: he dumped prunings here and set Mos free.",notes:[["R","Lied about being home. Dumped prunings by the green. Set Mos free."]]},

{name:"The little square",log:["23:00",2,170],
 scene:["Two minutes at Marleen's door. There are scratches at the bottom of it, at the height of a dog's paw."],
 clue:{k:"getuige",t:"Marleen tells it after all",p:["This time she opens the door all the way. She has been crying."]},
 wit:{who:"M",say:["‘I heard him scratching. I thought it was Hanneke coming back to go on about the money. I didn't open the door.’","‘We sat on the bench on Tuesday. Coffee from the snack bar. She said: the money can wait, Marleen, I've got something else on my mind.’","‘She said: I'm going to ring the bell at Brands's tonight. If I'm right, nobody has lived there for months.’"],
  q:[["Why did she think that?",["‘Because of that signature on the petition. She said: I watched that man sign his will in 2011. That's not how he writes.’","‘And the rubbish. One bag a fortnight, she said. For a man with a carer.’"],"Hanneke witnessed Brands's will in 2011. She didn't recognise his signature on the petition."],
     ["Why didn't you say so straight away?",["‘Because I'm the last one who saw her. With a debt of eight thousand euros.’","‘I thought: if I say we argued on that bench, I'm top of the list.’"],"Kept quiet out of fear: the last to speak to Hanneke, and in debt to her."]]},
 board:"Hanneke to Marleen: ‘If I'm right, nobody has lived there for months.’",notes:[["M","Lied about Tuesday. Sat on the bench with Hanneke."],["H","Went to ring at no. 17 because she thought nobody lived there any more."]]},

{name:"The bus shelter",log:["23:04",3,160],
 scene:["On Tuesday it started raining again at eleven. Mos sheltered here for three minutes.","Your phone rings. An office number."],
 clue:{k:"beeld",t:"Two signatures",art:"sig",p:["‘Akkermans speaking, notary. Mrs Vos's letter was on my desk on Wednesday morning. I only heard afterwards.’","‘She asked for the signature of Mr J. Brands under his will of 2011. She witnessed it herself. I'm sending you the photo.’","‘And one more thing. Last week a colleague was offered a power of attorney to sell the house at number 17. In the name of Ms P. Koster.’"]},
 think:{q:"Look at the two signatures. What do you see?",o:["The same hand, just older and shakier","Two different hands","Impossible to say"],a:1,
  why:"In 2011 Brands wrote his name in one stroke, with a loop back under the name. On the petition there are separate letters, upright, no loop. Someone else signed for him.",hint:"Watch the loop under the name, and how the letters join up.",note:["P","Offered a power of attorney to sell Brands's house. The signature of Brands on the petition is not his."]},
 board:"The signature on the petition isn't Brands's. Petra has a power of attorney to sell his house.",notes:[["B","Signed his will in 2011. Hanneke was a witness."]]},

{name:"Home",log:["23:10",0,240,"home"],
 scene:["Ten past eleven. This is where Mos stood on Tuesday, at a closed door.","Sanne is sitting on the step with the collar in her hands. ‘That little tube,’ she says. ‘I can't get it open.’","You can."],
 clue:{k:"spoor",t:"From the address tube",art:"note",p:["There's no address in it. There's a page in it, torn from a notebook and rolled up small.","She slipped it in when she tied him to the gate.","He had it with him all along."]},
 board:"In Mos's address tube: the last page from Hanneke's notebook.",notes:[["H","Slipped her notes into Mos's collar before she rang the bell."]]}
],

/* Hanneke's page (stop 14) */
NOTE:["no. 17","lamp on 19.00, off 23.00. Every day.","post: P. collects it, every morning","rubbish: 1 bag per 2 weeks","sign. petition ≠ will 2011","B. not seen by anyone since March","Tuesday: ring the bell.","If I don't come back: the dog knows the way."],
/* names on the petition (stop 5) */
LIJST:[["14","A. Yilmaz","no. 16"],["15","M. de Wit","Square 3"],["16","T. van Dam","no. 21"],["17","J. Brands","no. 17"],["18","S. Vos","Dorpsstraat"],["19","K. Bouzid","no. 9"]],

/* ---------- the accusation ---------- */
V:[
 {q:"Where did Hanneke die?",o:["By the pond","In the house at no. 17","On the bench","In the bushes"],a:1},
 {q:"Who did it?",o:["Ruud Hendriks","Marleen de Wit","Petra Koster","Daan"],a:2},
 {q:"Why?",o:["The row about the lime tree","The debt of eight thousand euros","Hanneke discovered that Mr Brands is no longer there","She saw someone dumping waste"],a:2},
 {q:"Bonus: how did Mos get to the pond?",o:["He walked there himself","In the estate car","Daan brought him","It's on his usual round"],a:1}],
END:{
 said:["Under the new patio behind no. 17 the detectives find Mr Brands. He died in March, in his sleep. Petra Koster told no one. For nine months his pension simply kept coming in.","Hanneke's glasses are lying under the coat rack in the hall.","Petra: ‘She stood in the hall and asked: where is he, Petra? She wanted to go upstairs. I only held her back.’ Hanneke fell against the stairs.","Then the blanket, the estate car, the pond. Only the dog would not let himself be caught again."],
 will:["Petra Koster has been arrested for manslaughter, disposing of a body and fraud. She has not said a word since.","Ruud has withdrawn his application. He doesn't say why.","Marleen brought Sanne an envelope. There was no note in it.","Mos lives with Sanne now. At half past nine he is waiting at the door. At number 17 he stops, every evening, until she pulls on the lead."]}
};
