// Verhaalboek per personage, stappenplannen en de interactieve kaart.
const CH = {
  lotte: { wapen:'Schemerzang (recurveboog)', naam:'Elowen Schemerblad', wie:'Lotte', acc:'#5b3a6e', img:'img/lotte.jpg',
    pages:[
      ['Het verzonken woud', 'Elowen groeide op in een woud dat zo oud was dat de bomen namen hadden. In één nacht steeg het zwarte water. Ze herinnert zich alleen de kou, en een hand die haar eruit trok.'],
      ['De vreemde mentor', 'De man in de grijze mantel, Oranthir, leerde haar kruiden mengen, drankjes brouwen en zo stil worden dat de schemering haar opslokte. Het kleine meisje van de kust dat hij ook had gered, werd haar zus: Liora. Hij is een oerling, verbonden met Eikenhart.'],
      ['De ring', 'Voor hij verdween, gaf hij haar een ring met een zaadje van haar verloren woud. "Bewaar het tot het moment dat het water moet wijken." Ze draagt hem elke dag. De ring draagt een tekening van een eik met een zon en een maan.'],
      ['De woudwachter', 'Aan de rand van Eikenhart zag een luide woudwachter haar elke avond verdwijnen. Hij bleef zoeken, tot zij zich liet vinden. Haar zwakte: ze vertrouwt mensen te snel. Dat kan haar nog duur komen te staan.'],
      ['Het zaadje is warm', 'Soms wordt de ring om haar vinger warm, vooral als Aeron naast haar loopt en doet alsof hij niets doorheeft. Ze zegt tegen zichzelf dat het van het vuur komt. Het zaadje lijkt het daar niet mee eens.'],
      ['Wat de Vloedheer fluistert', 'Hij wil het zaadje. Hij roept haar met de stem van haar oude woud: de bomen die haar naam kenden. "Geef het me, en alles wordt weer zoals het was." Ze weet dat het een leugen is. Toch luistert ze elke keer net iets te lang.'],
    ],
    steps:[
      ['Basis', 'Een lange fluwelen jurk in bosgroen met paarse panelen en paarse chiffon mouwen. Zoek tweedehands op Vinted op "fluwelen maxi jurk".'],
      ['Korset en riem', 'Koop een bruin leren onderborstkorset en een riem met kleine tasjes. Laat de jurk en het korset passend maken door iemand die kan naaien.'],
      ['Diadeem', 'Koop een eenvoudige diadeem met blaadjes. Verf hem met acrylverf antiek brons: eerst donkerbruin, dan met een droog kwastje goud erover.'],
      ['Boog', 'Schemerzang: een korte recurveboog, bijvoorbeeld de Discovery 100 van Decathlon. Licht schuren, paars verven, 6 foam bladeren op de uiteinden en het middenstuk, greep in bruin suèdekoord.'],
      ['Proefdag', 'Oefen een keer thuis met puntoren, huidlijm en make-up: gouden en bronzen runen bij de slapen. Eerst lenzen in, verf weg van de ogen.'],
      ['Op de dag', 'Volgorde: lenzen, make-up, oren, jurk, korset, riem, diadeem, boog en koker. Laarzen met bruine suède repen. Neem huidlijm mee in een tasje.'],
    ]},
  chrystel: { wapen:'Ochtendvonk (recurveboog)', naam:'Liora Dauwkust', wie:'Chrystel', acc:'#b8642a', img:'img/chrystel.jpg',
    pages:[
      ['De Dauwkust', 'Liora werd geboren waar het woud de zee raakt. Elke ochtend werd ze wakker voor de zonsopgang, en haar moeder leerde haar de sterren.'],
      ['De vloed', 'Het zwarte tij nam de kust. Haar moeder werd meegesleurd en is nooit gevonden. De mentor vond haar op een rots, met een scherf zeeglas in haar hand. Die scherf werd haar amulet.'],
      ['Schaduwen', 'Ze ontdekte dat ze de toekomst kon zien in schaduwen. Sindsdien is ze bang voor het donker, want wat ze daar ziet is niet altijd mooi. Elowen zet daarom elke avond een kaars op de rand van haar bed, net als vroeger in het huis van de mentor. Ze zegt er niets over, en Liora bedankt haar nooit hardop.'],
      ['De stem', 'In een visioen hoorde ze een luide stem lachen. In Eikenhart hoorde ze diezelfde stem: Aeron, haar broer. En in de schaduw stond nog een derde gezicht.'],
      ['Wat de Vloedheer fluistert', 'In de schaduwen hoort ze soms haar moeder roepen, vanuit het zwarte water. De Vloedheer weet dat ze haar nog altijd zoekt. Is het een leugen, of leeft haar moeder ergens in de diepte? Dat is de vraag die haar wakker houdt. Laatst riep de stem haar bij een naam die alleen haar moeder gebruikte, een koosnaam van vroeger. Aeron zat naast haar en vroeg niets. Hij legde alleen zijn hand even naast de hare op de steen, tot het water weer zweeg.'],
    ],
    steps:[
      ['Basis', 'Een mosgroene linnen jurk. Zoek tweedehands op "linnen maxi jurk groen".'],
      ['Dageraadlaag', 'Een laag chiffon in roest en oranje eroverheen. Knip de zoom onregelmatig en laat hem rafelen voor de wilde look.'],
      ['Leer', 'Een leren riem met tasjes en leren onderarmbeschermers.'],
      ['Diadeem en amulet', 'Verf een eenvoudige diadeem goud en lijm er een stukje zeeglas op. Koop een hanger met een groen stukje zeeglas aan een leren koord als amulet.'],
      ['Boog', 'Ochtendvonk: een recurveboog met houten greep, bijvoorbeeld de Core Shift Club van Decathlon in 62 inch (1,57 m), goud geverfd, foam zonnestralen op de uiteinden, greep in bruin leer.'],
      ['Op de dag', 'Volgorde: make-up (roest en goud, gouden sproetjes), nep-tattoos, oren, kleding, riem, haar met vlechtjes, schelpjes en gouden draad, diadeem, boog.'],
    ]},
  william: { wapen:'Eikenfluister (recurveboog) en Groenwacht (zwaard)', naam:'Aeron Eikenschild', wie:'William', acc:'#2e5e3a', img:'img/william.jpg',
    pages:[
      ['Het gilde', 'Aeron groeide op tussen de woudwachters van Eikenhart. Hij was de luidste leerling, en de beste schutter.'],
      ['De verboden magie', 'Als hij zijn hand op een boom legt, fluistert die terug. Het gilde verbiedt magie aan krijgers, dus houdt hij het geheim. Alleen Elowen weet het.'],
      ['De schim in de schemering', 'Elke avond zag hij een elf aan de rand van het woud verdwijnen. Zijn nieuwsgierigheid won het: hij zocht net zo lang tot hij haar vond.'],
      ['Broeders en rivalen', 'Roderik is zijn wapenbroeder, met Rowan wedt hij wie de beste verkenner is. Hij vond een zus terug en een broer die hij nooit had gekend. Wat er met hun moeder gebeurde, weet niemand. Verloren heeft hij nog niets... denkt hij.'],
      ['Wat de Vloedheer fluistert', 'Bij Aeron hoeft de Vloedheer niet te fluisteren. Hij wacht. Wie altijd vooraan staat, loopt als eerste het water in. De bomen waarschuwen hem al, als hij zijn hand op de bast legt: het water komt voor jou het eerst. Maar de bast blijft hem een tel langer onder de hand, alsof iemand met een zaadje in een ring al weet waar hij staat, en op de oever blijft wachten.'],
    ],
    steps:[
      ['Basis', 'Een bosgroene tuniek tot halverwege de dij, donkere broek en bruine laarzen. De tuniek is binnen en past.'],
      ['Maliën', 'Een gebreide maliënkraag met schouderstukken: stug grijs garen, daarna zilververf erop deppen.'],
      ['Foam-pantser', 'Maak schouderstukken en onderarmbeschermers van EVA-foam: patroon, snijden, verwarmen, sealen, zilver verven en een zwarte wash in de naden.'],
      ['Mantel', 'Een mosgroene wollen mantel met kap. Verweer de rand met sterke zwarte thee en wat schuurpapier. Vastzetten met een eikenbladspeld.'],
      ['Wapens', 'Eikenfluister: een lange recurveboog met houten greep, bijvoorbeeld de Core Shift Club van Decathlon in 68 inch (1,73 m), zilver met foam eikenbladeren. Groenwacht: een latex bladzwaard in een zwaardlus.'],
      ['Op de dag', 'Volgorde: kleding, maliën, pantser, riem, pruik met vlechten, oren erin onder de pruik, wat bruine schaduw, mantel, wapens.'],
    ]},
  rick: { wapen:'Vadershand (strijdhamer) en Eikenteken (dolk)', naam:'Roderik Nachthamer', wie:'Rick', acc:'#7a2e1f', img:'img/rick.jpg',
    pages:[
      ['De smidse', 'Roderik groeide op in de heuvels als zoon van een smid. "Word beter dan ik," zei zijn vader. De hamer smeedde hij zelf voor zijn zoon.'],
      ['Het mes uit verre landen', 'Het kleine mes aan zijn riem is het enige wat zijn vader niet zelf maakte. Een vreemdeling in een grijze mantel gaf het zijn vader ooit, als dank voor een zwaard. Het heft heeft een tekening van een eik met een zon en een maan.'],
      ['Het zwarte water', 'Toen de vloed de heuvels bereikte, volgde Roderik het zwarte water ongezien door de nacht, tot aan Eikenhart. In zijn dorp woonde ooit een jongen die Valerian heette. Hij wist nog niet dat hij hem terug zou zien.'],
      ['De nachtwacht', 'De elfen vertrouwden geen mens, dus hield hij nacht na nacht alleen de wacht, tot Aeron naast hem kwam staan. Hij laat minder zien dan hij kan.'],
      ['Wat de Vloedheer fluistert', 'In het zwarte water zag Roderik zijn dorp verdwijnen, en de smidse van zijn vader. Soms hoort hij in de nacht het geluid van een hamer op een aambeeld, diep onder het water. "Word beter dan ik," klinkt het. Maar het is niet zijn vader die praat.'],
    ],
    steps:[
      ['Gambeson', 'Een bordeauxrode gambeson (gewatteerde wapenrok) bij Battlemerchant.'],
      ['Maliën', 'Een korte nepmaliënkolder tot de heup over de gambeson.'],
      ['Pantser', 'Schouderstukken en onderarmbeschermers van zwart leer met gouden randen, kant-en-klaar gekocht.'],
      ['Riem', 'Een brede zwarte riem met gouden gesp, tasjes en een gouden aambeeldsymbool.'],
      ['Wapens', 'Een LARP-strijdhamer van latex en een latex dolk in een leren schede. Het echte mes blijft thuis.'],
      ['Op de dag', 'Volgorde: zwarte broek en laarzen, gambeson, maliën, pantser, riem, wat schaduw en vuil, nepletterlitteken, hamer.'],
    ]},
  thirsa: { wapen:'Woordloos (longbow)', naam:'Maelis Zilverwilg', wie:'Thirsa', acc:'#6f7f86', img:'img/thirsa.jpg',
    pages:[
      ['Het Runengilde', 'Maelis groeide op tussen rollen perkament. Ze kon runen lezen voordat ze kon praten.'],
      ['Het boek', 'Diep in het archief vond ze een boek dat niemand kon lezen. Zij wel. Ze heeft het sindsdien nooit meer weggelegd. Soms zijn de bladzijden \'s ochtends vochtig, alsof iemand er in de nacht met natte vingers doorheen heeft gebladerd.'],
      ['De ware naam', 'In het boek staat wie de Vloedheer echt is: een verdronken oerwezen. En zijn ware naam. Uitspreken kan het binden, of juist helemaal wekken.'],
      ['Soep op het kruispunt', 'Op een kruispunt kookte een stille woudloper soep voor haar: Rowan. Samen volgden ze het boek naar Eikenhart. Maar als het moment komt, durft ze dan?'],
      ['Wat de Vloedheer fluistert', 'De Vloedheer weet dat zij zijn naam kent. Daarom is ze de enige die hij echt vreest. Elke nacht droomt ze van diep water dat tot haar keel stijgt. Hij wil dat ze zwijgt, en angst is zijn sterkste wapen. Maar de laatste tijd is het water in haar droom soms even warm, en klinkt er een stem die haar naam zegt zoals Rowan dat doet. Ze weet niet wie van de twee haar dat laat horen.'],
    ],
    steps:[
      ['Jurk', 'Een lange mosgroene chiffon jurk met wijde mouwen. Zoek tweedehands op "chiffon maxi jurk".'],
      ['Sjaal en riem', 'Een lichte zilvergrijze chiffon sjaal over de schouders en een smalle zilveren riem.'],
      ['Het boek', 'Koop een oud boek bij de kringloop. Verf de kaft donker en schilder er zilveren runen op. Draag het aan een leren riempje.'],
      ['Boog', 'Woordloos: een longbow van 1,60 m, zelf gemaakt van PVC-buis, lichtgrijs, met runen in zilverstift en een grijze suède greep.'],
      ['Proefdag', 'Oefen thuis met de puntoren en huidlijm. Doe eerst een huidtest.'],
      ['Op de dag', 'Volgorde: zilveren highlight en kleine runen bij de slaap, oren, jurk, sjaal, riem, dunne vlechtjes, boek, boog. Comfortabele laarsjes.'],
    ]},
  vincent: { wapen:'Dauwbreker (zwaard)', naam:'Valerian Morgenster', wie:'Vincent', acc:'#1d3a6e', img:'img/vincent.jpg',
    pages:[
      ['Een warm huis', 'Valerian groeide op bij een liefdevol gezin in de heuvels. Hij wist niet dat ze niet zijn echte ouders waren.'],
      ['De ketting', 'Om zijn hals hangt een ketting die de mentor aan zijn echte moeder gaf, toen ze hem liet gaan. Als hij boos wordt, gloeit de blauwe steen. De ketting houdt zijn kracht in toom. De ketting komt van de vreemdeling in de grijze mantel, en op de sluiting staat een eik met een zon en een maan.'],
      ['De dag dat het brak', 'Op een dag brak zijn kracht door de ketting heen. Iedereen vluchtte, behalve één fee: Elara. Haar licht kalmeerde de storm.'],
      ['Thuis', 'In Eikenhart herkende Liora zijn gezicht uit haar visioen. Hij vond een broer, een zus en een thuis, en werd de leider van de clan. Maar hij wil altijd meer. \'s Nachts zit hij vaak als laatste bij het vuur. Elara schuift dan zonder iets te vragen een beker warme thee naast hem, en voor het eerst laat hij hem niet koud worden. Aeron en Liora zeggen niets over de late uren, maar ze zorgen allebei dat er een stoel naast het zijne vrij blijft, voor als hij ooit wil praten.'],
      ['Wat de Vloedheer fluistert', 'Hij biedt Valerian wat hij het meest wil: macht. "Breek je ketting, en het water gehoorzaamt jou." Valerian voelt de blauwe steen warm worden als hij eraan denkt. Zijn ouders verborgen hem ooit voor de Vloedheer. Nu heeft die hem gevonden.'],
    ],
    steps:[
      ['Basis', 'Een ivoorwit hemd met wijde mouwen, donkerbruine broek en bruine laarzen.'],
      ['De koninklijke jas', 'Een lange diepblauwe fluwelen jas zonder mouwen, zoals op zijn portret.'],
      ['Leer en pantser', 'Een brede bruine riem, leren onderarmbeschermers en één schouderstuk van foam, zelf zilver verven.'],
      ['Sieraden', 'Een ketting met een grote blauwe steen (zijn belangrijkste onderdeel) en een paar ringen.'],
      ['Zwaard', 'Een LARP-zwaard van latex, geen metaal.'],
      ['Op de dag', 'Volgorde: nep-tattoos op handen, pols en nek, kleding, riem, pantser, jas, ketting en ringen, zwaard. Bril gewoon op.'],
    ]},
  ilse: { wapen:'Lentehart (staf)', naam:'Elara Bloesemlicht', wie:'Ilse', acc:'#9a7a2a', img:'img/ilse.jpg',
    pages:[
      ['Tussen de dieren', 'Elara groeide op in een vossenhol in de heuvels. Herten, vossen en vogels waren haar eerste familie.'],
      ['De vogels spreken', 'De vogels vertelden haar als eerste in de heuvels over het zwarte water. Nu zijn ze de boodschappers van de clan.'],
      ['Het licht', 'Ze vond Valerian op zijn slechtste moment, toen zijn kracht losbrak. Ze legde haar handen op zijn borst, en haar licht maakte hem stil.'],
      ['De genezer', 'Ze houdt wacht in de middag naast Aeron: hij beschermt, zij heelt. Ze ziet het goede in iedereen, soms meer dan goed voor haar is.'],
      ['Wat de Vloedheer fluistert', 'Haar vogels vliegen niet meer over het zwarte water. Wie het probeerde, kwam niet terug. Toch denkt Elara dat zelfs de Vloedheer ooit iets anders was, voordat hij verdronk. Ze vraagt zich af of je hem kunt helen in plaats van verslaan.'],
    ],
    steps:[
      ['Jurk', 'Een lange mosgroene chiffon jurk met gouden details. Zoek tweedehands op "chiffon maxi jurk groen".'],
      ['Sjerp', 'Een bordeauxrode sjerp om de taille.'],
      ['Bloemenkroon', 'Een gouden diadeem met kunstbloemen, blaadjes en veertjes in bordeaux en goud. Vastmaken met dun ijzerdraad.'],
      ['Staf', 'Een tak uit het bos: glad schuren, goud verven, klimop, bloemen en lint eromheen, kristal bovenop. Licht en zonder scherpe punten.'],
      ['Proefdag', 'Oefen de make-up: gouden glitter, gouden sproetjes en geschilderde bloemen bij de slapen. Test de huidlijm voor de oren.'],
      ['Op de dag', 'Volgorde: make-up, oren, jurk, sjerp, haar met vlechtjes en bloemen, kroon, kruidenbuideltje, staf. Bruine leren sandalen.'],
    ]},
  lennart: { wapen:'Wortel en Doorn (twee dolken)', naam:'Rowan Schaduwpad', wie:'Lennart', acc:'#3b3a2a', img:'img/lennart.webp',
    pages:[
      ['Gevonden', 'Rowan werd als baby gevonden in het bos aan de rand van de heuvels, met alleen een houten speld met een eik, een zon en een maan.'],
      ['De houthakkers', 'Een arm maar warm houthakkersgezin voedde hem op, tot de vloed hun huis nam. Sindsdien zwerft hij, op zoek naar een thuis.'],
      ['Soep op het kruispunt', 'Op een kruispunt kookte hij soep voor een vreemde elf met een boek: Maelis. Ze reisden samen verder, naar Eikenhart.'],
      ['Het geheim','Maelis ontdekt een geheim over Rowans afkomst, en dat is verbonden met de Vloedheer. Ze vertelt het hem niet meteen.'],
      ['De speld', 'Het wapen van de clan bleek precies gelijk aan zijn speld, die veel ouder is. Hij sluipt nog steeds weg om nieuwe paden te ontdekken, en daagt Aeron uit wie de beste verkenner is. Op regenachtige avonden draait hij de speld om in zijn vingers, en Maelis doet alsof ze het niet ziet.'],
      ['Wat de Vloedheer fluistert', 'De vloed nam het huis van zijn houthakkersgezin. In het riet hoort hij soms hun stemmen: "Kom thuis, Rowan." Een eenling is makkelijk te roepen. Daarom sluipt hij nooit meer zo ver weg dat hij de soeppan van de clan niet meer ruikt.'],
    ],
    steps:[
      ['Basis', 'Een mosgroene linnen tuniek, zwarte broek en zwarte hoge laarzen.'],
      ['Leer', 'Een bruin leren vest en een riem vol tasjes, met een houten lepel en kruidenzakjes.'],
      ['Foam-pantser', 'Onderarmbeschermers en een schouderstuk van EVA-foam met een bladmotief, geverfd als oud leer.'],
      ['Camouflage', 'Kunstbladeren en takjes op de schouders en de riem. Optioneel een korte mosgroene kap.'],
      ['De speld', 'Een houten schijfje uit de hobbywinkel met het clanwapen erop geschilderd.'],
      ['Op de dag', 'Volgorde: camouflagemake-up (bruin en groen), kleding, vest, pantser, riem, bladeren, speld, twee latex dolken op de rug.'],
    ]},
};

