// De eerste tocht: een lang kies-je-pad avontuur met voorwerpen, moed, licht en dertien eindes.
// Elke scène: t (titel), act, p (tekst of functie van de toestand), c (keuzes).
// Keuze: l (label), to (volgende scène), req (voorwaarde), need (uitleg bij slot), fx (effect op toestand).

const ITEMS = {
  zeeglas: 'Zeeglas uit de wortels',
  eikentak: 'Gloeiende eikentak',
  runensteen: 'Runensteen',
  smidsvuur: 'Smidsvuur in een kooltje',
  parel: 'Zwarte vloedparel',
};
const has = (s, i) => s.items.includes(i);
const add = i => s => { if (!s.items.includes(i)) s.items.push(i); };
const moed = n => s => { s.moed += n; };
const licht = n => s => { s.licht += n; };
const oog = n => s => { s.oog = Math.max(0, s.oog + n); };
const flag = (k, v = true) => s => { s.f[k] = v; };
const all = (...fns) => s => fns.forEach(f => f(s));

const ENDINGS = {
  overwinning: 'De Grote Overwinning',
  woud: 'Het woud zingt, Maelis zwijgt',
  stilte: 'Een half ontwaakt kwaad',
  nieuweheer: 'De nieuwe Vloedheer',
  vriend: 'Vrede met het oerwezen',
  roderik: 'De laatste wacht van Roderik',
  storm: 'De prijs van kracht',
  verdwaald: 'Verdwaald in de mist',
  zonderzaad: 'Gebonden, maar zonder woud',
  rowan: 'Het stille pad',
  verzwolgen: 'De Vloedheer wint',
  riet: 'Een stem in het riet',
  dauwkust: 'Liora gaat naar huis',
};

