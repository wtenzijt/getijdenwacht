// Verhaalboek per personage, stappenplannen en de interactieve kaart.
const CH = {
  lotte: { naam:'Elowen Schemerblad', wie:'Lotte', acc:'#5b3a6e', img:'img/lotte.jpg',
    pages:[
      ['Het verzonken woud', 'Elowen groeide op in een woud dat zo oud was dat de bomen namen hadden. In één nacht steeg het zwarte water. Ze herinnert zich alleen de kou, en een hand die haar eruit trok.'],
      ['De vreemde mentor', 'De man in de grijze mantel leerde haar kruiden mengen, drankjes brouwen en zo stil worden dat de schemering haar opslokte. Het kleine meisje van de kust dat hij ook had gered, werd haar zus: Liora.'],
      ['De ring', 'Voor hij verdween, gaf hij haar een ring met een zaadje van haar verloren woud. "Bewaar het tot het moment dat het water moet wijken." Ze draagt hem elke dag.'],
      ['De woudwachter', 'Aan de rand van Eikenhart zag een luide woudwachter haar elke avond verdwijnen. Hij bleef zoeken, tot zij zich liet vinden. Haar zwakte: ze vertrouwt mensen te snel. Dat kan haar nog duur komen te staan.'],
    ],
    steps:[
      ['Basis', 'Zoek een lange jurk in bosgroen of paars, het liefst fluweel met chiffon mouwen. Tweedehands op Vinted of Marktplaats, zoek op "fluwelen maxi jurk".'],
      ['Korset en riem', 'Koop een bruin leren onderborstkorset en een riem met kleine tasjes. Laat de jurk en het korset passend maken door iemand die kan naaien.'],
      ['Diadeem', 'Koop een eenvoudige diadeem met blaadjes. Verf hem met acrylverf antiek brons: eerst donkerbruin, dan met een droog kwastje goud erover.'],
      ['Boog', 'Neem een korte recurve of kinderboog als basis. Schuur hem licht, verf hem paars, schilder bladeren erop en wikkel de greep in bruin suèdekoord.'],
      ['Proefdag', 'Oefen een keer thuis met puntoren, huidlijm en make-up: gouden en bronzen runen bij de slapen. Eerst lenzen in, verf weg van de ogen.'],
      ['Op de dag', 'Volgorde: lenzen, make-up, oren, jurk, korset, riem, diadeem, boog en koker. Laarzen met bruine suède repen. Neem huidlijm mee in een tasje.'],
    ]},
  chrystel: { naam:'Liora Dauwkust', wie:'Chrystel', acc:'#b8642a', img:'img/chrystel.jpg',
    pages:[
      ['De Dauwkust', 'Liora werd geboren waar het woud de zee raakt. Elke ochtend werd ze wakker voor de zonsopgang, en haar moeder leerde haar de sterren.'],
      ['De vloed', 'Het zwarte tij nam de kust. Haar moeder werd meegesleurd en is nooit gevonden. De mentor vond haar op een rots, met een scherf zeeglas in haar hand. Die scherf werd haar amulet.'],
      ['Schaduwen', 'Ze ontdekte dat ze de toekomst kon zien in schaduwen. Sindsdien is ze bang voor het donker, want wat ze daar ziet is niet altijd mooi.'],
      ['De stem', 'In een visioen hoorde ze een luide stem lachen. In Eikenhart hoorde ze diezelfde stem: Aeron, haar broer. En in de schaduw stond nog een derde gezicht.'],
    ],
    steps:[
      ['Basis', 'Een linnen tuniek of jurk in mosgroen. Tweedehands of bij een LARP-winkel.'],
      ['Dageraadlaag', 'Een laag chiffon in roest en oranje eroverheen. Knip de zoom onregelmatig en laat hem rafelen voor de wilde look.'],
      ['Leer', 'Een leren riem met tasjes en leren onderarmbeschermers.'],
      ['Diadeem en amulet', 'Verf een eenvoudige diadeem goud en lijm er een stukje zeeglas op. Koop een hanger met zeeglas of een kristal als amulet.'],
      ['Boog', 'Korte recurve of kinderboog, goud geverfd met zonnestralen, greep in leer.'],
      ['Op de dag', 'Volgorde: make-up (roest en goud, gouden sproetjes), nep-tattoos, oren, kleding, riem, haar met vlechtjes, schelpjes en gouden draad, diadeem, boog.'],
    ]},
  william: { naam:'Aeron Eikenschild', wie:'William', acc:'#2e5e3a', img:'img/william.jpg',
    pages:[
      ['Het gilde', 'Aeron groeide op tussen de woudwachters van Eikenhart. Hij was de luidste leerling, en de beste schutter.'],
      ['De verboden magie', 'Als hij zijn hand op een boom legt, fluistert die terug. Het gilde verbiedt magie aan krijgers, dus houdt hij het geheim. Alleen Elowen weet het.'],
      ['De schim in de schemering', 'Elke avond zag hij een elf aan de rand van het woud verdwijnen. Zijn nieuwsgierigheid won het: hij zocht net zo lang tot hij haar vond.'],
      ['Broeders en rivalen', 'Roderik is zijn wapenbroeder, met Rowan wedt hij wie de beste verkenner is. Hij vond een zus terug en een broer die hij nooit had gekend. Wat er met hun moeder gebeurde, weet niemand. Verloren heeft hij nog niets... denkt hij.'],
    ],
    steps:[
      ['Basis', 'Een bosgroene tuniek tot halverwege de dij, donkere broek en bruine laarzen.'],
      ['Maliën', 'Koop een maliënkraag of korte nepmaliënkolder, of brei er een met stug grijs garen en dep er zilververf op.'],
      ['Foam-pantser', 'Maak schouderstukken en onderarmbeschermers van EVA-foam: patroon, snijden, verwarmen, sealen, zilver verven en een zwarte wash in de naden.'],
      ['Mantel', 'Een mosgroene wollen mantel met kap. Verweer de rand met thee of koffie en wat schuurpapier. Vastzetten met een eikenbladspeld.'],
      ['Wapens', 'Een langere boog in zilver met eikenbladeren, plus een LARP-zwaard van latex.'],
      ['Op de dag', 'Volgorde: kleding, maliën, pantser, riem, pruik met vlechten, oren erin onder de pruik, wat bruine schaduw, mantel, wapens.'],
    ]},
  rick: { naam:'Roderik Nachthamer', wie:'Rick', acc:'#7a2e1f', img:'img/rick.jpg',
    pages:[
      ['De smidse', 'Roderik groeide op in de heuvels als zoon van een smid. "Word beter dan ik," zei zijn vader. De hamer smeedde hij zelf voor zijn zoon.'],
      ['Het mes uit verre landen', 'Het kleine mes aan zijn riem is het enige wat zijn vader niet zelf maakte. Een vreemdeling in een grijze mantel gaf het zijn vader ooit, als dank voor een zwaard.'],
      ['Het zwarte water', 'Toen de vloed de heuvels bereikte, volgde Roderik het zwarte water ongezien door de nacht, tot aan Eikenhart. In zijn dorp woonde ooit een jongen die Valerian heette. Hij wist nog niet dat hij hem terug zou zien.'],
      ['De nachtwacht', 'De elfen vertrouwden geen mens, dus hield hij nacht na nacht alleen de wacht, tot Aeron naast hem kwam staan. Hij laat minder zien dan hij kan.'],
    ],
    steps:[
      ['Gambeson', 'Koop een bordeauxrode gambeson (gewatteerde wapenrok) bij een LARP-winkel of tweedehands.'],
      ['Maliën', 'Een nepmaliënkolder of maliënkraag over de gambeson.'],
      ['Pantser', 'Schouders en onderarmen van zwart leer of foam met gouden randen. Iemand die het kan, maakt het van foam.'],
      ['Riem', 'Een brede zwarte riem met gouden gesp, tasjes en een gouden hamer- of aambeeldsymbool.'],
      ['Wapens', 'Een LARP-strijdhamer van latex en een latex dolk in een leren schede. Het echte mes blijft thuis.'],
      ['Op de dag', 'Volgorde: zwarte broek en laarzen, gambeson, maliën, pantser, riem, wat schaduw en vuil, nepletterlitteken, hamer.'],
    ]},
  thirsa: { naam:'Maelis Zilverwilg', wie:'Thirsa', acc:'#6f7f86', img:'img/thirsa.jpg',
    pages:[
      ['Het Runengilde', 'Maelis groeide op tussen rollen perkament. Ze kon runen lezen voordat ze kon praten.'],
      ['Het boek', 'Diep in het archief vond ze een boek dat niemand kon lezen. Zij wel. Ze heeft het sindsdien nooit meer weggelegd.'],
      ['De ware naam', 'In het boek staat wie de Vloedheer echt is: een verdronken oerwezen. En zijn ware naam. Uitspreken kan het binden, of juist helemaal wekken.'],
      ['Soep op het kruispunt', 'Op een kruispunt kookte een stille woudloper soep voor haar: Rowan. Samen volgden ze het boek naar Eikenhart. Maar als het moment komt, durft ze dan?'],
    ],
    steps:[
      ['Jurk', 'Een lange mosgroene chiffon jurk met wijde mouwen. Zoek tweedehands op "chiffon maxi jurk".'],
      ['Sjaal en riem', 'Een lichte zilvergrijze chiffon sjaal over de schouders en een smalle zilveren riem of koord.'],
      ['Het boek', 'Koop een oud boek bij de kringloop. Verf de kaft donker en schilder er zilveren runen op. Draag het aan een leren riempje.'],
      ['Boog', 'Een slanke langere boog, lichtgrijs geverfd met zilveren runen en een grijze suède greep.'],
      ['Proefdag', 'Oefen thuis met de puntoren en huidlijm. Doe eerst een huidtest.'],
      ['Op de dag', 'Volgorde: zilveren highlight en kleine runen bij de slaap, oren, jurk, sjaal, riem, dunne vlechtjes, boek, boog. Comfortabele laarsjes.'],
    ]},
  vincent: { naam:'Valerian Morgenster', wie:'Vincent', acc:'#1d3a6e', img:'img/vincent.jpg',
    pages:[
      ['Een warm huis', 'Valerian groeide op bij een liefdevol gezin in de heuvels. Hij wist niet dat ze niet zijn echte ouders waren.'],
      ['De ketting', 'Om zijn hals hangt een ketting die de mentor aan zijn echte moeder gaf, toen ze hem liet gaan. Als hij boos wordt, gloeit de blauwe steen. De ketting houdt zijn kracht in toom.'],
      ['De dag dat het brak', 'Op een dag brak zijn kracht door de ketting heen. Iedereen vluchtte, behalve één fee: Elara. Haar licht kalmeerde de storm.'],
      ['Thuis', 'In Eikenhart herkende Liora zijn gezicht uit haar visioen. Hij vond een broer, een zus en een thuis, en werd de leider van de clan. Maar hij wil altijd meer.'],
    ],
    steps:[
      ['Basis', 'Een ivoorwit hemd met wijde mouwen, donkerbruine broek en bruine laarzen.'],
      ['De koninklijke jas', 'Een lange diepblauwe fluwelen mantel of jas. Tweedehands of bij een LARP-winkel.'],
      ['Leer en pantser', 'Een brede bruine riem, leren onderarmbeschermers en één schouderstuk van foam, zelf zilver of goud verven.'],
      ['Sieraden', 'Een ketting met een grote blauwe steen (zijn belangrijkste onderdeel) en een paar ringen.'],
      ['Zwaard', 'Een LARP-zwaard van latex, geen metaal.'],
      ['Op de dag', 'Volgorde: nep-tattoos op handen, pols en nek, kleding, riem, pantser, jas, ketting en ringen, zwaard. Bril gewoon op.'],
    ]},
  ilse: { naam:'Elara Bloesemlicht', wie:'Ilse', acc:'#9a7a2a', img:'img/ilse.jpg',
    pages:[
      ['Tussen de dieren', 'Elara groeide op in een vossenhol in de heuvels. Herten, vossen en vogels waren haar eerste familie.'],
      ['De vogels spreken', 'De vogels vertelden haar als eerste in de heuvels over het zwarte water. Nu zijn ze de boodschappers van de clan.'],
      ['Het licht', 'Ze vond Valerian op zijn slechtste moment, toen zijn kracht losbrak. Ze legde haar handen op zijn borst, en haar licht maakte hem stil.'],
      ['De genezer', 'Ze houdt wacht in de middag naast Aeron: hij beschermt, zij heelt. Ze ziet het goede in iedereen, soms meer dan goed voor haar is.'],
    ],
    steps:[
      ['Jurk', 'Een lange mosgroene chiffon jurk met gouden details. Tweedehands of een galajurk, zoek op "chiffon maxi jurk".'],
      ['Sjerp', 'Een bordeauxrood lint of sjerp om de taille.'],
      ['Bloemenkroon', 'Een gouden diadeem met kunstbloemen, blaadjes en veertjes in bordeaux en goud. Vastmaken met ijzerdraad of een lijmpistool.'],
      ['Staf', 'Een tak uit het bos: glad schuren, goud verven, klimop, bloemen en lint eromheen, kristal bovenop. Licht en zonder scherpe punten.'],
      ['Proefdag', 'Oefen de make-up: gouden glitter, gouden sproetjes en geschilderde bloemen bij de slapen. Test de huidlijm voor de oren.'],
      ['Op de dag', 'Volgorde: make-up, oren, jurk, sjerp, haar met vlechtjes en bloemen, kroon, kruidenbuideltje, staf. Gouden ballerina\'s of sandalen.'],
    ]},
  lennart: { naam:'Rowan Schaduwpad', wie:'Lennart', acc:'#3b3a2a', img:'img/lennart.jpg',
    pages:[
      ['Gevonden', 'Rowan werd als baby gevonden in het bos aan de rand van de heuvels, met alleen een houten speld met een eik, een zon en een maan.'],
      ['De houthakkers', 'Een arm maar warm houthakkersgezin voedde hem op, tot de vloed hun huis nam. Sindsdien zwerft hij, op zoek naar een thuis.'],
      ['Soep op het kruispunt', 'Op een kruispunt kookte hij soep voor een vreemde elf met een boek: Maelis. Ze reisden samen verder, naar Eikenhart.'],
      ['De speld', 'Het wapen van de clan bleek precies gelijk aan zijn speld, die veel ouder is. Hij sluipt nog steeds weg om nieuwe paden te ontdekken, en daagt Aeron uit wie de beste verkenner is.'],
    ],
    steps:[
      ['Basis', 'Een linnen tuniek in mosgroen of zwart, bruine of zwarte broek en laarzen.'],
      ['Leer', 'Een bruin leren vest of jerkin en een riem vol tasjes, met een houten lepel en kruidenzakjes.'],
      ['Foam-pantser', 'Onderarmbeschermers en een schouderstuk van EVA-foam met een bladmotief, geverfd als oud leer.'],
      ['Camouflage', 'Kunstbladeren en takjes op de schouders en de riem. Optioneel een korte mosgroene kap.'],
      ['De speld', 'Een houten schijfje uit de hobbywinkel met het clanwapen erop geschilderd.'],
      ['Op de dag', 'Volgorde: camouflagemake-up (bruin en groen), kleding, vest, pantser, riem, bladeren, speld, twee latex dolken op de rug.'],
    ]},
};