// Persoonlijkheid per personage: edelsteen, element, teken uit de clankalender en eigen gewoonten
const ZIEL = {
  lotte: { steen:['Smaragd','Groen als het woud dat zij verloor. Het zaadje in haar ring is van dezelfde kleur.'], element:['Hout','Sterk tussen de bomen, zwak tussen stenen muren.'], teken:['De Hinde','Geboren onder de eerste herfstmaan. Een hinde ziet gevaar eerder dan de jager, maar vlucht liever dan dat zij vecht.'],
    eigen:[['Gewoonte','Ze kauwt op een blaadje als ze nadenkt.'],['Lievelingsding','Kruidenthee met honing, en stilte voor het ochtendlicht.'],['Bang voor','Gesloten kamers zonder raam.'],['Droom','Een woud waar het water nooit meer stijgt.'],['Spreuk','"Wie stil is, hoort de bomen."']]},
  chrystel: { steen:['Aquamarijn','Blauw als de zee bij de Dauwkust, de kust die zij nog altijd mist.'], element:['Water','Kalm aan de oppervlakte, en zij weet wat er diep onder ligt.'], teken:['De Meeuw','Geboren bij zonsopgang. De meeuw roept als eerste op het strand, en blijft het langst hangen.'],
    eigen:[['Gewoonte','Telt de golven voor ze gaat slapen.'],['Lievelingsding','Zeeglas verzamelen op het strand en het ordenen op kleur.'],['Bang voor','Het donker in een spiegel.'],['Droom','Haar moeder terugzien, levend, aan de kust.'],['Spreuk','"Elke golf gaat terug, maar nooit dezelfde."']]},
  william: { steen:['Barnsteen','Oude boomharst, warm en helder. Hij draagt het voor zijn eik, en niemand weet waarom het zo goed bij hem past.'], element:['Aarde','Stevig, traag om boos te worden, maar als hij valt, valt hij zwaar.'], teken:['De Beer','Sterk en luid, en pas stil als het ernstig wordt. Vergeet nooit wie hem ooit heeft geholpen.'],
    eigen:[['Gewoonte','Legt zijn hand op elke boom die hij passeert.'],['Lievelingsding','Wedstrijden schieten, en verliezen zonder te zeuren. Bijna altijd.'],['Bang voor','Dat hij iemand laat vallen die voor hem vecht.'],['Droom','Een eigen huis, net onder de oude eik.'],['Spreuk','"Ik sta vooraan, dat is mijn werk."']]},
  rick: { steen:['Granaat','Donkerrood als gloeiend ijzer. Zijn vader zei dat het de kleur van een goed gesmeed zwaard is.'], element:['Vuur','Snel warm, snel in actie, maar hij brandt niemand af die hij vertrouwt.'], teken:['De Ram','Koppig, eerlijk, en klaar voor de strijd zodra iemand hem uitdaagt.'],
    eigen:[['Gewoonte','Wrijft met zijn duim over de rand van zijn hamerkop.'],['Lievelingsding','Na elke dag zijn hamer poetsen, ook als het niet nodig is.'],['Bang voor','Dat zijn vader nooit meer trots op hem is.'],['Droom','Een smidse waar het vuur weer brandt.'],['Spreuk','"Een goed werk is een werk dat je zelf hebt gemaakt."']]},
  thirsa: { steen:['Amethist','Paars als de inkt van de oude rollen. Hij helpt haar het boek te onthouden, maar ook de dingen die beter vergeten zijn.'], element:['Lucht','Helder en ver, en zij denkt liever twee keer na dan dat ze haast maakt.'], teken:['De Raaf','Geboren met een boek in de hand. De raaf weet veel en zegt weinig.'],
    eigen:[['Gewoonte','Schrijft elke avond een nieuwe rune op een kaartje.'],['Lievelingsding','Oude verhalen die niemand meer kent, in de kelders van het gilde.'],['Bang voor','Hardop haar eigen ware naam zeggen.'],['Droom','Het boek helemaal lezen, tot de laatste regel.'],['Spreuk','"Woorden zijn een deur. Sluit hem niet te snel."']]},
  vincent: { steen:['Saffier','Diep blauw, de steen van zijn ketting. Het is zijn kracht, maar ook zijn grootste zorg.'], element:['IJs','Koud en beheerst, tot er iets breekt. Dan is het ijs ineens overal.'], teken:['De Wolf','Trouw aan zijn roedel, maar hij vertrouwt zijn eigen kracht niet altijd.'],
    eigen:[['Gewoonte','Draait de blauwe steen om zijn ketting als hij nadenkt.'],['Lievelingsding','Zijn fluwelen jas dragen, alsof hij een koning is.'],['Bang voor','Dat hij de ketting verliest.'],['Droom','Ooit zelf kiezen, zonder dat iemand het voor hem beslist.'],['Spreuk','"Macht is pas echt als je hem kunt laten liggen."']]},
  ilse: { steen:['Bergkristal','Helder, en het vangt het licht van elke dag. Het staat op haar staf, en ook in haar hart.'], element:['Licht','Warm en zacht. Ze maakt dieren rustig en mensen moedig.'], teken:['De Vos','Nieuwsgierig en lief, en graag tussen de dieren in de middag. Een vos komt altijd terug naar zijn hol.'],
    eigen:[['Gewoonte','Praat met dieren, en wacht dan op hun antwoord.'],['Lievelingsding','Bloemen drogen tussen oud papier.'],['Bang voor','Dat ze iemand niet kan helpen.'],['Droom','Vogels die weer over het water vliegen.'],['Spreuk','"Elk mens is de moeite van een heling waard."']]},
  lennart: { steen:['Onyx','Zwart en glad, met strepen als een pad door het bos. Het past bij iemand die altijd een nieuwe weg zoekt.'], element:['Schaduw','Hij blijft buiten beeld, en komt pas tevoorschijn als het nodig is.'], teken:['De Marter','Wendbaar en slim. Hij sluipt liever dan dat hij vecht.'],
    eigen:[['Gewoonte','Telt zijn stappen als hij in het donker loopt.'],['Lievelingsding','Soep koken op een open vuur, ook als niemand er om vraagt.'],['Bang voor','Ergens niet meer bij horen.'],['Droom','Een huis dat hij zelf bouwt, steen voor steen.'],['Spreuk','"Een pad dat niemand kent, is nog van niemand."']]},
};

