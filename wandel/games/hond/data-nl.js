/* Eenendertig minuten (eerder: De hond kwam alleen thuis) – alle tekst (NL). Zie games/hond/README.md voor de opbouw.
   ST = de veertien stops van de tracker, in vaste volgorde. Per stop:
     name   naam van de stop in het verhaal        log    [aankomst, minuten stil, meters sinds de vorige stop, extra regel]
     scene  wat je ter plekke ziet                  clue   {k:soort (spoor|getuige|beeld|data), t:titel, p:[alinea's], art:tekening}
     wit    getuige: {who, say:[vaste verklaring], q:[[vraag,[antwoord],notitie],[…]]} – je mag één van de twee vragen stellen
     think  denkvraag: {q, o:[opties], a:goede optie, why, hint, note:[wie, notitie]}
     board  regel voor het dossier                notes  [[wie, notitie]] */
window.HW_DATA={
lang:"nl",
ALT:{lang:"en",url:"thirty-one-minutes.html"},
/* tekst die in of op een beeld staat */
ART:{lijstH:"Red de linde!",sigA:"TESTAMENT · 2011 · J. BRANDS",sigB:"LIJST ‘RED DE LINDE’ · DIT JAAR · NR. 17",cam:["DI 22:04:17 · nr. 17","DI 22:36:40 · nr. 17"],home:"thuis"},
T:{title:"Eenendertig minuten",stop:"Stop",corner:"Hoek",back:"Terug",cancel:"Annuleren",close:"Sluiten",next:"Verder",toMap:"Naar de kaart",
  start:"Start de wandeling",lockTag:"🔒 ",edit:"Aanpassen",editX:"Klaar",
  sumOut:"Buiten, in je eigen buurt",sumIn:"Binnen, op stappen",sumSofa:"Op de bank, zonder lopen",sumNear:"compact, ± 2 km",sumFar:"ruim, ± 3 km",
  testNote:"Testversie: alles staat open.",
  newH:"Opnieuw beginnen?",newT:"Je hebt nog een wandeling openstaan. Als je opnieuw begint, is die weg.",newY:"Opnieuw beginnen",
  wipeH:"Voortgang wissen?",wipeT:"Je lopende wandeling wordt gewist.",wipeY:"Wissen",wiped:"Gewist.",
  fail:"Dat lukt niet",loc:"Je locatie zoeken…",pois:"Je buurt in kaart brengen…",nomap:"De kaart laadt niet. Je loopt op de plattegrond.",
  noGps:"Dit toestel geeft geen locatie door. Kies Binnen of Op de bank.",denied:"Je locatie is niet beschikbaar. Zet locatie aan, of kies Binnen of Op de bank.",
  inH:"Binnen lopen",inT:"Je loopt Hannekes rondje op stappen: in huis, op de loopband of op de plaats. Bij elke stop sta je even stil voor de aanwijzing. Hoe wil je lopen?",
  inSensor:"Tel mijn stappen",inSensorS:"Houd de telefoon in je hand of zak",inTempo:"Vast tempo",inTempoS:"De telefoon ligt stil; de stappen lopen vanzelf",
  inNoSensor:"Dit toestel geeft geen beweging door. Je loopt op een vast tempo.",inNoLoc:"Je buurt is niet bekend, dus je loopt op een getekende kaart.",
  inSteps:"stappen",inPaused:"Pauze. De route wacht.",inGoing:"Blijf lopen. Mos liep hier ook.",inPause:"Pauze",inResume:"Loop verder",
  hud:["Tijd","Stop","Aanwijzingen","Afstand"],hudIn:"Stappen",
  barBoard:"Dossier",barPeople:"Mensen",barLog:"Tracker",
  radar:"Stop {n} · nog {d} m",radarWarm:"Stop {n} · dichtbij, {d} m",radarHot:"Stop {n} · bijna, {d} m",radarIn:"Stop {n} · nog {d} stappen",radarHere:"Je staat op stop {n}",radarCont:"Stop {n} · je was hier bezig",radarAll:"Alle stops gelopen",
  at:"Tracker-stop bij {p}",open:"Bekijk deze stop",cont:"Ga verder bij stop {n}",walk:"Loop erheen",force:"Ik kan hier niet komen: open de stop",
  demoTip:"Tik op de kaart of op ‘Loop erheen’ om te lopen.",
  logH:"Tracker Mos · dinsdag",logStay:"{m} min stil",logNoStay:"niet gestopt",logLeg:"{d} m",toClue:"Wat ligt hier?",toWit:"Spreek {n}",toThink:"Even denken",toBoard:"Naar het dossier",
  kinds:{spoor:"Spoor",getuige:"Getuige",beeld:"Beeld",data:"Tracker"},
  askH:"Je mag één vraag stellen",askNote:"De andere vraag blijft liggen. Soms vind je het antwoord verderop.",asked:"Jouw vraag",
  thinkH:"Even denken",thinkWrong:"Dat klopt niet met wat je hebt.",thinkRight:"Dat klopt.",
  boardH:"In het dossier",boardNew:"Nieuw in het dossier",
  dosH:"Het dossier",tabEv:"Aanwijzingen",tabSus:"Mensen",tabLog:"Tracker",dosEmpty:"Nog niets. Loop naar de eerste stop.",susNone:"Nog niets bekend.",reread:"Lees opnieuw",
  logT:"Het rondje duurt normaal veertig minuten. Dinsdag duurde het een uur en negenendertig minuten.",logQ:"?",
  vH:"De aanklacht",vT:"Sanne belt de recherche. Wat zeg je?",vGo:"Dit is wat er gebeurd is",vPick:"Kies bij elke vraag een antwoord.",vWrong:"Dat klopt niet met het dossier. {n} van de 3 goed. Kijk nog eens.",vRight:"De recherche staat binnen een uur voor nr. 17.",
  endH:"Opgelost",endRank:["Voorbijganger","Getuige","Rechercheur","Hoofdinspecteur"],endMin1:"1 minuut",endTime:"{m} minuten",endHour:"{h} uur {m} min",endHour0:"{h} uur",endKm:"{k} km",endSteps:"{k} stappen",
  endScore:"{n} van de {m} denkvragen in één keer goed",endQ4ok:"En je wist hoe Mos bij de vijver kwam.",endQ4no:"Alleen hoe Mos bij de vijver kwam, had je mis: hij zat in de stationwagen.",endHome:"Terug naar het begin",
  trialEndH:"Einde van de proefronde",trialEndT:"Je hebt de eerste drie stops gelopen. De andere elf, met de camera, het hek en de vijver, lopen in de hele wandeling.",
  menu:"Menu",mMap:"Terug naar de kaart",mSnd:"Geluid: {v}",on:"aan",off:"uit",mSkip:"Test: spring naar de stop",mStop:"Stoppen en bewaren",mWipe:"Wandeling wissen",
  howH:"Hoe werkt het?",skip:"Test ⏭"},
WN:{out:"Je loopt langs veertien echte plekken in je eigen buurt, dicht bij elkaar.",in:"Workout: je loopt het rondje op stappen, in huis, op de plaats of op de loopband.",sofa:"Zonder lopen: je tikt op een getekende kaart om van stop naar stop te gaan."},
HOW:["De tracker in Mos’ halsband legde dinsdagavond veertien stops vast. De kaart legt ze op echte plekken om je heen.","Loop van stop naar stop. Op elke stop ligt één aanwijzing: een spoor, een getuige, een beeld of een regel uit de tracker.","Bij een getuige mag je één vraag stellen. Iedereen liegt over één ding. De tracker liegt nooit.","Alles komt in je dossier. Na stop 14 zeg je waar Hanneke stierf, wie het deed en waarom."],
SAFE:"Blijf op de openbare weg en let op het verkeer. Je hoeft nergens naar binnen en nergens aan te bellen: alle mensen in dit verhaal zijn verzonnen.",
TYPES:{kerk:"de kerk",hotel:"het hotel",bank:"de bank",apotheek:"de apotheek",cafe:"het café",bieb:"de bibliotheek",park:"het park",school:"de school",kunst:"het kunstwerk",tank:"het tankstation",winkel:"de winkel",halte:"de bushalte",post:"de brievenbus",bankje:"het bankje",hoek:"de straathoek"},
STREETS:{"Thames":"De Vaart","Strand Lane":"Lindelaan","Oxbridge Street":"Brugstraat","Shaftesbury Row":"Schuine Steeg","Nightingale Road":"Nachtegaallaan","Lantern Mews":"Lantaarnsteeg","Embankment":"Kade","Southbank Walk":"Zuiderkade"},
DEMO:[["bankje","Het bankje"],["post","De brievenbus"],["park","Het plantsoen"],["cafe","Café De Linde"],["kerk","De kerk"],["winkel","De buurtsuper"],["halte","Halte Lindelaan"],["school","De school"],["bieb","De bibliotheek"],["kunst","Het beeld"],["bank","De bank"],["apotheek","De apotheek"],["hotel","Het hotel"]],

/* ---------- mensen ---------- */
SUS:[
  {k:"H",n:"Hanneke Vos",a:63,r:"Het slachtoffer",l:"Werkte dertig jaar op een notariskantoor. Weduwe. Schreef alles op."},
  {k:"S",n:"Sanne Vos",a:34,r:"Haar nicht",l:"Gelooft niet in een val. Gaf jou het trackerlog."},
  {k:"R",n:"Ruud Hendriks",a:58,r:"De buurman",l:"Wil de linde tussen hun tuinen laten kappen."},
  {k:"M",n:"Marleen de Wit",a:61,r:"Een vriendin",l:"Heeft een bloemenzaak. Kent Hanneke al veertig jaar."},
  {k:"D",n:"Daan",a:19,r:"Bezorger",l:"Rijdt op een scooter voor de pizzeria."},
  {k:"P",n:"Petra Koster",a:47,r:"Zorgt voor meneer Brands",l:"Doet al twee jaar zijn boodschappen, zijn post en zijn huis."},
  {k:"B",n:"Meneer Brands",a:88,r:"Woont op nr. 17",l:"Komt zijn huis niet meer uit, zegt iedereen."},
  {k:"W",n:"Mos",a:0,r:"De hond",l:"Stabij, zes jaar. De enige die erbij was."}],

/* ---------- proloog ---------- */
PRO:{from:"Sanne Vos",
  msg:["Mijn tante liet elke avond om half tien haar hond uit. Hetzelfde rondje, veertig minuten. Elf jaar lang.","Dinsdag stond Mos om tien over elf alleen voor de deur. De riem sleepte achter hem aan.","Woensdagochtend lag ze bij de vijver. De politie noemt het een ongeluk. Het dossier is dicht.","Mos draagt een tracker. Veertien stops. Bij één ervan stond hij eenendertig minuten stil."],
  logT:"Veertien stops. Een uur en negenendertig minuten.",
  ask:"Loop het voor me na. Ik wil weten wat er in dat halfuur is gebeurd.",go:"Ik loop het na"},

/* ---------- de veertien stops ---------- */
ST:[
{name:"De voordeur",log:["21:31",0,0,"vertrek"],
 scene:["Hier begint het rondje. Hannekes jas hangt nog aan de kapstok, zegt Sanne. Haar wandelschoenen niet."],
 clue:{k:"spoor",t:"De riem",p:["Mos’ riem hangt weer aan de haak. Het handvat is nat geweest en hard opgedroogd.","Aan de riem zit een poepzakjeshouder. Aan de halsband een koperen adreskokertje, dichtgedraaid.","Sanne: ‘Ze liep dit rondje al elf jaar. Ze struikelde nooit.’"]},
 board:"Vertrek 21:31. Normaal veertig minuten. Dinsdag: een uur en negenendertig.",notes:[["S","Laat jou het rondje nalopen."],["W","Kwam dinsdag om 23:10 alleen thuis, met de riem achter zich aan."]]},

{name:"De schutting",log:["21:33",2,130],
 scene:["Twee minuten stil bij de schutting van de buurman. Erboven steekt een oude linde uit. Aan de paal is een brief van de gemeente geniet."],
 clue:{k:"spoor",t:"Aanvraag kapvergunning",p:["‘Aanvrager: R. Hendriks. Reden: schaduw op zonnepanelen.’","Eronder, met pen: ‘Bezwaar ingediend door mw. H. Vos, met 23 handtekeningen.’"]},
 wit:{who:"R",say:["‘Dinsdag? Ik heb haar niet gezien. Ik was de hele avond binnen. Voetbal.’"],
  q:[["Waar ging de ruzie over?",["‘Die boom. Ik heb voor achtduizend euro panelen liggen in de schaduw.’","‘En zij loopt met een lijst de hele buurt langs. Zelfs de oude Brands van nummer 17 heeft getekend. Die man komt zijn bed niet eens meer uit.’"],"Zegt dat zelfs meneer Brands de lijst tekende."],
     ["Kan iemand bevestigen dat u thuis was?",["‘Ik woon alleen. Dus nee.’","‘Maar ik ga niet iemand de vijver in duwen om een boom, als u dat bedoelt.’ Niemand had iets over duwen gezegd."],"Niemand kan bevestigen dat hij thuis was."]]},
 board:"Ruzie over de linde. Hanneke haalde 23 handtekeningen op.",notes:[["R","Zegt: de hele avond binnen, voetbal."]]},

{name:"De brievenbus",log:["21:38",1,240],
 scene:["Eén minuut. Net lang genoeg om iets te posten."],
 clue:{k:"spoor",t:"Het kladje",p:["Sanne vond op Hannekes bureau een kladje, in haar nette handschrift:","‘Aan: Akkermans & Vliet, notarissen. T.a.v. mr. Akkermans. Betreft: handtekening B., testament 2011. Graag kopie. Spoed.’","Akkermans & Vliet is het kantoor waar ze dertig jaar werkte."]},
 board:"Hanneke postte dinsdagavond een brief aan haar oude notariskantoor: ‘handtekening B.’",notes:[["H","Vroeg haar oude kantoor om een handtekening uit 2011."]]},

{name:"Het bankje",log:["21:42",6,230],
 scene:["Zes minuten stil. Sanne heeft de logs van eerdere weken erbij gepakt: hier stopte Mos nooit."],
 clue:{k:"spoor",t:"Twee bekers",p:["Onder het bankje liggen twee kartonnen bekers van de snackbar. Op één zit lippenstift.","Hanneke droeg geen lippenstift."]},
 wit:{who:"M",say:["Marleen woont aan het pleintje verderop. Ze doet de deur maar half open.","‘Dinsdag? Nee, ik heb haar niet gezien. Ik lag er vroeg in.’"],
  q:[["Klopt het dat u geld van haar leende?",["‘Achtduizend euro. Voor de zaak, na corona.’","‘Ze kreeg het terug. Dat wist ze. Ze heeft er nooit om gezeurd.’ Ze kijkt langs je heen."],"Leende achtduizend euro van Hanneke."],
     ["Wanneer sprak u haar voor het laatst?",["‘Vorige week. Op de markt.’","‘Ze was er niet bij met haar hoofd. Ze had het over een lamp die elke avond op de seconde aanging. Ik dacht: Hanneke, ga op vakantie.’"],"Hanneke had het over een lamp die elke avond op de seconde aanging."]]},
 board:"Zes minuten op het bankje. Twee bekers, één met lippenstift.",notes:[["M","Zegt: dinsdag niet gezien, vroeg naar bed."]]},

{name:"Het buurtkastje",log:["21:51",3,250],
 scene:["Een boekenkastje op een paal. Achter het glas hangt een kopie van de handtekeningenlijst: ‘Red de linde’."],
 clue:{k:"beeld",t:"De handtekeningenlijst",art:"lijst",p:["Drieëntwintig namen. Bij nummer 17 staat een klein potloodkruisje, zo licht dat je het bijna mist.","Het is de enige naam waar Hanneke iets bij zette."]},
 board:"Op de lijst staat bij ‘J. Brands, nr. 17’ een potloodkruisje van Hanneke.",notes:[["B","Zijn handtekening staat op de lijst voor de linde. Hanneke zette er een kruisje bij."]]},

{name:"De lantaarnpaal",log:["21:57",6,240,"tegenover nr. 17"],
 scene:["Dit hoort niet bij het oude rondje. Tot drie weken geleden liep Mos hier in één keer door.","Sindsdien stond hij hier elke avond zes, zeven minuten stil. Recht tegenover nummer 17."],
 clue:{k:"data",t:"Drie weken omweg",p:["Wat je vanaf hier ziet: de gordijnen van nr. 17 zijn dicht. De voortuin is keurig. De brievenbus is leeg.","In de voorkamer brandt één lamp. Sanne heeft het nagekeken: aan om 19:00, uit om 23:00. Elke avond, op de seconde.","Zo leeft geen mens. Zo werkt een tijdklok."]},
 board:"Drie weken lang stond Hanneke elke avond zes minuten tegenover nr. 17. De lamp daar brandt op een tijdklok.",notes:[["B","Gordijnen dicht, lamp op een tijdklok."],["H","Hield drie weken lang nr. 17 in de gaten."]]},

{name:"De deurbel",log:["22:04",1,60,"overburen van nr. 17"],
 scene:["De overburen hebben een deurbel met camera. Mevrouw Yilmaz laat je de beelden van dinsdag zien."],
 clue:{k:"beeld",t:"Camera overburen",art:"cam",p:["22:04. Hanneke bindt Mos aan het hek van nr. 17 en belt aan. De deur gaat open. In de deuropening: een arm in een lichte mouw.","Mevrouw Yilmaz: ‘Hij neemt alleen op als er iets beweegt. Daarna is er een halfuur niets.’","22:36. Een grijze stationwagen rijdt achteruit de oprit van nr. 17 af. De lichten zijn uit."]},
 board:"22:04: Hanneke gaat nr. 17 binnen. 22:36: een grijze stationwagen rijdt de oprit af, lichten uit.",notes:[["H","Ging om 22:04 nr. 17 binnen. Kwam op de beelden niet meer naar buiten."]]},

{name:"Het hek van nr. 17",log:["22:05",31,20],
 scene:["Hier stond Mos vastgebonden. In de hekpaal staan verse tandafdrukken, en het gras eronder is kaalgekrabd."],
 clue:{k:"data",t:"Eenendertig minuten",p:["Aankomst 22:05. Vertrek 22:36.","Een hond die een halfuur aan een hek trekt, wil ergens heen. Of ergens weg."]},
 wit:{who:"P",say:["Petra Koster doet open voordat je kunt aanbellen. Ze glimlacht. De glimlach blijft net te lang staan.","‘Hanneke? Ja, die was hier dinsdag. Ze belde aan, vroeg hoe het met meneer ging. Hij sliep al. Twee minuten, toen liep ze weer door.’","‘Vreselijk. Ze was zo’n zorgvuldig mens. Altijd alles opschrijven.’ Ze kijkt naar je handen, alsof je daar iets in hebt."],
  q:[["Mag ik meneer Brands even spreken?",["‘Hij slaapt veel. De dokter wil geen bezoek.’","‘Ik doe alles voor hem. Boodschappen, post, de bank. Al twee jaar. Hij heeft verder niemand.’","Achter haar in de gang ruikt het naar bleek. Boven is het doodstil."],"Niemand mag meneer Brands zien. Zij doet ook zijn bankzaken."],
     ["Van wie is de grijze stationwagen?",["‘Van meneer. Hij rijdt al jaren niet meer.’","‘Ik gebruik hem voor de boodschappen. Dinsdag? Nee, toen heeft hij de hele avond op de oprit gestaan.’"],"Rijdt in de grijze stationwagen van meneer Brands. Zegt: stond dinsdag de hele avond op de oprit."]]},
 think:{q:"Petra zegt: twee minuten. Wat zegt de tracker?",o:["Ook ongeveer twee minuten","Eenendertig minuten","Dat Mos hier niet is geweest"],a:1,
  why:"Mos stond hier van 22:05 tot 22:36. En op de camera komt Hanneke niet meer naar buiten.",hint:"Kijk naar de regel van deze stop in de tracker.",note:["P","Liegt over de tijd: geen twee minuten, maar eenendertig."]},
 board:"Mos stond 31 minuten aan het hek. Petra zegt: twee minuten.",notes:[["P","Zegt: Hanneke was er twee minuten en liep door."]]},

{name:"De parkeerhaven",log:["22:37",4,420,"420 m in 50 seconden"],
 scene:["Een parkeerhaven aan de rand van het plantsoen. Vertrek bij het hek om 22:36:40. Aankomst hier om 22:37:30."],
 clue:{k:"data",t:"Vierhonderdtwintig meter",p:["Alle andere stukken van het rondje gingen op wandeltempo: tachtig meter per minuut.","Dit stuk ging zes keer zo snel. In één rechte lijn, over de rijbaan."]},
 wit:{who:"D",say:["Daan staat bij zijn scooter. Hij bezorgt voor de pizzeria.","‘Dinsdag stond hier een grijze stationwagen. Klep open, lichten uit. Ik dacht: die dumpt grofvuil.’"],
  q:[["Wat zag je precies?",["‘Iemand tilde iets zwaars uit de achterbak. In een deken of zo.’","‘En er sprong een hond uit. Die ging er als een gek omheen rennen. Toen ben ik doorgereden, ik had nog twee adressen.’"],"Zag iemand iets zwaars uit de achterbak tillen. Er sprong een hond uit de auto."],
     ["Hoe laat was dat?",["‘Even na half elf. Mijn dienst zit er om half elf op, dit was mijn laatste rit.’","‘Ik weet het zeker, want mijn baas appte om 22:41 waar ik bleef.’"],"Zag de stationwagen hier even na half elf, vóór 22:41."]]},
 think:{q:"Hoe kwam Mos van het hek naar de parkeerhaven?",o:["Hij rende, met de riem achter zich aan","In een auto","De tracker was even de weg kwijt"],a:1,
  why:"Dertig kilometer per uur, kaarsrecht over de rijbaan, en het begint op de seconde dat de stationwagen de oprit af rijdt.",hint:"Reken het uit: 420 meter in 50 seconden.",note:["P","De stationwagen stond dinsdag níet de hele avond op de oprit."]},
 board:"420 meter in 50 seconden: Mos zat in een auto. Daan zag hier een grijze stationwagen.",notes:[["D","Zag dinsdag een grijze stationwagen bij het plantsoen, klep open, lichten uit."]]},

{name:"De vijver",log:["22:42",5,70],
 scene:["Hier is Hanneke woensdagochtend gevonden. Iemand heeft er bloemen neergelegd. Ze zijn al bruin.","Mos bleef hier vijf minuten. In de modder staan zijn pootafdrukken, in rondjes om één plek."],
 clue:{k:"spoor",t:"Het politierapport",p:["‘Vermoedelijk uitgegleden, met het hoofd op de beschoeiing.’","Sanne leest verder voor: ‘Schoeisel schoon, zolen droog. Bril niet aangetroffen.’","Het heeft drie dagen geregend. De oever is één modderpoel."]},
 think:{q:"Wat klopt er niet aan een val?",o:["Het was er te donker om te vallen","Haar schoenen zijn schoon, en de oever is modder","Mos had haar tegengehouden"],a:1,
  why:"Wie hier loopt, heeft modder aan zijn zolen. Hanneke heeft hier niet gelopen. Ze is hier neergelegd.",hint:"Lees het rapport nog eens, en kijk dan naar de grond.",note:["H","Is niet bij de vijver gevallen. Ze is daar neergelegd."]},
 board:"Schone schoenen in de modder. Bril weg. Hanneke is bij de vijver neergelegd.",notes:[]},

{name:"De struiken",log:["22:49",9,190],
 scene:["Negen minuten in de bosjes. Aan een tak hangt nog een pluk bruinwit haar, op riemhoogte.","Ernaast ligt een berg vers snoeiafval. Lindetakken."],
 clue:{k:"spoor",t:"De handschoen",art:"glove",p:["Tussen de takken ligt een werkhandschoen. Op het labeltje, met stift: ‘R.H.’"]},
 wit:{who:"R",say:["Ruud wordt rood tot in zijn nek.","‘Goed. Ik was hier. Ik heb die linde alvast gesnoeid, zonder vergunning, en ik heb het hier gestort.’","‘Er zat een hond vast in de bosjes. Riem om een tak. Ik heb hem losgemaakt en hij was weg. Ik heb niks gezegd, want dan had ik moeten vertellen wat ik hier deed.’"],
  q:[["Wat zag u bij de vijver?",["‘Toen ik aan kwam lopen, reed er een auto weg van de parkeerhaven. Zonder licht. Een stationwagen.’","‘Bij de vijver zelf heb ik niet gekeken. Had ik dat maar gedaan.’"],"Zag rond kwart voor elf een stationwagen zonder licht wegrijden bij het plantsoen."],
     ["Waarom zat de hond hier?",["‘Hij was doodsbang. Hij keek steeds achterom naar de vijver.’","‘Iemand heeft hem daar weggejaagd, als u het mij vraagt. Een hond loopt niet zomaar bij zijn baas weg.’"],"Denkt dat iemand Mos bij de vijver heeft weggejaagd."]]},
 board:"Ruud was niet thuis: hij stortte hier snoeiafval en maakte Mos los.",notes:[["R","Loog over thuis zijn. Stortte snoeiafval bij het plantsoen. Maakte Mos los."]]},

{name:"Het pleintje",log:["23:00",2,170],
 scene:["Twee minuten voor de deur van Marleen. Onder aan de deur zitten krassen, op de hoogte van een hondenpoot."],
 clue:{k:"getuige",t:"Marleen vertelt het alsnog",p:["Deze keer doet ze de deur helemaal open. Ze heeft gehuild."]},
 wit:{who:"M",say:["‘Ik hoorde hem krabben. Ik dacht dat Hanneke terugkwam om verder te praten over het geld. Ik heb niet opengedaan.’","‘We zaten dinsdag op het bankje. Koffie van de snackbar. Ze zei: het geld komt later wel, Marleen, ik heb iets anders aan mijn hoofd.’","‘Ze zei: ik ga vanavond aanbellen bij Brands. Als ik gelijk heb, woont daar al maanden niemand meer.’"],
  q:[["Waarom dacht ze dat?",["‘Door die handtekening op de lijst. Ze zei: ik heb die man in 2011 zijn testament zien tekenen. Zo schrijft hij niet.’","‘En de vuilnis. Eén zak in de twee weken, zei ze. Voor een man met een verzorgster.’"],"Hanneke was in 2011 getuige bij het testament van Brands. Ze herkende zijn handtekening op de lijst niet."],
     ["Waarom zei u dat niet meteen?",["‘Omdat ik de laatste ben die haar gezien heeft. Met een schuld van achtduizend euro.’","‘Ik dacht: als ik zeg dat we ruzie hadden op dat bankje, sta ik bovenaan.’"],"Zweeg uit angst: laatste die Hanneke sprak, met een schuld."]]},
 board:"Hanneke tegen Marleen: ‘Als ik gelijk heb, woont daar al maanden niemand meer.’",notes:[["M","Loog over dinsdag. Zat met Hanneke op het bankje."],["H","Ging aanbellen bij nr. 17 omdat ze dacht dat er niemand meer woonde."]]},

{name:"Het bushokje",log:["23:04",3,160],
 scene:["Het begon dinsdag om elf uur weer te regenen. Mos schuilde hier drie minuten.","Je telefoon gaat. Een nummer van een kantoor."],
 clue:{k:"beeld",t:"Twee handtekeningen",art:"sig",p:["‘Met Akkermans, notaris. De brief van mevrouw Vos lag woensdagochtend op mijn bureau. Ik hoorde het pas daarna.’","‘Ze vroeg om de handtekening van de heer J. Brands onder zijn testament uit 2011. Zij was daar zelf getuige bij. Ik stuur u de foto.’","‘En nog iets. Vorige week is bij een collega een volmacht aangeboden om het huis op nummer 17 te verkopen. Op naam van mevrouw P. Koster.’"]},
 think:{q:"Kijk naar de twee handtekeningen. Wat zie je?",o:["Dezelfde hand, alleen ouder en beveriger","Twee verschillende handen","Niet te zeggen"],a:1,
  why:"In 2011 schreef Brands zijn naam in één haal, met een lus terug onder de naam. Op de lijst staan losse letters, rechtop, zonder lus. Iemand anders heeft voor hem getekend.",hint:"Let op de lus onder de naam, en op hoe de letters aan elkaar zitten.",note:["P","Bood een volmacht aan om het huis van Brands te verkopen. De handtekening van Brands op de lijst is niet van hem."]},
 board:"De handtekening op de lijst is niet van Brands. Petra heeft een volmacht om zijn huis te verkopen.",notes:[["B","Tekende in 2011 zijn testament. Hanneke was getuige."]]},

{name:"Thuis",log:["23:10",0,240,"thuis"],
 scene:["Tien over elf. Hier stond Mos dinsdag voor een dichte deur.","Sanne zit op de stoep met de halsband in haar handen. ‘Dat kokertje,’ zegt ze. ‘Ik krijg het niet open.’","Jij wel."],
 clue:{k:"spoor",t:"Uit het adreskokertje",art:"note",p:["Er zit geen adres in. Er zit een blaadje in, uit een opschrijfboekje gescheurd en klein opgerold.","Ze stopte het erin toen ze hem vastbond aan het hek.","Hij had het de hele tijd bij zich."]},
 board:"In Mos’ adreskokertje: de laatste bladzijde uit Hannekes boekje.",notes:[["H","Stopte haar aantekeningen in Mos’ halsband voordat ze aanbelde."]]}
],

/* Hannekes blaadje (stop 14) */
NOTE:["nr. 17","lamp 19.00 aan, 23.00 uit. Elke dag.","post: P. haalt hem, elke ochtend","vuilnis: 1 zak per 2 weken","handtek. lijst ≠ testament 2011","B. sinds maart door niemand gezien","Dinsdag aanbellen.","Als ik niet terugkom: de hond weet de weg."],
/* namen op de handtekeningenlijst (stop 5) */
LIJST:[["14","A. Yilmaz","nr. 16"],["15","M. de Wit","Pleintje 3"],["16","T. van Dam","nr. 21"],["17","J. Brands","nr. 17"],["18","S. Vos","Dorpsstraat"],["19","K. Bouzid","nr. 9"]],

/* ---------- de aanklacht ---------- */
V:[
 {q:"Waar stierf Hanneke?",o:["Bij de vijver","In het huis op nr. 17","Op het bankje","In de struiken"],a:1},
 {q:"Wie deed het?",o:["Ruud Hendriks","Marleen de Wit","Petra Koster","Daan"],a:2},
 {q:"Waarom?",o:["De ruzie om de linde","De schuld van achtduizend euro","Hanneke ontdekte dat meneer Brands er niet meer is","Ze zag iemand afval storten"],a:2},
 {q:"Bonus: hoe kwam Mos bij de vijver?",o:["Hij liep er zelf heen","In de stationwagen","Daan bracht hem","Het ligt op zijn vaste rondje"],a:1}],
END:{
 said:["Onder het nieuwe terras achter nr. 17 vindt de recherche meneer Brands. Hij stierf in maart, in zijn slaap. Petra Koster heeft het niemand verteld. Negen maanden lang kwam zijn pensioen gewoon binnen.","Hannekes bril ligt onder de kapstok in de gang.","Petra: ‘Ze stond in de gang en vroeg: waar is hij, Petra? Ze wilde naar boven. Ik heb haar alleen tegengehouden.’ Hanneke viel tegen de trap.","Daarna de deken, de stationwagen, de vijver. Alleen de hond liet zich niet meer vangen."],
 will:["Petra Koster is aangehouden voor doodslag, het wegmaken van een lichaam en fraude. Ze heeft sindsdien niets meer gezegd.","Ruud heeft zijn aanvraag ingetrokken. Hij zegt er niet bij waarom.","Marleen heeft Sanne een envelop gebracht. Er zat geen briefje bij.","Mos woont nu bij Sanne. Om half tien staat hij bij de deur. Bij nummer 17 blijft hij staan, elke avond, tot ze aan de riem trekt."]}
};