// Kaartlocaties: wie komt waar vandaan
const PLACES = {
  eikenhart: { t:'Eikenhart', p:'Het laatste woud dat nog zingt, met in het hart de oude eik. Hier staat het gilde van de woudwachters, en hier woont de clan nu.', who:['william'] },
  verzonken: { t:'Het Verzonken Woud', p:'Ooit een woud zo oud dat de bomen namen hadden. Nu een zwart, stil meer.', who:['lotte'] },
  kust: { t:'De Dauwkust', p:'Waar het woud de zee raakte. Door het zwarte tij verdwenen.', who:['chrystel'] },
  heuvels: { t:'De Glooiende Heuvels', p:'Smidsen, houthakkers, een warm gezin en een vossenhol. Vier leden van de clan komen hier vandaan.', who:['rick','vincent','ilse','lennart'] },
  gilde: { t:'Het Runengilde', p:'Torens vol perkament en vergeten kennis. Hier vond Maelis het boek.', who:['thirsa'] },
  hart: { t:'Het Hart van de Vloed', p:'Diep onder het zwarte water slaapt het oerwezen. Hier moet het zaadje geplant worden. Het doel van de eerste tocht.', who:[] },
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
    body = `<div class="page" key="${page}"><div class="pnum">${page + 1} / ${c.pages.length}</div><h4>${esc(t)}</h4><p>${esc(p)}</p></div>
      <div class="bnav"><button class="btn ghost" data-act="prev" ${page ? '' : 'disabled'}>Vorige</button><button class="btn" data-act="next">${page < c.pages.length - 1 ? 'Volgende' : 'Naar het stappenplan'}</button></div>`;
  } else {
    body = `<ol class="steps">${c.steps.map(([t, p]) => `<li><b>${esc(t)}:</b> ${esc(p)}</li>`).join('')}</ol>
      <p style="font-size:15px;color:var(--muted)">Afvinken kan in de boodschappenlijst op de kaart van ${esc(c.wie)}. Wapens altijd latex of rubber, nooit metaal.</p>`;
  }
  dlg.querySelector('.bookin').innerHTML = `
    <button class="close" data-act="close" aria-label="Sluiten">×</button>
    ${portrait(c)}
    <div class="who">${esc(c.wie)}</div><h3 style="color:${c.acc}">${esc(c.naam)}</h3>
    <button class="btn ghost sharebtn" data-card="${cur}">Deelkaart opslaan</button>
    <div class="tabs" role="tablist"><button role="tab" aria-selected="${tab === 'verhaal'}" data-tab="verhaal">Verhaal</button><button role="tab" aria-selected="${tab === 'stappen'}" data-tab="stappen">Zo maak je het</button></div>
    ${body}`;
}

