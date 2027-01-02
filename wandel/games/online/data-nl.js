/* Still Online – alle tekst (NL). Zie games/online/README.md voor de opbouw.
   ST = de tien momenten uit Miraes logbestand, in vaste volgorde. Per moment:
     name   naam van de plek in het spel            log    [tijd, korte regel]
     voice  van welke lantaarn deze plek is (wie voorleest als je samen loopt)
     panels de strip: [[beeld, tekst], …]            clue   {k:soort (chat|sys|item|data), t:titel, chat:[[wie,tijd,tekst]], p:[alinea's], art}
     wit    bericht aan een oud-gildelid, nu: {who, say:[…], q:[[vraag,[antwoord],notitie],[…]]} – je mag één van de twee vragen stellen
     think  denkvraag: {q, o:[opties], a:goede optie, why, hint, note:[wie, notitie]}
     board  regel voor het logboek                  notes  [[wie, notitie]] */
window.SO_DATA={
lang:"nl",
ALT:{lang:"en",url:"still-online.html"},
ART:{home:"waar je begon",offerH:"GEZOCHT",offerP:"€ 1.900",pingH:"VERBINDING · 02:15",ms:"ms",sys:"SYSTEEM",card:"De Zes Lantaarns · Lanternfall",date:"14 maart · 03:00"},
T:{title:"Still Online",stop:"Moment",corner:"Hoek",back:"Terug",cancel:"Annuleren",close:"Sluiten",next:"Verder",toMap:"Naar de kaart",
  start:"Start de wandeling",lockTag:"🔒 ",edit:"Aanpassen",editX:"Klaar",
  sumOut:"Buiten, in je eigen buurt",sumIn:"Binnen, op stappen",sumSofa:"Op de bank, zonder lopen",sumNear:"compact, ± 1,5 km",sumFar:"ruim, ± 2,5 km",
  testNote:"Testversie: alles staat open.",
  newH:"Opnieuw beginnen?",newT:"Je hebt nog een wandeling openstaan. Als je opnieuw begint, is die weg.",newY:"Opnieuw beginnen",
  wipeH:"Voortgang wissen?",wipeT:"Je lopende wandeling wordt gewist.",wipeY:"Wissen",wiped:"Gewist.",
  fail:"Dat lukt niet",loc:"Je locatie zoeken…",pois:"Je buurt in kaart brengen…",nomap:"De kaart laadt niet. Je loopt op de plattegrond.",
  noGps:"Dit toestel geeft geen locatie door. Kies Binnen of Op de bank.",denied:"Je locatie is niet beschikbaar. Zet locatie aan, of kies Binnen of Op de bank.",
  inH:"Binnen lopen",inT:"Je loopt de laatste nacht na op stappen: in huis, op de loopband of op de plaats. Bij elk moment sta je even stil. Hoe wil je lopen?",
  inSensor:"Tel mijn stappen",inSensorS:"Houd de telefoon in je hand of zak",inTempo:"Vast tempo",inTempoS:"De telefoon ligt stil; de stappen lopen vanzelf",
  inNoSensor:"Dit toestel geeft geen beweging door. Je loopt op een vast tempo.",inNoLoc:"Je buurt is niet bekend, dus je loopt op een getekende kaart.",
  inSteps:"stappen",inPaused:"Pauze. De server wacht.",inGoing:"Blijf lopen. De klok loopt naar drie uur.",inPause:"Pauze",inResume:"Loop verder",
  hud:["Tijd","Moment","Level","Afstand"],hudIn:"Stappen",
  barBoard:"Logboek",barPeople:"Het gilde",barLog:"Tijdlijn",
  radar:"Moment {n} · nog {d} m",radarWarm:"Moment {n} · dichtbij, {d} m",radarHot:"Moment {n} · bijna, {d} m",radarIn:"Moment {n} · nog {d} stappen",radarHere:"Je staat op moment {n}",radarCont:"Moment {n} · je was hier bezig",radarAll:"Alle momenten gelopen",
  at:"Opslagpunt bij {p}",open:"Open dit moment",cont:"Ga verder bij moment {n}",walk:"Loop erheen",force:"Ik kan hier niet komen: open het moment",
  demoTip:"Tik op de kaart of op ‘Loop erheen’ om te lopen.",
  logH:"Logbestand Mirae · 14 maart",toClue:"Open het logbestand",toWit:"Stuur {n} een bericht",toThink:"Even denken",toBoard:"Naar het logboek",
  kinds:{chat:"Gildechat",sys:"Systeemlog",item:"Voorwerp",data:"Schermafbeelding"},
  reader:"Plek van {c} · speler {n} leest voor",turn:"Nu tikt: speler {n}",now:"drie jaar later",online:"Mirae is online",lvUp:"LEVEL UP · LV {n}",
  mission:"Opdracht",clear:"Gehaald",poseBtn:"Maak de foto",poseNo:"Sla over",poseNote:"De foto blijft op je telefoon. Aan het eind kun je hem op je personagekaart zetten.",poseDone:"Die staat erop. Bewaard voor je personagekaart.",poseSkip:"Geen foto. Het verhaal gaat gewoon door.",
  askH:"Je mag één vraag stellen",askNote:"De andere vraag blijft liggen. Soms vind je het antwoord verderop.",
  thinkH:"Even denken",thinkWrong:"Dat klopt niet met het logbestand.",
  boardNew:"Nieuw in het logboek",
  dosH:"Het logboek",tabEv:"Regels",tabSus:"Het gilde",tabLog:"Tijdlijn",dosEmpty:"Nog niets. Loop naar het eerste moment.",susNone:"Nog niets bekend.",reread:"Lees opnieuw",
  logT:"De laatste nacht van Lanternfall. Om 03:00 ging de server uit.",logQ:"?",
  partyH:"Met hoeveel lopen jullie?",partyT:"Loop je samen, dan krijgt ieder een lantaarn uit het gilde. Op de plek van jouw lantaarn lees jij voor. Eén telefoon is genoeg.",partyOne:"Alleen",partyN:"Met {n}",partyYou:"Speler {n}",
  vH:"Wat jij zag",vT:"Mirae vraagt: ‘Wat heb je gevonden?’",vGo:"Dit is wat er gebeurd is",vPick:"Kies bij elke vraag een antwoord.",vWrong:"Dat klopt niet met het logbestand. {n} van de 3 goed. Kijk nog eens.",vRight:"Mirae: ‘Ja. Dat is wat ik drie jaar alleen heb geweten.’",
  endH:"Uitgelogd",endRank:["Toeschouwer","Nieuwkomer","Gildelid","Zevende lantaarn"],endMin1:"1 minuut",endTime:"{m} minuten",endHour:"{h} uur {m} min",endHour0:"{h} uur",endKm:"{k} km",endSteps:"{k} stappen",
  endScore:"{n} van de {m} denkvragen in één keer goed",endQ4ok:"En je wist waarom Mirae zich nu meldt.",endQ4no:"Alleen waarom Mirae zich nu meldt, had je mis: de nieuwe server zet de kluis terug van vóór de diefstal.",endHome:"Terug naar het begin",
  signH:"Jullie lantaarn",signT:"Elke groep vindt één van de twaalf lantaarns. Met alle twaalf woorden opent het laatste hoofdstuk. Ruil jullie woord met andere groepen.",signNo:"Lantaarn {n} van 12",
  signsBtn:"Lantaarns ({n}/12)",signsH:"De twaalf lantaarns",signsT:"Je krijgt een lantaarn als je de wandeling uitloopt. De andere woorden krijg je van groepen die een andere lantaarn vonden.",signsIn:"Woord van een andere groep",signsAdd:"Voeg toe",signsBad:"Dat woord hoort bij geen lantaarn.",signsHave:"Die lantaarn heb je al.",signsNew:"Lantaarn {n} brandt.",signsOpen:"Open het laatste hoofdstuk",
  cardBtn:"Maak je personagekaart",cardH:"Personagekaart",cardT:"Kies je lantaarn. Ben je verkleed, zet er dan een foto bij. De foto blijft op je telefoon.",cardPhoto:"Kies een foto",cardSave:"Bewaar de kaart",cardWear:"Draag {c}. Neem mee: {a}.",cardSaved:"De kaart staat bij je downloads.",
  trialEndH:"Einde van de proefronde",trialEndT:"Je hebt de eerste twee momenten gelopen. De andere acht, met de kluis, het wachtvuur en de laatste kamer, lopen in de hele wandeling.",
  menu:"Menu",mMap:"Terug naar de kaart",mSnd:"Geluid: {v}",on:"aan",off:"uit",mSkip:"Test: spring naar het moment",mStop:"Stoppen en bewaren",mWipe:"Wandeling wissen",
  howH:"Hoe werkt het?",skip:"Test ⏭"},
WN:{out:"Je loopt langs tien echte plekken in je eigen buurt, dicht bij elkaar.",in:"Je loopt de nacht na op stappen, in huis, op de plaats of op de loopband.",sofa:"Zonder lopen: je tikt op een getekende kaart om van moment naar moment te gaan."},
HOW:["Mirae bewaarde het logbestand van de laatste nacht van Lanternfall. De kaart legt de tien momenten op echte plekken om je heen.","Op elke plek lees je een stukje strip en een stuk uit het logbestand: de gildechat, een fluistering of wat het spel zelf opschreef.","Onderweg krijg je opdrachten: de kluis openen, raden wie wat typte, een gevecht in de toren, de nacht op volgorde zetten en drie foto’s in de houding van een lantaarn.","Soms kun je een oud-gildelid een bericht sturen. Je mag dan één vraag stellen.","Loop je samen? Dan krijgt ieder een lantaarn en lees je om de beurt voor. Verkleden mag: elke lantaarn heeft een kleur en één attribuut.","Na het laatste moment zeg je tegen Mirae wat er die nacht is gebeurd."],
SAFE:"Blijf op de openbare weg en let op het verkeer. Je hoeft nergens naar binnen. Alle mensen, namen en het spel Lanternfall zijn verzonnen.",
TYPES:{kerk:"de kerk",hotel:"het hotel",bank:"de bank",apotheek:"de apotheek",cafe:"het café",bieb:"de bibliotheek",park:"het park",school:"de school",kunst:"het kunstwerk",tank:"het tankstation",winkel:"de winkel",halte:"de bushalte",post:"de brievenbus",bankje:"het bankje",hoek:"de straathoek"},
STREETS:{"Thames":"De Vaart","Strand Lane":"Lindelaan","Oxbridge Street":"Brugstraat","Shaftesbury Row":"Schuine Steeg","Nightingale Road":"Nachtegaallaan","Lantern Mews":"Lantaarnsteeg","Embankment":"Kade","Southbank Walk":"Zuiderkade"},
DEMO:[["bankje","Het bankje"],["post","De brievenbus"],["park","Het plantsoen"],["cafe","Het café"],["kerk","De kerk"],["winkel","De buurtsuper"],["halte","De bushalte"],["school","De school"],["bieb","De bibliotheek"],["kunst","Het beeld"],["bank","De bank"],["apotheek","De apotheek"],["hotel","Het hotel"]],

/* ---------- het gilde: k = sleutel, r = klasse, c = kleur, cn = naam van de kleur, at = attribuut (voor wie zich verkleedt) ---------- */
SUS:[
  {k:"M",st:[82,90],n:"Mirae",r:"Kaartmaker · gildeleider",l:"Leidde de Zes Lantaarns. Logde uit om 02:58 en kwam nooit terug.",c:"#f2c14e",cn:"goud",at:"een opgerolde kaart"},
  {k:"K",st:[74,48],n:"Kestrel",r:"Jager",l:"Altijd als eerste online. Groet met o7.",c:"#6fd08c",cn:"groen",at:"een veer"},
  {k:"S",st:[58,100],n:"Sol",r:"Genezer",l:"Miste nooit een genezing. De enige aan wie Mirae alles vertelde.",c:"#ff8fb1",cn:"roze",at:"een belletje of een lint"},
  {k:"D",st:[100,22],n:"Doru",r:"Schild",l:"Staat voorop. De enige die hoofdletters en punten gebruikt.",c:"#6aa8ff",cn:"blauw",at:"een lange sjaal"},
  {k:"V",st:[46,96],n:"Vesper",r:"Magiër",l:"Maakt de grap die niemand durft.",c:"#b48cff",cn:"paars",at:"een boek"},
  {k:"N",st:[62,70],n:"Nix",r:"Schaduw",l:"Zegt weinig. Is er altijd.",c:"#7fe3e0",cn:"zeegroen",at:"een capuchon"}],
ROLES:["K","S","D","V","N"],

/* ---------- proloog ---------- */
PRO:{from:"Mirae",
  msg:["Je kent mij niet. Dat is precies waarom ik jou schrijf.","Drie jaar geleden ging Lanternfall uit. Ik leidde er een gilde van zes. We speelden elke avond samen en wisten niet eens hoe de anderen echt heetten.","In de laatste nacht is er iets uit onze kluis verdwenen. Ik weet wie het deed. Ik heb het nooit gezegd.","Ik heb mijn logbestand van die nacht bewaard. Tien momenten, van 01:30 tot 03:00."],
  logT:"Tien momenten. Om 03:00 ging de server uit.",
  ask:"Loop ze na en zeg me wat jij ziet. Ik wil weten of ik het goed heb gezien.",go:"Ik log in"},

/* ---------- de tien momenten ---------- */
ST:[
{name:"Het Startdorp",game:"pose",pose:{t:"De kring op het plein",p:"Zo stond het gilde elke avond: in een kring, ieder met een hand in het midden. Maak die foto. Alleen? Steek je eigen hand uit naar de camera."},log:["01:30","vijf van de zes online"],voice:"K",
 panels:[["01a","Lanternfall. Veertien maart, half twee ’s nachts. Over anderhalf uur gaat de server voorgoed uit.","ゴーン"],["01b","De Zes Lantaarns staan voor het laatst op het plein waar ze ooit begonnen."]],
 clue:{k:"chat",t:"Gildechat · 01:30",chat:[["M","01:30","laatste avond. iedereen er?"],["K","01:30","o7 aanwezig"],["D","01:31","Ja. Schild staat."],["V","01:31","ik ben er, met thee en een heel slecht gevoel over afscheid nemen"],["N","01:32","hier.., zoals altijd"],["M","01:32","sol?"],["N","01:33","sol komt later.., werk"],["K","01:33","hoe weet jij dat nou weer"],["N","01:33","las ik ergens"]],p:["Vijf namen in het wit. Eén naam grijs: Sol."]},
 board:"01:30: vijf online. Sol is er niet. Nix weet waarom.",notes:[["N","Weet dat Sol later komt, ‘door werk’."],["S","Niet online om 01:30."]]},

{name:"De Markt",log:["01:41","een briefje op het marktbord"],voice:"V",
 panels:[["02a","Op het marktbord hangt al weken hetzelfde briefje. Vanavond heeft iemand het bedrag verhoogd."],["02b","De Eerste Lantaarn: het enige voorwerp in het spel waar er maar één van bestaat. Hij ligt in de kluis van het gilde."]],
 clue:{k:"item",t:"Het briefje",art:"offer",p:["‘Gezocht: de Eerste Lantaarn. Ik betaal € 1.900. Echt geld, vandaag nog. Fluister naar bazaar_77.’","Vesper, in de gildechat: ‘negentienhonderd euro voor een plaatje dat over een uur niet meer bestaat. iemand moet die man tegen zichzelf beschermen’","Mirae: ‘de lantaarn gaat uit met de server. dat hebben we beloofd.’"]},
 wit:{who:"V",say:["Vesper antwoordt binnen een minuut. Drie jaar later, zelfde naam, andere profielfoto.","‘Ja, dat was mijn grap. Ik maakte altijd de grap die niemand durfde.’"],
  q:[["Wilde jij de Lantaarn verkopen?",["‘Nee. Ik wilde mijn account verkopen. Daar had ik al een koper voor, honderdtwintig euro.’","‘De Lantaarn was van ons zessen. Ik kon er niet eens bij. Niemand kon erbij zonder het woord.’"],"Wilde haar eigen account verkopen, niet de Lantaarn. Kon niet bij de kluis."],
     ["Wie kon het geld gebruiken?",["‘Kestrel klaagde altijd over geld. Maar Kestrel klaagde over alles.’","‘Sol zei nooit iets over geld. Nix zei nooit iets over wat dan ook. Dat vond ik toen rustig.’"],"Zegt: Kestrel klaagde over geld. Sol en Nix zeiden nooit iets over zichzelf."]]},
 board:"Een handelaar, bazaar_77, biedt € 1.900 echt geld voor de Eerste Lantaarn.",notes:[["V","Maakte een grap over verkopen."]]},

{name:"De Gildehal",log:["01:50","één fluistering"],voice:"N",
 panels:[["03a","In de hal wijst Mirae elke avond iemand aan die de kluis bewaakt. Vanavond voor het laatst."],["03b","Het kluiswoord typ je nooit in de gildechat. Dat is regel één.","ヒソ…"]],
 clue:{k:"chat",t:"Gildechat en één fluistering · 01:50",chat:[["M","01:49","kluiswacht vannacht: nix"],["N","01:49","oke..,"],["D","01:49","Waarom niet ik? Ik sta er letterlijk voor."],["M","01:50","omdat jij slaapt om drie uur, doru"],["SYS","01:50","Mirae fluistert naar Nix"],["M","01:50","het woord is zeven-uil. alleen jij."],["N","01:50","alleen ik..,"]],p:["De fluistering staat in Miraes eigen logbestand. Niemand anders kon haar lezen."]},
 think:{q:"Wie kent om 01:50 het kluiswoord?",o:["Het hele gilde","Alleen Mirae en Nix","Alleen Mirae"],a:1,why:"Mirae fluisterde het alleen aan Nix. Een fluistering ziet verder niemand.",hint:"Kijk naar wie de regel van 01:50 werd gestuurd.",note:["N","Kreeg als enige het kluiswoord: zeven-uil."]},
 board:"01:50: Nix is kluiswacht en krijgt als enige het woord.",notes:[["D","Wilde zelf kluiswacht zijn."]]},

{name:"De Brug",game:"pose",pose:{t:"Het trouwe standbeeld",p:"Kestrel stond twaalf minuten roerloos op de brug. Sta zo stil als een personage waarvan de speler even weg is, en laat iemand de foto maken. Of maak hem zelf."},log:["02:02","de Jager valt stil"],voice:"K",
 panels:[["04a","Op de brug naar de laatste kerker valt één van de zes stil."],["04b","Twaalf minuten lang staat de Jager midden op de brug en doet niets.","シーン"]],
 clue:{k:"chat",t:"Gildechat · 02:02",chat:[["K","02:02","brb verbinding doet raar"],["SYS","02:02","Kestrel is inactief"],["V","02:09","kestrel staat nog steeds op die brug als een heel trouw standbeeld"],["SYS","02:14","Kestrel is weer actief"],["K","02:14","terug o7"]],p:["Twaalf minuten is lang, in een nacht van anderhalf uur."]},
 wit:{who:"K",say:["Kestrel stuurt eerst een duimpje. Dan een hele tijd niets. Dan toch.","‘Oké. Dat van die verbinding was niet waar.’"],
  q:[["Waar was je die twaalf minuten?",["‘Pizza. Aan de deur. Ik had op de laatste avond een bezorger laten komen en durfde dat niet te zeggen.’","‘Ik heb drie jaar gedacht dat jullie dachten dat ik het was.’"],"Loog over de verbinding: hij stond aan de deur voor een pizza."],
     ["Wat zag je toen je terugkwam?",["‘Nix stond bij de kluis. Naam grijs, bewoog niet.’","‘En Sol kwam net binnen. Precies toen. Ik dacht nog: nu zijn we compleet.’"],"Zag om 02:14 Nix stilstaan bij de kluis, en Sol net binnenkomen."]]},
 board:"Kestrel was van 02:02 tot 02:14 weg. Hij zei: de verbinding.",notes:[["K","Twaalf minuten inactief, van 02:02 tot 02:14."]]},

{name:"De Kluis",game:"kluis",log:["02:13","de plank raakt leeg"],voice:"N",
 panels:[["05a","De kluis van de Zes Lantaarns. Eén plank, één voorwerp.","ガチャ"],["05b","Het spel schrijft alles op. Ook wat niemand zag."]],
 clue:{k:"sys",t:"Kluislog · 02:13",chat:[["SYS","02:13:07","Kluis geopend door Nix · woord juist"],["SYS","02:13:31","Eerste Lantaarn uitgenomen door Nix"],["SYS","02:13:40","Kluis gesloten"],["N","02:14","momentje.., kat"],["SYS","02:14","Nix is inactief"]],p:["Het kluislog kon alleen de gildeleider inzien. Mirae keek er pas om half drie in."]},
 board:"02:13: Nix haalt de Eerste Lantaarn uit de kluis en is daarna ‘even weg’.",notes:[["N","Nam om 02:13 de Lantaarn uit de kluis. Daarna inactief."]]},

{name:"Het Wachtvuur",game:"typt",log:["02:15","de zesde lantaarn"],voice:"S",
 panels:[["06a","Bij het laatste wachtvuur logt de zesde lantaarn eindelijk in.","キラッ"],["06b","Sol, de Genezer. De enige aan wie Mirae alles vertelde."]],
 clue:{k:"data",t:"Gildechat en de verbindingslijst · 02:15",chat:[["SYS","02:15","Sol is online"],["S","02:15","sorry laat.., werk"],["M","02:15","daar ben je. nu klopt het."],["S","02:16","waar is nix?"],["D","02:16","Kat."]],art:"ping",p:["Wie de tabtoets indrukte, zag van iedereen de vertraging naar de server. Mirae maakte er die nacht een schermafbeelding van."]},
 think:{q:"Wat valt op aan de lijst en aan de chat?",o:["Sol en Nix hebben dezelfde vertraging, en typen allebei ‘..,’","Mirae heeft de traagste verbinding","Doru en Vesper zitten op dezelfde plek"],a:0,why:"212 en 212. En dat rare ‘..,’ gebruikt verder niemand.",hint:"Vergelijk de laatste twee regels van de lijst. En lees nog eens hoe Nix typt.",note:["S","Zelfde vertraging als Nix (212 ms) en hetzelfde ‘..,’."]},
 board:"02:15: Sol komt online, één minuut nadat Nix stilviel.",notes:[["S","Online om 02:15."]]},

{name:"De Toren",game:"baas",log:["02:20","twee minuten zonder genezing"],voice:"D",
 panels:[["07a","Boven in de toren vecht het gilde zich naar de laatste deur.","ガキン"],["07b","Twee minuten lang krijgt niemand een genezing."]],
 clue:{k:"sys",t:"Handelslog · 02:20",chat:[["SYS","02:20:12","Handel geopend: Nix ↔ bazaar_77"],["SYS","02:20:48","Eerste Lantaarn overgedragen aan bazaar_77"],["SYS","02:20:50","Handel gesloten"],["D","02:21","Sol? Heal?"],["S","02:22","sorry.., lag"]],p:["Een handel doe je niet in je slaap. Iemand zat achter de knoppen van Nix."]},
 wit:{who:"D",say:["Doru schrijft nog steeds met hoofdletters en punten.","‘Ik heb er vaak aan gedacht. Ik stond voorop. Dat deed ik altijd.’"],
  q:[["Had jij ruzie met Mirae?",["‘Ja. Over wie de leider werd in het volgende spel. Ik vond dat ik aan de beurt was.’","‘Ik was boos. Boos is iets anders dan oneerlijk.’"],"Had ruzie met Mirae over het leiderschap. Ontkent de diefstal."],
     ["Wat deed Sol rond 02:20?",["‘Niets. Twee minuten geen enkele genezing. Ik ging bijna neer.’","‘Sol miste nooit iets. Behalve toen.’"],"Kreeg van 02:20 tot 02:22 geen genezing van Sol."]]},
 think:{q:"Nix was ‘even weg’ sinds 02:14. Wie deed de handel van 02:20?",o:["De speler van Nix: die was helemaal niet weg","Kestrel, vanaf de brug","Het spel, automatisch"],a:0,why:"Een handel moet je zelf bevestigen. En precies in die twee minuten deed Sol niets.",hint:"Wie viel er stil toen Nix handelde?",note:["N","Was niet weg: deed om 02:20 zelf de handel met bazaar_77."]},
 board:"02:20: de Lantaarn gaat van Nix naar bazaar_77. Sol doet twee minuten niets.",notes:[["D","Stond voorop in de toren."]]},

{name:"De Poort",game:"tijdlijn",log:["02:31","de kluis is leeg"],voice:"V",
 panels:[["08a","Voor de laatste poort opent Mirae de kluis om de Lantaarn te halen. Voor het afscheid."],["08b","De plank is leeg.","シーン"]],
 clue:{k:"chat",t:"Gildechat · 02:31",chat:[["M","02:31","de lantaarn ligt niet in de kluis."],["V","02:31","wat"],["D","02:31","NIX."],["K","02:32","nix is al een kwartier afk"],["S","02:32","kan niet.., zonder zeven-uil komt er niemand in"],["V","02:32","zonder wat?"],["M","02:33","laat maar. we lopen door. het is onze laatste avond."]],p:["Mirae leest die ene regel drie keer."]},
 think:{q:"Sol noemt het kluiswoord. Wie had dat woord gekregen?",o:["Iedereen in het gilde","Alleen Nix","Sol, van Mirae"],a:1,why:"Mirae fluisterde het om 01:50 alleen aan Nix. Sol was toen nog niet eens online.",hint:"Denk terug aan de Gildehal.",note:["S","Kent het kluiswoord dat alleen Nix kreeg."]},
 board:"02:32: Sol noemt in de gildechat het kluiswoord.",notes:[["M","Ziet om 02:31 dat de kluis leeg is. Loopt door."]]},

{name:"De Laatste Kamer",log:["02:44","Mirae vecht niet mee"],voice:"S",
 panels:[["09a","In de laatste kamer staat het gilde voor de eindbaas. Mirae vecht niet mee."],["09b","Ze typt. Naar één iemand.","…"]],
 clue:{k:"chat",t:"Fluistering Mirae en Sol · 02:44",chat:[["M","02:44","sol. hoe ken jij het woord?"],["S","02:45","van nix gehoord.., net"],["M","02:45","nix zegt al een halfuur niets."],["S","02:46","…"],["M","02:47","ik heb jou drie jaar alles verteld. aan wie vertelde ik het?"],["SYS","02:51","Sol is offline"],["SYS","02:51","Nix is offline"]],p:["Twee namen worden in dezelfde seconde grijs."]},
 wit:{who:"S",say:["Sol is de enige die niet meteen antwoordt. Het duurt een dag.","‘Ik wist dat deze vraag ooit zou komen. Ik had alleen gehoopt dat zij hem zou stellen.’"],
  q:[["Ben jij Nix?",["‘Nix was mijn eerste personage. Niemand mocht Nix. Te stil, te raar.’","‘Toen maakte ik Sol. Iedereen mocht Sol. Dus bleef ik Sol, en liet ik Nix ernaast meelopen op mijn oude laptop.’"],"Geeft toe: Nix en Sol waren dezelfde speler, op twee computers."],
     ["Waarom de Lantaarn?",["‘De server ging uit. Over een uur was hij niets meer waard. Ik dacht dat het dan niet telde.’","‘Het telde wel. Dat wist ik om 02:47.’"],"Verkocht de Lantaarn omdat die ‘toch zou verdwijnen’."]]},
 board:"02:51: Sol en Nix gaan in dezelfde seconde offline.",notes:[["S","Ging om 02:51 offline, tegelijk met Nix."]]},

{name:"Uitloggen",game:"pose",pose:{t:"o7",p:"Zo nam het gilde afscheid: hand aan het hoofd, de groet van Kestrel. Maak de laatste foto van de nacht."},log:["02:58","Mirae is offline"],voice:"D",
 panels:[["10a","Vier lantaarns staan nog in de laatste kamer. De baas is verslagen. Niemand juicht."],["10b","Mirae kijkt naar de klok van de server.","フッ"]],
 clue:{k:"chat",t:"Gildechat · 02:58",chat:[["D","02:56","Waar zijn Sol en Nix?"],["M","02:57","weg. het geeft niet."],["K","02:57","mirae wie had de lantaarn"],["M","02:58","ik weet het. ik zeg het niet. jullie laatste avond blijft heel."],["M","02:58","dank voor drie jaar. o7"],["SYS","02:58","Mirae is offline"],["SYS","03:00","Verbinding met Lanternfall verbroken"]],p:["Daarna hoorde niemand ooit nog iets van Mirae. Tot vanavond.","Haar laatste bericht aan jou: ‘Op 14 maart opent een groep fans Lanternfall opnieuw, vanaf de laatste reservekopie. Die is van 02:00 die nacht. De Lantaarn ligt dan weer in de kluis. En het woord is nog steeds hetzelfde.’"]},
 board:"02:58: Mirae weet wie het was, zegt het niet en verdwijnt. De nieuwe server start vanaf de kopie van 02:00.",notes:[["M","Logde uit om 02:58 zonder een naam te noemen."]]}
],
/* ---------- opdrachten ---------- */
GAMES:{
 pose:{go:"Naar de opdracht"},
 kluis:{go:"Open de kluis",t:"Open de kluis",p:"Doe wat Nix om 02:13 deed. De kluis vraagt om het woord dat Mirae in de Gildehal fluisterde. Tik de stukken in de goede volgorde.",tiles:["ACHT","ZE","MUIS","VEN","NE","UIL","GEN","VOS"],a:[1,3,5],wrong:"De kluis blijft dicht.",hint:"Het woord was een getal en een vogel.",done:"De deur zwaait open. De plank is leeg: je bent ruim drie jaar te laat."},
 typt:{go:"Wie typt zo?",t:"Wie typt zo?",p:"Uit een ouder logbestand zijn de namen weggevallen. Zes regels, zes lantaarns. Tik bij elke regel wie hem schreef.",
  lines:[["23:02","iedereen klaar? dan gaan we.",["M"]],["23:02","o7 klaar",["K"]],["23:03","Klaar. Schild omhoog.",["D"]],["23:03","ik heb thee gezet en ben nu emotioneel onbereikbaar, maar ja, klaar",["V"]],["23:04","wacht.., bijna",["N","S"]],["23:04","kom eraan.., even",["N","S"]]],
  wrong:"Zo typt die niet. Kijk naar hoofdletters, punten en vaste woorden.",done:"De laatste twee regels kun je niet uit elkaar houden. Zelfde tempo, zelfde ‘..,’. Dat kon Mirae ook niet."},
 baas:{go:"Vecht mee in de toren",t:"De torenwachter",p:"Tik op AANVAL als de ring precies in het doel valt. Na elke beurt slaat de wachter terug, en geneest Sol het gilde. Meestal.",boss:"Torenwachter",btn:"Aanval",hits:6,heal:"heal.., komt eraan",dry:["Sol? Heal?","sorry.., lag"],save:"Ik vang hem op. Sta op.",done:"De wachter valt. Maar twee beurten lang kwam er geen genezing. Precies toen Nix iets anders te doen had."},
 tijdlijn:{go:"Zet de nacht op volgorde",t:"De nacht op volgorde",p:"Mirae legt alles naast elkaar. Tik de vijf gebeurtenissen aan in de volgorde waarin ze gebeurden.",
  ev:[["01:50","Mirae fluistert het kluiswoord naar Nix"],["02:02","Kestrel valt stil op de brug"],["02:13","De Lantaarn gaat uit de kluis"],["02:15","Sol komt online"],["02:20","De Lantaarn gaat naar bazaar_77"]],show:[3,0,4,2,1],
  wrong:"Dat gebeurde later.",done:"Zo achter elkaar gezet is er maar één minuut waarin Nix en Sol elkaar afwisselen."}},
PING:[["M",19],["K",24],["D",31],["V",58],["N",212],["S",212]],

/* ---------- wat jij zag ---------- */
V:[
 {q:"Welke twee van de zes waren één speler?",o:["Kestrel en Doru","Sol en Nix","Vesper en Nix","Mirae en Sol"],a:1},
 {q:"Wat gebeurde er met de Eerste Lantaarn?",o:["Hij verdween toen de server uitging","Mirae nam hem zelf mee","Hij werd voor echt geld verkocht aan bazaar_77","Kestrel pakte hem tijdens zijn pauze"],a:2},
 {q:"Waarom zei Mirae die nacht niets?",o:["Ze had geen bewijs","Ze wilde de laatste avond van de anderen heel laten","Ze deed zelf mee","Doru verbood het haar"],a:1},
 {q:"Bonus: waarom meldt Mirae zich juist nu?",o:["Ze wil het gilde opheffen","De nieuwe server zet de kluis terug van vóór de diefstal","Ze heeft de Lantaarn teruggekocht","Sol heeft haar gevonden"],a:1}],
END:{said:["Mirae stuurt het hele logbestand naar de vier anderen. En naar Sol.","Doru antwoordt als eerste: ‘Ik heb drie jaar gedacht dat het Kestrel was. Sorry, Kestrel.’ Kestrel stuurt een pizza terug.","Vesper: ‘dus we waren al die tijd met z’n vijven. ik wist dat er iets niet klopte aan onze groepsfoto’s’","Sol schrijft één regel: ‘Ik kan hem niet terugkopen. Ik heb het geprobeerd.’"],
 will:["Op 14 maart, om middernacht, gaat Lanternfall weer open. In het Startdorp staan vijf lantaarns.","Het account van Nix bestaat niet meer. Sol heeft het zelf gewist, een uur voor de opening.","Mirae opent de kluis. De Eerste Lantaarn ligt op de plank, alsof er nooit iets is gebeurd.","Ze typt het nieuwe kluiswoord in de gildechat. Waar iedereen het kan lezen.","Sol staat er nog. Mirae zegt niets tegen Sol. Ze loopt ook niet weg."]},

/* ---------- de twaalf lantaarns: elke groep vindt er één; met alle twaalf woorden opent EPI ---------- */
SIGNS:["vuurvlieg","nachtpauw","zoutwind","maanvis","ijsvaren","roetmus","glasaal","doornster","mistvos","koperslak","vlierhert","stormmot"],
SIGNS_ALT:["firefly","nightmoth","saltwind","moonfish","icefern","sootwren","glasseel","thornstar","mistfox","coppersnail","elderstag","stormmoth"],
EPI:{h:"De dertiende lantaarn",p:["Twaalf lantaarns, twaalf groepen. Zo veel mensen hebben Miraes logbestand nu gelezen.","Boven het Startdorp hangt sinds vannacht een dertiende lantaarn. Niemand weet wie hem heeft opgehangen.","Eronder staat één regel: ‘Voor wie terugkwam.’","Vesper zegt dat het Sol was. Sol zegt niets.., zoals altijd."]}
};