const A = {
  // HOOFDSTUK I: EIKENHART
  start: { act:'I. Eikenhart', t:'De nacht voor de tocht',
    p:'De oude eik gloeit zacht in het donker. Valerian roept de clan bij elkaar onder de takken. "Morgen vertrekken we naar het Hart van de Vloed," zegt hij. Tussen de wortels van de eik liggen drie geschenken te glanzen. Liora knikt: "De eik geeft ons er één. Kies goed, want hij geeft niet twee keer."',
    c:[
      { l:'Neem het zeeglas: Liora ziet scherper in haar visioenen', to:'afscheid', fx:add('zeeglas') },
      { l:'Neem de gloeiende eikentak: licht dat het zwarte water vreest', to:'afscheid', fx:all(add('eikentak'), licht(1)) },
      { l:'Neem de runensteen: Maelis spreekt met vastere stem', to:'afscheid', fx:add('runensteen') },
    ] },
  afscheid: { act:'I. Eikenhart', t:'Soep en twijfel',
    p:'Rowan kookt een laatste pan soep. Aeron maakt grappen om de spanning te breken, Roderik slijpt zwijgend het handvat van zijn hamer. Dan zegt Elara zacht: "Iemand moet het woud helen terwijl wij weg zijn. Anders is er straks niets meer om voor terug te komen."',
    c:[
      { l:'"We gaan met z\'n achten. Samen of niet." (Valerian)', to:'put', fx:moed(1) },
      { l:'Elara blijft achter om Eikenhart te helen', to:'put', fx:all(flag('elaraThuis'), licht(1)) },
    ] },
  put: { act:'I. Eikenhart', t:'Een stem in de put',
    p:'Midden in de nacht kleurt het water in de put van Eikenhart zwart. Liora wordt wakker van een stem uit de diepte. Het is de stem van haar moeder. "Liora, lieverd. Kom naar me toe. Neem de rivier, dat is het snelst. Ik wacht op je." Ver weg, in het Hart van de Vloed, kijkt een oog mee. De Vloedheer luistert.',
    c:[
      { l:'Liora antwoordt haar moeder en vertelt over de tocht', to:'wegen', fx:all(oog(2), flag('rivierLokt')) },
      { l:'Liora maakt Maelis wakker en ze lezen samen de tekenen', to:'wegen', fx:all(moed(1), flag('stemGelezen')) },
      { l:'Aeron houdt de gloeiende eikentak boven de put', to:'wegen', req:s => has(s,'eikentak'), need:'Eikentak', fx:all(licht(1), flag('leugenGezien')) },
    ] },
  wegen: { act:'I. Eikenhart', t:'Drie wegen bij dageraad',
    p:s => `Bij het eerste licht buigen Liora en Maelis zich over het boek en de schaduwen. "Drie wegen leiden naar het meer," zegt Maelis. "Door het Moeras van Fluisteringen, over de Bergkam der Winden, of over de Zwarte Rivier." ${s.f.rivierLokt ? 'Liora wil per se over de rivier. "Daar wacht mijn moeder," zegt ze. Maelis kijkt haar bezorgd aan.' : s.f.stemGelezen ? 'Maelis tikt op een rune in het boek: "De Vloedheer spreekt met de stem van wie je mist. Vergeet dat niet."' : has(s,'zeeglas') ? 'Het zeeglas in Liora\'s hand kleurt donker bij het woord rivier.' : 'Liora fronst, maar zegt niets.'} Valerian kijkt de kring rond.`,
    c:[
      { l:'Door het moeras: Rowan gaat voorop', to:'moeras1' },
      { l:'Over de bergkam: Aeron gaat voorop', to:'kam1' },
      { l:'Over de rivier: het snelst, maar over diep water', to:'rivier1' },
    ] },

  // HOOFDSTUK II-A: HET MOERAS
  moeras1: { act:'II. Het Moeras van Fluisteringen', t:'Stemmen in de mist',
    p:'De mist is zo dik dat je je eigen hand nauwelijks ziet. Uit het riet klinken stemmen. Ze roepen namen: Elowen. Aeron. Liora. Het zijn de stemmen van mensen die ze ooit kwijtraakten, geleend door de Vloedheer. "Niet luisteren," fluistert Rowan. "Het moeras liegt."',
    c:[
      { l:'Rowan gaat alleen vooruit om een pad te zoeken', to:'moerasRowan' },
      { l:'Iedereen houdt elkaars hand vast en loopt door', to:'moerasSlangen', fx:moed(1) },
    ] },
  moerasRowan: { act:'II. Het Moeras van Fluisteringen', t:'Het teken in de wortels',
    p:'Rowan glijdt weg in de schaduw. Diep in het moeras vindt hij oude wortels die door de modder kronkelen. In de bast staat een teken gekerfd: een eik met zon en maan. Precies zijn speld. De wortels vormen een tunnel die richting het meer loopt. Als hij terugkomt, grijnst Aeron: "Hé schim, dacht dat je verdronken was."',
    c:[
      { l:'Rowan negeert de grap en vertelt over het Wortelpad', to:'moerasSlangen', fx:all(flag('wortelpad'), moed(1)) },
      { l:'Rowan wordt kwaad en houdt zijn ontdekking voor zich', to:'moerasSlangen', fx:all(flag('wortelpadGeheim'), flag('ruzie')) },
      { l:'Uit het riet roept zijn houthakkersgezin: "Kom thuis, Rowan." Hij volgt de stemmen', to:'rowanStemmen', fx:oog(1) },
    ] },
  rowanStemmen: { act:'II. Het Moeras van Fluisteringen', t:'Kom thuis, Rowan',
    p:'De stemmen leiden hem steeds dieper het moeras in. Het water staat al tot zijn knieën, dan tot zijn middel. "Bijna thuis," fluistert de Vloedheer, met de stem van zijn pleegmoeder. Dan ruikt Rowan iets: rook van het kampvuur, en de soep die hij zelf heeft gekookt. Ver weg brult Aeron zijn naam, luid zoals altijd.',
    c:[
      { l:'Rowan rukt zich los en loopt terug naar de geur van de soep', to:'moerasSlangen', fx:moed(1) },
      { l:'Rowan laat Aeron hem uit het water trekken, en bedankt hem', to:'moerasSlangen', fx:all(moed(1), flag('ruzie', false)) },
      { l:'Rowan loopt verder. Thuis is vlakbij', to:'riet' },
    ] },
  moerasSlangen: { act:'II. Het Moeras van Fluisteringen', t:'Een vloer van slangen',
    p:'Het pad houdt op. Tussen de wortels kronkelen slangen, tientallen, zwart als het water. Rowan verstijft: zijn grootste angst. Achter hen sluit de mist zich.',
    c:[
      { l:'Elara knielt en praat met de slangen', to:'moerasHeks', req:s => !s.f.elaraThuis, need:'Elara moet mee zijn', fx:licht(1) },
      { l:'Roderik slaat met zijn hamer een pad vrij', to:'moerasLawaai' },
      { l:'Elowen verbergt de clan in de schemering', to:'moerasHeks', fx:flag('stil') },
    ] },
  moerasLawaai: { act:'II. Het Moeras van Fluisteringen', t:'Te veel lawaai',
    p:'De hamer dreunt door het moeras. De slangen vluchten, maar het water begint te borrelen. Uit de diepte rijzen schimmen op, gemaakt van modder en zwart water.',
    c:[
      { l:'Aeron en Roderik vechten rug aan rug', to:'moerasHeks', fx:moed(2) },
      { l:'Valerian rukt zijn ketting los', to:'storm', fx:s => { s.after = 'moerasHeks'; } },
    ] },
  moerasHeks: { act:'II. Het Moeras van Fluisteringen', t:'De vrouw in de hut',
    p:'Op een eilandje staat een scheve hut. Een oude vrouw met ogen als natte stenen wenkt hen. Haar voeten staan in zwart water dat niet zakt. "Ik ken de weg naar het hart," kraakt ze. "Maar alles heeft een prijs. Geef me een herinnering, en ik wijs jullie de kortste weg."',
    c:[
      { l:'Elowen geeft een herinnering aan haar verloren woud', to:'oever', fx:all(flag('herinnering'), flag('kortsteWeg'), oog(1)) },
      { l:'Maelis leest de runen op de deurpost en ontmaskert haar', to:'heksOntmaskerd', req:s => has(s,'runensteen'), need:'Runensteen' },
      { l:'Beleefd weigeren en verder lopen', to:'oever' },
    ] },
  heksOntmaskerd: { act:'II. Het Moeras van Fluisteringen', t:'Een dienares van het water',
    p:'Met de runensteen in haar hand leest Maelis de tekens hardop. De vrouw krimpt ineen en wordt een plas zwart water. Maar voordat ze verdwijnt, sist ze: "De naam alleen is niet genoeg, runenlezer. Eén stem bindt hem nooit." Maelis wordt bleek. Ze begrijpt het: de naam moet door velen tegelijk worden gesproken.',
    c:[{ l:'Verder naar het meer', to:'oever', fx:all(flag('samenSpreken'), moed(1)) }] },

  // HOOFDSTUK II-B: DE BERGKAM
  kam1: { act:'II. De Bergkam der Winden', t:'Zingend omhoog',
    p:'De wind rukt aan hun mantels. Aeron loopt luid zingend voorop, en de anderen zingen mee, zelfs Roderik. Halverwege zien ze een grot. Binnen gloeit een vreemd, blauwig licht. Aerons nieuwsgierigheid kriebelt.',
    c:[
      { l:'Aeron kijkt toch even in de grot', to:'grot' },
      { l:'Valerian beveelt door te lopen', to:'kamAdelaars', fx:moed(1) },
    ] },
  grot: { act:'II. De Bergkam der Winden', t:'De stem in de grot',
    p:'In de grot klinkt een zachte stem, als ruisende bladeren van haar oude woud. Hij roept Elowen bij haar naam. "Ik kan je woud teruggeven," fluistert hij. "Elke boom, elk blad. Kom maar." Elowen doet een stap naar voren. Ze vertrouwt te snel, en dat weet de stem.',
    c:[
      { l:'Liora kijkt door het zeeglas in de schaduwen', to:'grotLeugen', req:s => has(s,'zeeglas'), need:'Zeeglas' },
      { l:'Aeron grijpt Elowen bij haar hand', to:'kamAdelaars', fx:moed(1) },
      { l:'Elowen volgt de stem', to:'grotVal', fx:oog(1) },
    ] },
  grotLeugen: { act:'II. De Bergkam der Winden', t:'Wat het zeeglas toont',
    p:'Door het zeeglas ziet Liora wat de anderen niet zien: achter de stem ligt diep, zwart water, en daarin een oog zo groot als een huis. Het is de Vloedheer zelf. En ze ziet nog iets: het oog knippert van pijn bij het licht van de eik. "Het is een leugen," zegt ze. "En hij is bang voor licht."',
    c:[{ l:'Snel verder', to:'kamAdelaars', fx:all(flag('leugenGezien'), licht(1)) }] },
  grotVal: { act:'II. De Bergkam der Winden', t:'Het water in de grot',
    p:'Elowen stapt de grot in en de vloer wordt water. Ze zakt weg tot haar schouders. De stem is nu vlak bij haar oor: "Geef me het zaadje uit je ring, en je woud komt terug. Ik beloof het."',
    c:[
      { l:'Elowen klemt haar hand om de ring', to:'grotRedding', fx:moed(1) },
      { l:'Elowen geeft het zaadje', to:'grotRedding', fx:all(flag('zaadWeg'), oog(1)) },
    ] },
  grotRedding: { act:'II. De Bergkam der Winden', t:'Aeron springt',
    p:s => `Aeron springt zonder nadenken het water in en sleurt Elowen eruit. Ze bibbert, doorweekt, maar levend. ${s.f.zaadWeg ? 'Pas buiten ziet ze het: haar ring is leeg. Ze zegt het tegen niemand.' : 'De ring zit nog om haar vinger. Het zaadje gloeit zacht.'}`,
    c:[{ l:'Verder over de kam', to:'kamAdelaars' }] },
  kamAdelaars: { act:'II. De Bergkam der Winden', t:'Het nest in de storm',
    p:'Boven op de kam steekt een storm op. Tussen de rotsen zit een nest van reusachtige adelaars, groter dan paarden. Ze krijsen en spreiden hun vleugels.',
    c:[
      { l:'Elara vraagt de adelaars om hulp', to:'kamLawine', req:s => !s.f.elaraThuis, need:'Elara moet mee zijn', fx:all(flag('adelaars'), licht(1)) },
      { l:'Aeron schiet een pijl in de lucht om ze af te leiden', to:'kamLawine' },
      { l:'Stil wachten tot de storm gaat liggen', to:'kamLawine', fx:moed(1) },
    ] },
  kamLawine: { act:'II. De Bergkam der Winden', t:'Steenslag',
    p:'Bij de afdaling komt de berg in beweging. Een rotsblok zo groot als een kar rolt recht op Maelis en Liora af.',
    c:[
      { l:'Roderik toont zijn ware kracht en houdt het blok tegen', to:'oever', fx:all(flag('roderikKracht'), moed(2)) },
      { l:'Iedereen springt opzij', to:'oever', fx:flag('aeronGewond') },
    ] },

  // HOOFDSTUK II-C: DE RIVIER
  rivier1: { act:'II. De Zwarte Rivier', t:'Een boot op zwart water',
    p:'Aan de oever ligt een oude boot, half verrot. Het water is zo zwart dat je de bodem niet ziet. Maelis en Elowen kijken elkaar aan. Diep water is hun grootste angst.',
    c:[
      { l:'Iedereen in de boot', to:'rivierMist', fx:all(moed(1), oog(1)) },
      { l:'Rowan zoekt een doorwaadbare plek langs de oever', to:'rivierWad' },
    ] },
  rivierWad: { act:'II. De Zwarte Rivier', t:'Het verdronken dorp',
    p:'Rowan vindt een ondiepe plek, waar ze kunnen oversteken. Het kost uren. Aan de overkant ligt een verdronken dorp. De huizen staan tot de vensters in het water. In het midden staat een oude smidse, het vuur al jaren dood.',
    c:[
      { l:'Roderik steekt het vuur van de smidse weer aan', to:'rivierDorp', fx:all(add('smidsvuur'), licht(1)) },
      { l:'Onder het water klinkt een hamer op een aambeeld. Roderik luistert', to:'hamerStem' },
      { l:'Niet stilstaan, verder', to:'rivierDorp' },
    ] },
  hamerStem: { act:'II. De Zwarte Rivier', t:'Word beter dan ik',
    p:'Diep onder het zwarte water slaat een hamer op een aambeeld, in het ritme van de smidse waar Roderik opgroeide. "Word beter dan ik," zegt een stem. Het is de stem van zijn vader. Maar zijn vader sprak nooit zo zacht, en nooit zo koud.',
    c:[
      { l:'Roderik slaat zijn eigen hamer op het oude aambeeld, harder dan het water', to:'rivierDorp', fx:all(add('smidsvuur'), licht(1), moed(1)) },
      { l:'Roderik loopt het water in, tot Aeron hem terugsleurt', to:'rivierDorp', fx:all(oog(2), flag('aeronGewond')) },
    ] },
  rivierMist: { act:'II. De Zwarte Rivier', t:'Handen uit het water',
    p:'Midden op de rivier stijgt mist op. Dan grijpen handen van water de rand van de boot. Het water lacht. De boot kantelt. Elowen gilt, Maelis klemt het boek tegen zich aan.',
    c:[
      { l:'Maelis spreekt een beschermrune', to:'rivierDorp', req:s => has(s,'runensteen'), need:'Runensteen', fx:moed(1) },
      { l:'Aeron zwaait met de gloeiende eikentak', to:'rivierDorp', req:s => has(s,'eikentak'), need:'Eikentak', fx:licht(1) },
      { l:'Elowen verbergt de boot in de schemering', to:'rivierDorp', fx:flag('stil') },
      { l:'Valerian rukt zijn ketting los', to:'storm', fx:s => { s.after = 'rivierDorp'; } },
      { l:'Liora laat de handen haar meenemen: daar roept haar moeder', to:'dauwkust', req:s => s.f.rivierLokt, need:'Liora antwoordde de stem in de put' },
    ] },
  rivierDorp: { act:'II. De Zwarte Rivier', t:'Een lied onder water',
    p:'Ze komen langs een verdronken dorp. Onder het water klinkt een kinderliedje, steeds hetzelfde couplet. Liora huilt zacht. "Hier woonden ze," zegt ze. "Voor de vloed." Roderik legt een hand op haar schouder. Niemand zegt iets tot het lied achter hen wegsterft.',
    c:[{ l:'Door naar het meer', to:'oever', fx:moed(1) }] },

  // DE STORM (gedeeld)
  storm: { act:'II. Onderweg', t:'De ketting breekt open',
    p:'Valerian rukt de ketting van zijn hals. Een storm van licht en wind blaast alles om hen heen uiteen. Maar de storm stopt niet. Zijn ogen gloeien wit, de bomen buigen, het water kookt. Hij hoort niemand meer.',
    c:[
      { l:'Elara legt haar handen op zijn borst', to:'stormStil', req:s => !s.f.elaraThuis, need:'Elara moet mee zijn', fx:licht(1) },
      { l:'Liora roept zijn naam, zoals hun moeder dat deed', to:'stormStil', req:s => has(s,'zeeglas'), need:'Zeeglas' },
      { l:'Niemand durft hem te naderen', to:'stormScheur' },
    ] },
  stormStil: { act:'II. Onderweg', t:'Stilte na de storm',
    p:'De wind gaat liggen. Valerian zakt op zijn knieën en hangt de ketting terug om zijn hals. "Dank je," fluistert hij. Zijn handen trillen nog. Om hen heen liggen de schimmen als plassen in het gras.',
    c:[{ l:'Verder', to:s => s.after }] },
  stormScheur: { act:'II. Onderweg', t:'Een barst in de steen',
    p:'Pas als hij uitgeput neervalt, gaat de storm liggen. Valerian hangt de ketting terug om, maar in de blauwe steen zit nu een barst. Hij zegt dat het niets is. Iedereen ziet dat hij liegt.',
    c:[{ l:'Verder', to:s => s.after, fx:flag('kettingScheur') }] },

  // HOOFDSTUK III: DE ZWARTE OEVER
  oever: { act:'III. De Zwarte Oever', t:'Aan de rand van het meer',
    p:s => `${s.f.kortsteWeg ? 'Dankzij de weg van de oude vrouw zijn ze er een dag eerder dan gedacht.' : 'Na dagen reizen zien ze het eindelijk.'} Voor hen ligt het zwarte meer, stil als glas, zo groot dat je de overkant niet ziet. Op de oever staan de ruïnes van een oude tempel. Rowan maakt een vuur en kookt. Dan, in het schemerlicht, staat er opeens iemand tussen de zuilen: een oude man in een grijze mantel.`,
    c:[
      { l:'Elowen rent naar hem toe: ze herkent de mantel', to:'nepMentor' },
      { l:'Liora waarschuwt: de mentor was de eik zelf, dit kan hem niet zijn', to:'ontmaskerd', req:s => s.f.leugenGezien || s.f.stemGelezen || has(s,'zeeglas'), need:'Zeeglas, of weten hoe de Vloedheer liegt' },
      { l:'Rowan sluipt in de schaduw om hem heen', to:'ontmaskerd', fx:moed(1) },
    ] },
  nepMentor: { act:'III. De Zwarte Oever', t:'Een vertrouwde stem',
    p:'"Elowen," zegt de man warm, precies zoals vroeger. "Wat ben je groot geworden. Geef mij de ring maar. Hier bij het water is hij niet veilig." Hij steekt zijn hand uit. Zijn vingers zijn nat.',
    c:[
      { l:'Elowen geeft hem de ring', to:'verraad', fx:all(flag('zaadWeg'), oog(1)) },
      { l:'Elowen aarzelt en kijkt naar Aeron', to:'ontmaskerd', fx:moed(1) },
    ] },
  verraad: { act:'III. De Zwarte Oever', t:'Verraad',
    p:'Zodra de ring in zijn hand ligt, lacht de man. Zijn mantel wordt water, zijn gezicht wordt water. Hij zakt weg in het meer en neemt de ring mee. Elowen staat er verstijfd bij. Aeron slaat zijn armen om haar heen. Valerian staart naar het water. "Dan halen we hem terug," zegt hij. Zijn stem klinkt anders dan anders.',
    c:[
      { l:'Valerian zweert dat hij de macht van de vloed zelf zal nemen', to:'aanbod', fx:flag('hebzucht') },
      { l:'"We halen hem samen terug." (Liora)', to:'aanbod', fx:moed(1) },
    ] },
  ontmaskerd: { act:'III. De Zwarte Oever', t:'Een lege mantel',
    p:'Als ze dichterbij komen, valt de grijze mantel slap op de grond. Er zit niemand in, alleen een plas zwart water. Daarin ligt een glanzende zwarte parel. Wie hem vasthoudt, voelt het water gehoorzamen.',
    c:[
      { l:'Valerian pakt de parel en stopt hem weg', to:'aanbod', fx:all(add('parel'), flag('hebzucht')) },
      { l:'Rowan gooit de parel ver het meer in', to:'aanbod', fx:moed(1) },
      { l:'Maelis bestudeert de parel met haar runensteen', to:'parelRunen', req:s => has(s,'runensteen'), need:'Runensteen' },
    ] },
  parelRunen: { act:'III. De Zwarte Oever', t:'Wat de parel verbergt',
    p:'In het binnenste van de parel ziet Maelis tekens draaien. Het zijn de letters van de ware naam, maar in stukjes. "Hij is te groot voor één mond," fluistert ze. "We moeten hem samen uitspreken. Allemaal tegelijk. Zoals onze eed." Daarna laat ze de parel in het meer zakken.',
    c:[{ l:'Naar het kamp', to:'aanbod', fx:all(flag('samenSpreken'), moed(1)) }] },
  aanbod: { act:'III. De Zwarte Oever', t:'Het aanbod',
    p:s => `Valerian kan niet slapen en loopt naar de waterkant. Het meer is spiegelglad. Daarin ziet hij zichzelf, met een kroon van water en ogen vol macht. "Breek je ketting," zegt de Vloedheer, met Valerians eigen stem. "Dan gehoorzaamt het water jou, en hoeft niemand van jullie ooit nog bang te zijn." ${has(s,'parel') ? 'De zwarte parel in zijn zak wordt ijskoud. ' : ''}De blauwe steen om zijn hals wordt warm.`,
    c:[
      { l:'"Nee. Ik heb een familie, geen macht nodig." (Valerian)', to:'nacht', fx:all(moed(1), flag('hebzucht', false)) },
      { l:'Elara pakt zijn hand en neemt hem mee terug naar het vuur', to:'nacht', req:s => !s.f.elaraThuis, need:'Elara moet mee zijn', fx:all(licht(1), flag('hebzucht', false)) },
      { l:'Valerian luistert, en zegt er niets over tegen de anderen', to:'nacht', fx:all(flag('hebzucht'), oog(1)) },
    ] },
  nacht: { act:'III. De Zwarte Oever', t:'De laatste nacht',
    p:'De laatste nacht voor het hart. Zoals altijd houdt de clan de wacht in de getijden van de dag. Wie bewaakt het kamp vannacht?',
    c:[
      { l:'Roderik, in de diepe nacht', to:'nachtRoderik' },
      { l:'Elowen en Rowan, in de schemering', to:'nachtSchemering' },
      { l:'Liora en Maelis, bij dageraad', to:'nachtDageraad' },
    ] },
  nachtRoderik: { act:'III. De Zwarte Oever', t:'Alleen in het donker',
    p:s => `Rond middernacht rijzen er schimmen op uit het meer. Roderik maakt niemand wakker. Hij staat op, pakt zijn hamer en houdt ze tegen, één voor één, tot de ochtend. ${s.f.roderikKracht ? 'Nu iedereen weet hoe sterk hij is, hoeft hij zich niet meer in te houden.' : 'Niemand heeft gezien hoe sterk hij werkelijk is.'} Bij het ontwaken vinden ze hem uitgeput, maar glimlachend.`,
    c:[{ l:'Naar het hart', to:'hartIngang', fx:moed(2) }] },
  nachtSchemering: { act:'III. De Zwarte Oever', t:'Twee schimmen',
    p:s => `Elowen en Rowan zitten zwijgend naast elkaar, onzichtbaar in het halfduister. Dan ziet Rowan iets: tussen de stenen van de tempel steekt een wortel uit de grond, met het teken van de eik. ${s.f.wortelpad || s.f.wortelpadGeheim ? '"Het Wortelpad," fluistert hij. "Het loopt helemaal tot hier."' : '"Een tunnel," fluistert hij. "Onder het meer door."'}`,
    c:[{ l:'Naar het hart', to:'hartIngang', fx:all(flag('wortelpad'), licht(1)) }] },
  nachtDageraad: { act:'III. De Zwarte Oever', t:'Het laatste visioen',
    p:'Bij het eerste licht kijkt Liora in de schaduwen, en Maelis legt haar runen. Ze zien hetzelfde: het hart van de vloed, een draaikolk rond een gezonken steen. En een stem die zegt: "Wat je meeneemt naar het hart, moet je daar achterlaten." Maelis schrijft het op. Liora huilt, maar zegt niet waarom.',
    c:[{ l:'Naar het hart', to:'hartIngang', fx:all(flag('visioen'), licht(1)) }] },

  // HOOFDSTUK IV: HET HART
  hartIngang: { act:'IV. Het Hart van de Vloed', t:'Hoe komen we er?',
    p:'Het meer ligt stil. Ergens in het midden draait het water langzaam rond. Daar is het hart. De vraag is hoe ze er komen.',
    c:[
      { l:'Met de oude boot over het water', to:'hartBoot' },
      { l:'Door het Wortelpad onder het meer', to:'hartWortel', req:s => s.f.wortelpad, need:'Het Wortelpad gevonden' },
      { l:'Op de rug van de adelaars', to:'hartLucht', req:s => s.f.adelaars, need:'De adelaars als vrienden' },
      { l:'Valerian splijt het water met zijn kracht', to:'hartSplijt' },
    ] },
  hartBoot: { act:'IV. Het Hart van de Vloed', t:'Armen van water',
    p:'Halverwege rijzen er armen van zwart water op rond de boot, hoger dan bomen. Ze buigen zich over hen heen.',
    c:[
      { l:'Roderik gooit het smidsvuur in het water', to:'hart', req:s => has(s,'smidsvuur'), need:'Smidsvuur', fx:licht(1) },
      { l:'Aeron schiet een pijl met de gloeiende eikentak', to:'hart', req:s => has(s,'eikentak'), need:'Eikentak', fx:licht(1) },
      { l:'Roeien, zo hard als ze kunnen', to:s => s.moed >= 4 + (s.oog >= 3 ? 1 : 0) ? 'hart' : 'verdwaald' },
    ] },
  hartWortel: { act:'IV. Het Hart van de Vloed', t:'Onder het meer',
    p:s => `Rowan leidt hen door de tunnel van wortels. Boven hun hoofd zien ze het zwarte water, als een plafond van glas. ${s.oog >= 3 ? 'Dan glijdt er een schaduw over het glas, zo groot als een huis. Het oog volgt hen. De Vloedheer heeft hen al te vaak gezien.' : 'Het is doodstil. De Vloedheer heeft niets gemerkt.'} Na een uur klimmen ze omhoog, recht in het hart.`,
    c:[{ l:'Het hart in', to:'hart', fx:s => { if (s.oog < 3) s.f.ongezien = true; } }] },
  hartLucht: { act:'IV. Het Hart van de Vloed', t:'Vleugels boven het water',
    p:'De adelaars dalen neer en dragen hen hoog boven het meer. Onder hen kolkt het water, maar het kan niet bij hen komen. Elara lacht in de wind. Aeron schreeuwt van plezier.',
    c:[{ l:'Landen in het hart', to:'hart', fx:licht(1) }] },
  hartSplijt: { act:'IV. Het Hart van de Vloed', t:'Een weg door het water',
    p:s => `Valerian heft zijn handen en het meer splijt in tweeën. Een pad van natte modder loopt recht naar het hart. ${s.f.kettingScheur ? 'De barst in zijn ketting kraakt verder.' : 'Zijn ketting gloeit fel blauw.'}`,
    c:[{ l:'Verder', to:s => (s.f.kettingScheur && s.f.elaraThuis) ? 'storm_einde' : 'hart', fx:flag('kettingScheur') }] },
  hart: { act:'IV. Het Hart van de Vloed', t:'Het oog van de vloed',
    p:s => `In het hart draait het water rond een gezonken steen. Dan opent zich in de diepte een oog, zo groot als een huis. ${s.oog >= 3 ? 'Het kijkt hen meteen aan. De Vloedheer wist dat ze kwamen.' : 'Het knippert, verbaasd. De Vloedheer had hen hier nog niet verwacht.'} ${s.f.zaadWeg ? 'Elowen voelt aan haar lege ring. Ze heeft niets meer om te planten.' : 'Elowen haalt het zaadje uit haar ring. Het gloeit als een sintel.'} Dit is het moment.`,
    c:[
      { l:'Elowen duikt de draaikolk in om de ring terug te halen', to:'ringTerug', req:s => s.f.zaadWeg && s.moed >= 5, need:'Moed 5 of meer' },
      { l:'Maelis spreekt de ware naam uit', to:'naam' },
      { l:'Valerian gebruikt de zwarte parel', to:'nieuweheer', req:s => has(s,'parel') && s.f.hebzucht, need:'Zwarte vloedparel, en naar het aanbod geluisterd' },
      { l:'Elara spreekt met het oerwezen', to:'vriend', req:s => !s.f.elaraThuis && s.licht >= 4, need:'Elara mee en licht 4 of meer' },
      { l:'Rowan plant het zaadje ongezien terwijl het wezen slaapt', to:'rowan', req:s => s.f.ongezien && !s.f.zaadWeg && !s.f.ruzie, need:'Ongezien via het Wortelpad, zaadje veilig, geen ruzie' },
      { l:'Roderik houdt het water tegen, zodat de rest kan vluchten', to:'roderik' },
    ] },
  ringTerug: { act:'IV. Het Hart van de Vloed', t:'In de draaikolk',
    p:'Elowen springt. Het zwarte water sleurt haar rond en rond, haar grootste angst om haar heen. Maar diep beneden glinstert iets. Haar hand sluit zich om de ring. Aeron en Roderik trekken haar aan een touw omhoog. Het zaadje gloeit weer.',
    c:[{ l:'Nu de naam', to:'naam', fx:flag('zaadWeg', false) }] },
  naam: { act:'IV. Het Hart van de Vloed', t:'De ware naam',
    p:s => `Maelis opent het boek. Haar handen trillen, haar stem trilt. Diep water om haar heen. Uit de draaikolk klinkt de stem van de Vloedheer: "Zwijg, runenlezer. Wie mijn naam spreekt, verdrinkt erin." ${s.f.samenSpreken ? 'Dan weet ze het weer: de naam is te groot voor één mond.' : 'Ze staat er helemaal alleen voor.'}`,
    c:[
      { l:'Iedereen spreekt de naam samen uit, als de eed', to:s => s.oog >= 4 && s.licht < 2 ? 'verzwolgen' : s.f.zaadWeg ? 'zonderzaad' : 'overwinning', req:s => s.f.samenSpreken, need:'Weten dat de naam samen moet' },
      { l:'Rowan pakt Maelis\' hand, en zij spreekt alleen', to:s => (s.moed >= 4 || has(s,'runensteen')) ? (s.f.zaadWeg ? 'zonderzaad' : 'woud') : s.oog >= 3 ? 'verzwolgen' : 'stilte' },
      { l:'Maelis zwijgt', to:s => s.oog >= 3 ? 'verzwolgen' : 'stilte' },
    ] },

  // EINDES
  overwinning: { end:'overwinning', t:'De Grote Overwinning',
    p:s => `Acht stemmen tegelijk. De naam rolt over het meer als donder. De Vloedheer sluit zijn oog en zakt, gebonden, terug in een eeuwige slaap. Elowen plant het zaadje in de modder. Een scheut, een stam, een woud. ${s.f.herinnering ? 'Elowen kijkt rond en herkent haar eigen woud niet meer, want die herinnering gaf ze weg. Aeron vertelt haar hoe het was. Ze leert het opnieuw kennen.' : 'Elowen herkent elke boom. Ze is thuis.'} Waar het zwarte meer lag, zingen de bomen weer. Van dageraad tot diepe nacht: de Getijdenwacht heeft gewonnen.` },
  woud: { end:'woud', t:'Het woud zingt, Maelis zwijgt',
    p:'Maelis spreekt de naam, helder en luid, helemaal alleen. Het oerwezen sluit zijn oog. Elowen plant het zaadje en het woud groeit terug. Maar de naam was te groot voor één stem. Na die dag kan Maelis nooit meer praten. Ze schrijft, ze lacht, ze leest. En als het stil is in het nieuwe woud, fluistert Rowan de verhalen voor haar voor.' },
  stilte: { end:'stilte', t:'Een half ontwaakt kwaad',
    p:'De naam blijft in haar keel steken. Het oog in de diepte gaat helemaal open. Het meer begint te stijgen. Valerian roept de clan terug, en ze vluchten naar Eikenhart. Niemand is verloren, maar de Vloedheer weet nu wie ze zijn. De volgende tocht wordt zwaarder.' },
  nieuweheer: { end:'nieuweheer', t:'De nieuwe Vloedheer',
    p:'Valerian houdt de parel omhoog. Het water gehoorzaamt. Het oerwezen buigt voor hem. "Zie je wel," zegt hij zacht. "Nu kan niemand ons meer iets doen." Maar zijn ogen zijn zwart geworden, net als het water. De vloed is niet verslagen. Hij heeft alleen een nieuwe heer. En die heer is hun eigen broer.' },
  vriend: { end:'vriend', t:'Vrede met het oerwezen',
    p:'Elara loopt het water in tot haar middel en legt haar handen op het oog. Ze praat zoals ze met de vossen en vogels praat. Het oerwezen is niet kwaad. Het is eenzaam, al duizenden jaren alleen in het donker. Het water wordt stil en helder. Waar het meer lag, ontstaat een meer vol vissen en riet. Het oerwezen slaapt, en zo nu en dan komt Elara het een verhaal vertellen. Het geheime einde.' },
  roderik: { end:'roderik', t:'De laatste wacht van Roderik',
    p:'"Gaan," zegt Roderik. Hij plant zijn voeten in de modder en houdt met zijn hamer het water tegen dat op hen afkomt. Hij is sterker dan iemand ooit wist. De anderen ontkomen. Roderik niet. Elk jaar, in de diepste nacht, houdt de clan een uur de wacht aan de oever. Voor hem. En soms, als het heel stil is, hoor je in de verte een hamer op een aambeeld.' },
  storm_einde: { end:'storm', t:'De prijs van kracht',
    p:'De ketting breekt in tweeën. Valerians storm raast over het meer en breekt het zwarte water in duizend stukken. Zonder Elara is er niemand die hem kan stillen. De vloed is verslagen. Maar als de wind gaat liggen, is Valerian verdwenen. Alleen de twee helften van zijn ketting liggen nog in de modder. Liora bewaart ze. Ze weet zeker dat hij terugkomt.' },
  verdwaald: { end:'verdwaald', t:'Verdwaald in de mist',
    p:'Ze roeien en roeien, maar de armen van water zijn te sterk. De boot draait rond tot niemand meer weet waar het hart is en waar de oever. Uiteindelijk spoelen ze aan op een onbekend strand, uitgeput maar levend, dagen van huis. Het hart van de vloed klopt nog steeds. Misschien hadden ze meer moed moeten verzamelen.' },
  zonderzaad: { end:'zonderzaad', t:'Gebonden, maar zonder woud',
    p:'De naam bindt het oerwezen, en het meer wordt stil. Maar er is geen zaadje om te planten. Waar het woud had moeten groeien, ligt alleen kale modder. Elowen knielt neer en huilt om het woud dat ze voor een leugen weggaf. Valerian legt een hand op haar schouder. "Dan planten we het zelf," zegt hij. "Boom voor boom." Het zal honderd jaar duren.' },
  verzwolgen: { end:'verzwolgen', t:'De Vloedheer wint',
    p:'Het oog gaat helemaal open. De Vloedheer heeft lang genoeg geluisterd en kent al hun angsten. Het meer staat op als een muur en rolt over het land, sneller dan ze kunnen rennen. Ze halen Eikenhart nog net, en zien vanaf de heuvel hoe het zwarte water de oude eik bereikt. Het licht in de takken dooft. Het laatste woud zwijgt. De Vloedheer heeft gewonnen. Maar in Aerons hand ligt een eikel die nog zacht nagloeit. Zolang er iemand de wacht houdt, is het niet voorbij.' },
  riet: { end:'riet', t:'Een stem in het riet',
    p:'Rowan loopt verder. Het water staat tot zijn borst, tot zijn kin. "Welkom thuis," zegt de stem. Dan is het stil. De clan zoekt de hele nacht. Bij dageraad horen ze hem: een nieuwe stem in het riet, die zachtjes hun namen roept. Zonder hun verkenner vinden ze de weg niet meer en keren ze terug naar Eikenhart. De Vloedheer heeft er één. Elke avond kookt Aeron nu de soep, en zet hij een kom extra aan de rand van het moeras.' },
  dauwkust: { end:'dauwkust', t:'Liora gaat naar huis',
    p:'Liora laat zich meetrekken, het zwarte water in. Even hoort ze haar moeder lachen, vlak naast haar. Dan sluit het water zich. Aeron en Valerian duiken haar achterna, keer op keer, tot Elowen hen terugsleurt. Zonder Liora ziet niemand nog de weg in de schaduwen. De tocht is voorbij voordat hij echt begon. De Vloedheer wint deze keer. Maar haar broers hebben onder de oude eik gezworen dat ze haar terughalen.' },
  rowan: { end:'rowan', t:'Het stille pad',
    p:'Terwijl het oog nog half gesloten is, glipt Rowan in de schaduw over de stenen. Niemand ziet hem, zelfs het oerwezen niet. Hij drukt het zaadje in de modder van het hart. Wortels schieten omlaag en wikkelen zich om het slapende wezen, zacht als een deken. Het wordt nooit meer wakker. Geen gevecht, geen naam, geen held. Alleen een woudloper die de weg wist. Aeron geeft eindelijk toe: Rowan is de beste verkenner.' },
};