function openBook(id, t = 'verhaal') {
  cur = id; page = 0; tab = t; renderBook();
  if (!dlg.open) dlg.showModal();
}

dlg.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tab) { tab = b.dataset.tab; page = 0; renderBook(); }
  else if (b.dataset.act === 'close') dlg.close();
  else if (b.dataset.act === 'prev') { page--; renderBook(); }
  else if (b.dataset.act === 'next') { if (page < CH[cur].pages.length - 1) page++; else tab = 'stappen'; renderBook(); }
});

// Knoppen en portretten op de personagekaarten
document.querySelectorAll('.check').forEach(ul => {
  const id = ul.dataset.who, card = ul.closest('.char'), c = CH[id];
  if (!c) return;
  const img = new Image();
  img.onload = () => { const s = card.querySelector('.sigil'); s.style.backgroundImage = `url(${c.img})`; s.classList.add('photo'); s.textContent = ''; };
  img.src = c.img;
  const btn = document.createElement('div');
  btn.className = 'cardbtns';
  btn.innerHTML = `<button class="btn" data-open="${id}">Lees het verhaal</button><button class="btn ghost" data-open="${id}" data-t="stappen">Zo maak je het</button>`;
  card.querySelector('.tag').after(btn);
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
  info.innerHTML = `<h3>${esc(pl.t)}</h3><p>${esc(pl.p)}</p>${pl.who.length ? '<div class="cardbtns">' + pl.who.map(id => `<button class="btn" data-open="${id}" style="background:${CH[id].acc}">${esc(CH[id].naam.split(' ')[0])} (${esc(CH[id].wie)})</button>`).join('') + '</div>' : '<p><i>Hier eindigt het verhaal... of begint het.</i></p>'}`;
}
document.querySelectorAll('.place').forEach(g => {
  g.addEventListener('click', () => showPlace(g.dataset.place));
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPlace(g.dataset.place); } });
});