// Kaartlocaties: wie komt waar vandaan
const PLACES = {
  eikenhart: { t:'Eikenhart', p:'Het laatste woud dat nog zingt, met in het hart de oude eik. Hier staat het gilde van de woudwachters, en hier woont de clan nu.', who:['william'] },
  verzonken: { t:'Het Verzonken Woud', p:'Ooit een woud zo oud dat de bomen namen hadden. Nu een zwart, stil meer.', who:['lotte'] },
  kust: { t:'De Dauwkust', p:'Waar het woud de zee raakte. Door het zwarte tij verdwenen.', who:['chrystel'] },
  heuvels: { t:'De Glooiende Heuvels', p:'Smidsen, houthakkers, een warm gezin en een vossenhol. Vier leden van de clan komen hier vandaan.', who:['rick','vincent','ilse','lennart'] },
  gilde: { t:'Het Runengilde', p:'Torens vol perkament en vergeten kennis. Hier vond Maelis het boek.', who:['thirsa'] },
  moeras: { t:'Het Moeras van Fluisteringen', p:'Mist, stemmen die je naam roepen en een vloer van slangen. Een van de drie routes naar het meer. Hier vond Rowan het Wortelpad.', who:['lennart'] },
  kam: { t:'De Bergkam der Winden', p:'Besneeuwde toppen, een grot met een stem die liegt en het nest van de reuzenadelaars. Aerons route naar het meer.', who:['william'] },
  rivier: { t:'De Zwarte Rivier', p:'De snelste weg naar het meer, maar over diep water. Langs de oever ligt een verdronken dorp met een oude smidse.', who:['rick'] },
  hart: { t:'Het Hart van de Vloed', p:'Diep onder het zwarte water slaapt het oerwezen. Hier moet het zaadje geplant worden. Het doel van de eerste tocht.', who:[] },
};