// Motor
const advEl = document.getElementById('game');
const KEY = 'getijden-eindes';
let st, step;
function found() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } }
function saveFound(id) { const f = found(); if (!f.includes(id)) { f.push(id); try { localStorage.setItem(KEY, JSON.stringify(f)); } catch {} } }
function newGame() { st = { items:[], moed:0, licht:0, oog:0, f:{}, after:null }; step = 0; go('start'); }
const val = (v) => typeof v === 'function' ? v(st) : v;
const dots = (n, max) => '●'.repeat(Math.min(n, max)) + '○'.repeat(Math.max(0, max - n));

function go(key) {
  const n = A[key]; step++;
  if (n.end) saveFound(n.end);
  const f = found();
  const status = `<div class="advstat">
      <span><b>Moed</b> ${dots(st.moed, 8)}</span><span><b>Licht</b> ${dots(st.licht, 6)}</span>${st.oog ? `<span class="bad"><b>Oog van de Vloedheer</b> ${dots(st.oog, 4)}</span>` : ''}
      <span><b>Bij je:</b> ${st.items.length ? st.items.map(i => ITEMS[i]).join(', ') : 'niets'}</span>
      ${st.f.elaraThuis ? '<span>Elara is in Eikenhart gebleven</span>' : ''}${st.f.zaadWeg ? '<span class="bad">Het zaadje is weg</span>' : ''}${st.f.kettingScheur ? '<span class="bad">Valerians ketting is gebarsten</span>' : ''}
    </div>`;
  let html = `<div class="advhead"><span>${n.end ? 'Einde' : n.act}</span><span>Stap ${step} · Eindes gevonden: ${f.length}/${Object.keys(ENDINGS).length}</span></div>
    ${n.end ? '' : status}
    <div class="page"><h4>${n.t}</h4><p>${val(n.p)}</p></div>`;
  if (n.end) {
    html += `<p class="gend">Einde ${Object.keys(ENDINGS).indexOf(n.end) + 1} van ${Object.keys(ENDINGS).length}: ${ENDINGS[n.end]}</p>
      <div class="endgrid">${Object.entries(ENDINGS).map(([id, name]) => `<span class="${f.includes(id) ? 'got' : ''}">${f.includes(id) ? name : '???'}</span>`).join('')}</div>
      <div class="cardbtns"><button class="btn" data-adv="new">Opnieuw spelen</button></div>`;
  } else {
    html += `<div class="choices">${n.c.map((c, i) => {
      const ok = !c.req || c.req(st);
      return `<button class="btn${ok ? '' : ' locked'}" data-adv="${i}" ${ok ? '' : 'disabled'}>${ok ? '' : '🔒 '}${c.l}${ok ? '' : `<small>Nodig: ${c.need}</small>`}</button>`;
    }).join('')}</div>`;
  }
  advEl.innerHTML = html;
  advEl.dataset.node = key;
}
advEl.addEventListener('click', e => {
  const b = e.target.closest('[data-adv]'); if (!b || b.disabled) return;
  if (b.dataset.adv === 'new') newGame();
  else {
    const c = A[advEl.dataset.node].c[+b.dataset.adv];
    if (c.fx) c.fx(st);
    go(val(c.to));
  }
  advEl.scrollIntoView({ block:'start', behavior:'smooth' });
});
newGame();
