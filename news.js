// Wat is er nieuw: wie terugkomt, ziet de updates sinds zijn vorige bezoek.
// Nieuwe update? Zet hem bovenaan, met een hoger id.
const NEWS = [
  { id:41, datum:'1 jan', tekst:'Aeron en Elowen blijven ruziën over wie er die eerste schemering als eerste terugkwam. Een van hen geeft altijd toe, alleen nooit dezelfde.', link:'#verhaal' },
  { id:40, datum:'31 dec', tekst:'Er brandt elke avond een kaarsje naast Liora\'s bed. Niemand weet wie hem aansteekt, behalve Elowen.', link:'#personages' },
  { id:39, datum:'29 dec', tekst:'Valerians ketting klopt \'s nachts als een tweede hartslag. Elara hoort het, en hij trekt zijn arm niet weg.', link:'#verhaal' },
  { id:38, datum:'27 dec', tekst:'In het boek van Maelis duikt \'s ochtends soms een nieuwe rune op, steeds naast de naam. Rowan legt er zwijgend een steen op.', link:'#verhaal' },
  { id:37, datum:'25 dec', tekst:'Elara\'s vogels keren om voor het zwarte water. Eén grijs musje niet, en het kijkt naar Valerian alsof het iets weet.', link:'#verhaal' },
  { id:36, datum:'23 dec', tekst:'Na de eed onder de eik viel het water in de verte even stil. Liora zweert dat het meefluisterde, een tel te laat.', link:'#verhaal' },
  { id:35, datum:'21 dec', tekst:'Bij het vuur blijft altijd één stoel vrij naast Valerian. Niemand vraagt wie hem daar neerzet.', link:'#personages' },
  { id:34, datum:'19 dec', tekst:'Eikenhart zwijgt als Aeron langskomt. Pas als hij weg is, ritselen de bladeren weer, alsof iemand opgelucht is. Of juist niet.', link:'#verhaal' },
  { id:33, datum:'17 dec', tekst:'Rowan draait zijn houten speld om in zijn vingers als het regent. Iemand kijkt net niet te lang.', link:'#personages' },
  { id:32, datum:'15 dec', tekst:'Het boek van Maelis is soms vochtig als ze wakker wordt. Ze weet zeker dat ze het droog heeft dichtgedaan.', link:'#personages' },
  { id:31, datum:'13 dec', tekst:'Elowens ring wordt soms warm, vooral in de buurt van een bepaalde woudwachter. Het zaadje lijkt het zelf al te weten.', link:'#personages' },
  { id:30, datum:'11 dec', tekst:'Roderik slijpt zijn mes nooit en toch blijft het scherp. Alleen bij water wordt het heft ijskoud.', link:'#verhaal' },
  { id:29, datum:'9 dec', tekst:'Chrystel heeft haar pruik, jurk, riem, diadeem en schoenen binnen. Haar kostuum van Liora groeit verder.', link:'#personages' },
  { id:28, datum:'9 dec', tekst:'De bomen waarschuwen Aeron voor het water. Eentje houdt zijn hand net iets langer vast dan nodig is.', link:'#personages' },
  { id:27, datum:'7 dec', tekst:'Chrystel heeft haar amulet, oren en armsieraad binnen. Haar kostuum van Liora groeit verder.', link:'#personages' },
  { id:26, datum:'7 dec', tekst:'Het water roept Liora bij een koosnaam die alleen haar moeder kende. Er is iemand die niet wegloopt als ze stil wordt.', link:'#personages' },
  { id:25, datum:'5 dec', tekst:'Valerian blijft \'s nachts als laatste bij het vuur zitten. Iemand zet zwijgend iets warms naast hem neer.', link:'#personages' },
  { id:24, datum:'3 dec', tekst:'Bij de kookplek van de clan staat soms een kom die niemand heeft neergezet. Rowan vraagt er niet naar.', link:'#verhaal' },
  { id:23, datum:'1 dec', tekst:'William zijn mantel, broek en riem zijn binnen. Zijn kostuum van Aeron groeit verder.', link:'#personages' },
  { id:22, datum:'1 dec', tekst:'Bij het vuur in Eikenhart zitten drie vreemden met dezelfde ogen. Een stuk brood zegt meer dan een heel verhaal.', link:'#verhaal' },
  { id:21, datum:'29 nov', tekst:'William zijn tuniek is binnen en past. Zijn kostuum van Aeron is weer een stap verder.', link:'#personages' },
  { id:20, datum:'29 nov', tekst:'In Maelis\' dromen wordt het diepe water soms warm. Wie er dan fluistert, weet ze nog niet.', link:'#personages' },
  { id:19, datum:'28 nov', tekst:'Album 1 speelt nu door naar album 2, en elk album speelt alle nummers achter elkaar af.', link:'#album' },
  { id:18, datum:'28 nov', tekst:'Nieuw in de personages: het eik-zon-maan-teken op de ring, het mes, de speld en de ketting, Oranthir, en een geheim over Rowans afkomst.', link:'#personages' },
  { id:17, datum:'27 nov', tekst:'Het zwarte water in hoofdstuk II kruipt nu stiller over het land. Kijk goed of er nog sterren in spiegelen.', link:'#verhaal' },
  { id:16, datum:'26 nov', tekst:'Nieuw op album 2: Zaadje en Licht, een duet van Elara en Elowen over een zaadje dat naar het licht groeit.', link:'#album2' },
  { id:15, datum:'26 nov', tekst:'Elk personage heeft nu een edelsteen, een element, een teken uit de clankalender en een eigen persoonlijkheid.', link:'#personages' },
  { id:14, datum:'25 nov', tekst:'De site is opgedeeld: kies op de homepage waar je heen wilt, dan zie je alleen dat onderdeel.', link:'#home' },
  { id:13, datum:'25 nov', tekst:'Vier nieuwe Vloedheer-nummers op album 2: Het Oog Gaat Open, Diep Water, Niet Haar Stem en Getijdenwacht tegen de Vloed (met filmpje).', link:'#album2' },
  { id:12, datum:'24 nov', tekst:'Het avontuur kan nu ook mislukken: in drie nieuwe eindes wint de Vloedheer.', link:'#avontuur' },
  { id:11, datum:'24 nov', tekst:'De Vloedheer fluistert mee in het avontuur. Luister je naar hem, dan ziet zijn oog je beter.', link:'#avontuur' },
  { id:10, datum:'24 nov', tekst:'Nieuw hoofdstuk over de Vloedheer, en in elk verhaalboek een pagina over wat hij jou toefluistert.', link:'#verhaal' },
  { id:9, datum:'24 nov', tekst:'Per persoon staat erbij welke wapenmaat bij je lengte past.', link:'#wapenmaten' },
  { id:8, datum:'24 nov', tekst:'Zet de site op je telefoon en bewaar alle muziek offline.', link:'#offline' },
  { id:7, datum:'24 nov', tekst:'Album 2: een eigen lied voor elk personage, met de liedtekst in de speler.', link:'#album2' },
  { id:6, datum:'24 nov', tekst:'Album 1: zes liedjes over de eerste tocht.', link:'#album' },
  { id:5, datum:'24 nov', tekst:'Het tabblad wapens: namen, keuzehulp en tips per wapen.', link:'#wapens' },
  { id:4, datum:'23 nov', tekst:'Het clanlied, met meezingknop.', link:'#lied' },
  { id:3, datum:'23 nov', tekst:'Het grote kies-je-pad avontuur en de kaart met reizen.', link:'#avontuur' },
];