// Kostuum op de foto: [x%, y%, onderdeel, uitleg]. Het laatste punt is steeds het clanembleem.
const HOT = {
  lotte: [
    [47,6,'Diadeem','Eenvoudige diadeem met blaadjes, zelf antiek brons verven: eerst donkerbruin, dan droog goud erover.'],
    [50,14,'Oren en make-up','Puntoren met huidlijm, randen wegwerken met foundation. Gouden en bronzen runen bij de slapen, niet bij de ogen (lenzen).'],
    [50,24,'Korset','Bruin leren onderborstkorset over de jurk. Laat het passend maken.'],
    [44,40,'Jurk en mouwen','Lange jurk van bosgroen en paars fluweel met chiffon mouwen. Zoek tweedehands op "fluwelen maxi jurk".'],
    [49,43,'Riem met tasjes','Leren riem met kleine tasjes voor haar kruiden.'],
    [58,40,'Schemerzang','Korte recurveboog, paars geverfd, met foam bladeren op de uiteinden en een greep van suèdekoord.'],
    [40,8,'Pijlkoker','Koker op de rug met 3 tot 4 LARP-pijlen met zachte kop.'],
    [47,92,'Laarzen','Haar eigen zwarte laarzen, omwikkeld met bruine suède repen.'],
    [46,32,'Clanembleem','Houten speldje met het wapen, links op het korset.'],
  ],
  chrystel: [
    [51,4,'Diadeem','Gouden diadeem met een stukje zeeglas erop gelijmd.'],
    [45,13,'Make-up en oren','Roest en goud op de ogen, gouden sproetjes met eyeliner, puntoren met huidlijm.'],
    [54,24,'Amulet','Hanger met een groen stukje zeeglas aan een leren koord. Haar magische voorwerp.'],
    [43,55,'Dageraadlaag','Chiffon in roest en oranje over een mosgroene linnen jurk. Zoom onregelmatig knippen en laten rafelen.'],
    [47,42,'Riem met tasjes','Brede leren riem met een paar tasjes.'],
    [41,46,'Onderarmbeschermers','Leren onderarmbeschermers, passen bij de boog.'],
    [62,55,'Ochtendvonk','Recurveboog van 1,57 m, goud geverfd, met zonnestralen van foam op de uiteinden.'],
    [50,96,'Voeten','Op de foto blootsvoets, maar op het festival draagt ze bruine leren sandalen.'],
    [55,35,'Clanembleem','Houten speldje met het wapen aan de riem.'],
  ],
  william: [
    [49,9,'Haar en oren','Lange pruik met krijgersvlechten. Puntoren eronder vastzetten met huidlijm.'],
    [52,19,'Mantelspeld','Zilveren speld in de vorm van een eikenblad, houdt de mantel dicht.'],
    [43,31,'Maliën','Gebreide nepmaliën, zilver gedept. Lichter dan echt metaal.'],
    [42,48,'Onderarmbeschermers','EVA-foam, verwarmd in vorm, gesealed, zilver geverfd met zwarte wash.'],
    [51,40,'Groenwacht','Latex bladzwaard van 90 tot 100 cm, links in een leren zwaardlus.'],
    [62,50,'Eikenfluister','Lange recurveboog van 1,73 m, zilver geverfd, met foam eikenbladeren op de uiteinden en het middenstuk.'],
    [57,9,'Pijlkoker','Koker op de rug met LARP-pijlen.'],
    [40,60,'Mantel','Mosgroene wollen mantel met kap, verweerd met thee en schuurpapier.'],
    [46,85,'Laarzen','Bruine laarzen, eventueel omwikkeld met leren repen.'],
    [47,24,'Clanembleem','Patch met het wapen op de borst van de tuniek.'],
  ],
  rick: [
    [48,12,'Gezicht','Een beetje schaduw, wat vuil en een nepletterlitteken door de wenkbrauw.'],
    [60,6,'Vadershand','Epic Armoury Warhammer 85 cm. In de hamerlus links, op de schouder voor de foto.'],
    [55,20,'Schouders','Schouderstukken van zwart leer met gouden randen.'],
    [49,30,'Gambeson','Bordeauxrode gewatteerde wapenrok, kant-en-klaar te koop.'],
    [48,42,'Riem met tasjes','Brede zwarte riem met gouden gesp en tasjes.'],
    [54,52,'Eikenteken','RFB Knight Dagger 40 cm in een leren dolkhouder rechts, met het clanembleem op de houder.'],
    [59,45,'Onderarmbeschermers','Zwart leer met gouden randen.'],
    [47,88,'Laarzen','Zwarte hoge laarzen.'],
    [45,25,'Clanembleem','Patch met het wapen op de borst van de gambeson.'],
  ],
  thirsa: [
    [52,10,'Runen en oren','Kleine zilveren runen bij de slaap en puntoren met huidlijm.'],
    [45,21,'Vlechtjes','Dunne vlechten aan de zijkant, eventueel met een zilveren sieraad.'],
    [42,40,'Sjaal','Lichte zilvergrijze chiffon sjaal over de schouders.'],
    [51,37,'Het boek','Oud boek van de kringloop. Kaft donkerbruin verven en er een zilveren boom met runen eromheen op schilderen.'],
    [58,26,'Woordloos','Longbow van 1,60 m (zelf gemaakt van PVC-buis), lichtgrijs, met runen in zilverstift over de hele lengte.'],
    [55,75,'Jurk','Lange mosgroene chiffon jurk met wijde mouwen.'],
    [49,95,'Laarsjes','Comfortabele bruine laarsjes.'],
    [52,27,'Clanembleem','Houten speldje met het wapen op de sjaal, als sluiting.'],
  ],
  vincent: [
    [49,9,'Bril','Gewoon zijn eigen bril. Een ronde bril staat goed bij een tovenaar.'],
    [53,17,'Tattoos','Nep-tattoos met ranken op nek, handen en pols.'],
    [49,26,'Ketting','Grote blauwe steen aan een ketting. Zijn belangrijkste onderdeel.'],
    [57,25,'Schouderstuk','Eén schouderstuk van foam, zilver geverfd.'],
    [43,50,'Fluwelen jas','Lange diepblauwe fluwelen jas zonder mouwen.'],
    [48,37,'Riem en vest','Brede bruine leren riem en vest.'],
    [56,52,'Dauwbreker','Latex ridderzwaard van 100 tot 110 cm, met een donkerblauw lint om de greep.'],
    [47,80,'Laarzen','Bruine laarzen.'],
    [44,24,'Clanembleem','Speld met het wapen op de kraag van de jas.'],
  ],
  ilse: [
    [52,6,'Bloemenkroon','Gouden diadeem met kunstbloemen, blaadjes en veertjes in bordeaux en goud.'],
    [56,14,'Make-up en oren','Gouden glitter en sproetjes, geschilderde bloemen bij de slapen, puntoren met huidlijm.'],
    [38,8,'Lentehart','Haar staf: lichte tak, goud geverfd, met klimop, bloemen en lint, een kristal bovenop en een rubber dopje onderaan.'],
    [54,38,'Sjerp','Bordeauxrode sjerp om de taille.'],
    [47,48,'Kruidenbuideltje','Klein bruin leren buideltje.'],
    [57,72,'Jurk','Lange mosgroene chiffon jurk met gouden details.'],
    [49,96,'Sandalen','Bruine leren sandalen.'],
    [49,24,'Clanembleem','Klein speldje met het wapen aan de sjerp.'],
  ],
  lennart: [
    [52,22,'Kap en bladeren','Korte mosgroene kap over de schouders, met kunstbladeren en takjes erop.'],
    [53,27,'Speld','Zijn houten speld, het origineel van het clanembleem.'],
    [51,36,'Leren vest','Bruin leren vest over de tuniek.'],
    [42,48,'Onderarmbeschermers','EVA-foam met bladmotief, geverfd als oud leer.'],
    [46,51,'Riem met tasjes','Riem vol tasjes en kruidenzakjes.'],
    [54,56,'Houten lepel','Hij is de kok van de clan.'],
    [52,62,'Tuniek','Mosgroene linnen tuniek.'],
    [57,40,'Wortel en Doorn','Twee RFB Knight Daggers van 40 cm, één op elke heup in een leren dolkhouder (niet op de foto).'],
    [46,88,'Laarzen','Zwarte hoge laarzen.'],
  ],
};