(() => {
  const KEY = 'getijden-nieuws', latest = NEWS[0].id;
  let seen = null;
  try { seen = localStorage.getItem(KEY); } catch {}
  // Wie nog geen nieuws-sleutel heeft maar de site wel eerder gebruikte, krijgt de laatste updates te zien
  let returning = false;
  try { returning = seen === null && !!(localStorage.getItem('clan-check') || localStorage.getItem('getijden-eindes')); } catch {}
  const since = seen !== null ? Number(seen) : returning ? latest - 3 : latest;
  const save = () => { try { localStorage.setItem(KEY, String(latest)); } catch {} };

  const box = document.createElement('aside');
  box.className = 'news';
  box.setAttribute('aria-live', 'polite');
  const show = (items, title) => {
    box.innerHTML = `<button class="newsx" aria-label="Sluiten">×</button><h4>${title}</h4>
      <ul>${items.map(n => `<li><span>${n.datum}</span> <a href="${n.link}">${n.tekst}</a></li>`).join('')}</ul>`;
    box.hidden = false;
  };
  box.addEventListener('click', e => { if (e.target.closest('.newsx, a')) { box.hidden = true; save(); } });
  document.body.appendChild(box);
  box.hidden = true;

  // Altijd de drie laatste updates, zodat een nieuw nummer niet verdwijnt na één bezoek
  const fresh = NEWS.filter(n => n.id > since);
  if (fresh.length) setTimeout(() => show(NEWS.slice(0, Math.max(3, Math.min(fresh.length, 5))), fresh.length ? 'Nieuw sinds je vorige bezoek' : 'Laatste updates'), 3500);
  else save();

  const btn = document.getElementById('newsbtn');
  if (btn) btn.addEventListener('click', () => show(NEWS, 'Alle updates'));
})();