const dlg = document.getElementById('book');
let cur = null, page = 0, tab = 'verhaal';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function portrait(c) {
  return `<div class="portrait" style="--acc:${c.acc}"><img src="${c.img}" alt="Voorbeeld van het kostuum van ${esc(c.naam)}" onerror="this.parentElement.classList.add('none');this.remove()"><span>Portret volgt</span></div>`;
}

function renderBook() {
  const c = CH[cur];
  let body;
  if (tab === 'verhaal') {
    const [t, p] = c.pages[page];
    const z = ZIEL[cur] || {};
    const prof = [['Edelsteen', z.steen], ['Element', z.element], ['Teken', z.teken]].filter(([, v]) => v);
    body = (prof.length ? `<dl class="profiel">${prof.map(([k, [n, u]]) => `<div><dt>${k}</dt><dd><b>${esc(n)}</b>: ${esc(u)}</dd></div>`).join('')}</dl>` : '') + `<div class="page" key="${page}"><div class="pnum">${page + 1} / ${c.pages.length}</div><h4>${esc(t)}</h4><p>${esc(p)}</p></div>
      <div class="bnav"><button class="btn ghost" data-act="prev" ${page ? '' : 'disabled'}>Vorige</button><button class="btn" data-act="next">${page < c.pages.length - 1 ? 'Volgende' : 'Naar het stappenplan'}</button></div>`;
  } else if (tab === 'kostuum') {
    const h = HOT[cur] || [];
    body = `<p class="hint">Tik op een nummer voor uitleg over dat onderdeel.</p>
      <div class="hotimg"><img src="${c.img}" alt="Kostuum van ${esc(c.naam)}">${h.map(([x, y], i) => `<button class="spot" style="left:${((x - 21.875) / 0.5625).toFixed(1)}%;top:${y}%" data-spot="${i}" aria-label="${esc(h[i][2])}">${i + 1}</button>`).join('')}</div>
      <ol class="hotlist">${h.map(([, , t, p], i) => `<li data-li="${i}"><b>${esc(t)}:</b> ${esc(p)}</li>`).join('')}</ol>`;
  } else {
    body = `<ol class="steps">${c.steps.map(([t, p]) => `<li><b>${esc(t)}:</b> ${esc(p)}</li>`).join('')}</ol>
      <p style="font-size:15px;color:var(--muted)">Afvinken kan in de boodschappenlijst op de kaart van ${esc(c.wie)}. Wapens altijd latex of rubber, nooit metaal.</p>`;
  }
  dlg.querySelector('.bookin').innerHTML = `
    <button class="close" data-act="close" aria-label="Sluiten">×</button>
    ${tab === 'kostuum' ? '' : portrait(c)}
    <div class="who">${esc(c.wie)}</div><h3 style="color:${c.acc}">${esc(c.naam)}</h3>
    <button class="btn ghost sharebtn" data-card="${cur}">Deelkaart opslaan</button>
    <div class="tabs" role="tablist"><button role="tab" aria-selected="${tab === 'verhaal'}" data-tab="verhaal">Verhaal</button><button role="tab" aria-selected="${tab === 'kostuum'}" data-tab="kostuum">Kostuum</button><button role="tab" aria-selected="${tab === 'stappen'}" data-tab="stappen">Zo maak je het</button></div>
    ${body}`;
}

function openBook(id, t = 'verhaal') {
  cur = id; page = 0; tab = t; renderBook();
  if (!dlg.open) dlg.showModal();
}

dlg.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  if (e.target.closest('.portrait')) { tab = 'kostuum'; return renderBook(); }
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.spot) {
    const i = b.dataset.spot;
    dlg.querySelectorAll('.spot, .hotlist li').forEach(el => el.classList.toggle('on', el.dataset.spot === i || el.dataset.li === i));
    dlg.querySelector(`[data-li="${i}"]`).scrollIntoView({ block:'nearest', behavior:'smooth' });
  } else if (b.dataset.tab) { tab = b.dataset.tab; page = 0; renderBook(); }
  else if (b.dataset.act === 'close') dlg.close();
  else if (b.dataset.act === 'prev') { page--; renderBook(); }
  else if (b.dataset.act === 'next') { if (page < CH[cur].pages.length - 1) page++; else tab = 'stappen'; renderBook(); }
});

// Knoppen en portretten op de personagekaarten
document.querySelectorAll('.check').forEach(ul => {
  const id = ul.dataset.who, card = ul.closest('.char'), c = CH[id];
  if (!c) return;
  const img = new Image();
  img.onload = () => {
    const s = card.querySelector('.sigil');
    s.style.backgroundImage = `url(${c.img})`; s.classList.add('photo'); s.textContent = '';
    s.dataset.open = id; s.dataset.t = 'kostuum'; s.title = 'Bekijk het kostuum';
  };
  img.src = c.img;
  const wl = card.querySelector('ul:not(.check)');
  if (wl && c.wapen) { const li = document.createElement('li'); li.innerHTML = '<b>Wapen:</b> ' + esc(c.wapen); wl.appendChild(li); }
  const btn = document.createElement('div');
  btn.className = 'cardbtns';
  btn.innerHTML = `<button class="btn" data-open="${id}">Lees het verhaal</button><button class="btn ghost" data-open="${id}" data-t="kostuum">Bekijk het kostuum</button><button class="btn ghost" data-open="${id}" data-t="stappen">Zo maak je het</button><button class="btn ghost" data-song="${id}">Luister naar het eigen lied</button>`;
  card.querySelector('.tag').after(btn);
  // Eigen persoonlijkheid: boven de kostuumlijst, zodat het niet onder de vouw verdwijnt
  const z = ZIEL[id];
  if (z) {
    const det = document.createElement('details');
    det.className = 'persoon';
    det.innerHTML = '<summary>Persoonlijkheid</summary><dl class="profiel">' + [['Edelsteen', z.steen], ['Element', z.element], ['Teken', z.teken]].map(([k, [n, u]]) => `<div><dt>${k}</dt><dd><b>${esc(n)}</b>: ${esc(u)}</dd></div>`).join('') + '</dl><ul>' + z.eigen.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('') + '</ul>';
    card.querySelector('details').before(det);
  }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (b) openBook(b.dataset.open, b.dataset.t || 'verhaal');
});

// Interactieve kaart
const info = document.getElementById('mapinfo');
function showPlace(key) {
  const pl = PLACES[key];
  document.querySelectorAll('.place').forEach(g => g.classList.toggle('on', g.dataset.place === key));
  document.querySelectorAll('.route').forEach(r => r.classList.toggle('on', r.classList.contains('route-' + key)));
  const adv = ['hart', 'moeras', 'kam', 'rivier'].includes(key) ? '<a class="btn ghost" href="#avontuur">Speel het avontuur</a>' : '';
  info.innerHTML = `<h3>${esc(pl.t)}</h3><p>${esc(pl.p)}</p>${pl.who.length ? '<div class="cardbtns">' + pl.who.map(id => `<button class="btn" data-open="${id}" style="background:${CH[id].acc}">${esc(CH[id].naam.split(' ')[0])} (${esc(CH[id].wie)})</button>`).join('') + '</div>' : '<p><i>Hier eindigt het verhaal... of begint het.</i></p>'}<div class="cardbtns">${adv}</div>`;
}
document.querySelectorAll('.place').forEach(g => {
  g.addEventListener('click', () => showPlace(g.dataset.place));
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPlace(g.dataset.place); } });
});
