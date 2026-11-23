// Aftelklok, kies-je-pad avontuur, deelkaart en eed.

// Aftelklok tot Fable & Fantasy (26 juni 2027, editie volgens de site van het evenement)
(() => {
  const el = document.getElementById('count');
  const days = Math.ceil((new Date(2027, 5, 26) - new Date()) / 864e5);
  el.textContent = days > 1 ? `Nog ${days} dagen tot Fable & Fantasy` : days === 1 ? 'Morgen is het zover!' : days === 0 ? 'Vandaag is het zover!' : '';
})();

// Kies-je-pad: de eerste tocht
const G = {
  start: { t:'Dageraad bij de oude eik', p:'Liora en Maelis buigen zich over het boek en de schaduwen. "Er zijn twee wegen naar het Hart van de Vloed," zegt Maelis. "Door het moeras, of over de bergkam." Valerian kijkt de kring rond. Wie gaat voorop?',
    c:[['Rowan verkent het moeras, stil en alleen','moeras'], ['Aeron leidt de clan over de bergkam','kam']] },
  moeras: { t:'Het moeras', p:'Rowan glipt door de mist en vindt een pad. Dan verstijft hij. Tussen de wortels kronkelen slangen, tientallen. Zijn grootste angst.',
    c:[['Elara praat met de slangen','slangen'], ['Roderik slaat met zijn hamer een pad vrij','lawaai']] },
  slangen: { t:'Een vriendelijk woord', p:'Elara knielt en fluistert. De slangen glijden opzij en wijzen zelfs de kortste weg. Rowan zegt niets, maar knikt haar dankbaar toe. De clan bereikt ongezien de rand van het zwarte meer.',
    c:[['Verder naar het meer','meer']] },
  lawaai: { t:'Te veel lawaai', p:'De hamer dreunt door het moeras. Het zwarte water begint te borrelen. Uit de diepte rijzen schimmen van water en schaduw op.',
    c:[['Elowen verbergt de clan in de schemering','verborgen'], ['Valerian laat zijn ketting los','storm']] },
  verborgen: { t:'Onzichtbaar', p:'Elowen spreidt haar armen. Blad en schaduw vallen over de clan heen. De schimmen zoeken, vinden niets en zakken terug in het water. Roderik fluistert: "Sorry." Aeron grijnst.',
    c:[['Verder naar het meer','meer']] },
  storm: { t:'De ketting breekt open', p:'Valerian rukt de ketting van zijn hals. Een storm van licht en wind blaast de schimmen uiteen, maar stopt niet. Zijn ogen gloeien. De bomen buigen. Hij hoort niemand meer.',
    c:[['Elara legt haar handen op zijn borst','gered'], ['Niemand durft hem te naderen','eindestorm']] },
  gered: { t:'Licht in de storm', p:'Elara loopt door de wind naar hem toe. Haar licht vloeit in hem, de storm wordt stil. Valerian zakt op zijn knieën en hangt de ketting terug om. "Dank je," fluistert hij. Het pad naar het meer ligt open.',
    c:[['Verder naar het meer','meer']] },
  kam: { t:'De bergkam', p:'Aeron loopt luid zingend voorop. Halverwege ziet hij een grot, met vreemd licht erin. Zijn nieuwsgierigheid kriebelt.',
    c:[['Aeron kijkt toch even in de grot','grot'], ['Valerian beveelt door te lopen','meer']] },
  grot: { t:'De stem in de grot', p:'In de grot klinkt een zachte stem. Hij roept Elowen bij haar naam en belooft haar verloren woud terug. Elowen doet een stap naar voren. Ze vertrouwt te snel.',
    c:[['Liora kijkt in de schaduwen','leugen'], ['Elowen volgt de stem','val']] },
  leugen: { t:'Wat de schaduw toont', p:'Liora ziet het in de schaduwen: achter de stem ligt diep, zwart water. "Het is een leugen!" Ze grijpt de hand van haar zus. De stem sist en verdwijnt.',
    c:[['Snel verder naar het meer','meer']] },
  val: { t:'Het zwarte water', p:'Elowen stapt de grot in en de vloer wordt water. Ze zakt weg. Aeron springt haar zonder nadenken achterna en trekt haar eruit. Doorweekt en bibberend, maar levend.',
    c:[['Verder naar het meer','meer']] },
  meer: { t:'Het Hart van de Vloed', p:'Voor hen ligt het zwarte meer, stil als glas. Diep beneden slaapt het oerwezen. Maelis opent het boek. Ze moet de ware naam uitspreken, maar haar stem trilt. Diep water. Haar grootste angst.',
    c:[['Rowan pakt haar hand','eindegoed'], ['Maelis zwijgt','eindeopen']] },
  eindegoed: { t:'Het woud zingt weer', end:'Einde 1 van 3: de overwinning', p:'Rowan knijpt in haar hand. Maelis spreekt de naam, helder en luid. Het water schrikt terug. Elowen haalt het zaadje uit haar ring en plant het in de modder. Een scheut, een stam, een woud. Waar het zwarte meer lag, zingen de bomen weer. Van dageraad tot diepe nacht: de Getijdenwacht heeft gewonnen.' },
  eindeopen: { t:'Een half ontwaakt kwaad', end:'Einde 2 van 3: wordt vervolgd', p:'De naam blijft in haar keel steken. Het meer begint te bewegen. Het oerwezen opent één oog. Valerian roept de clan terug en ze vluchten naar Eikenhart. Niemand is verloren, maar de Vloedheer weet nu wie ze zijn. De volgende tocht wordt zwaarder.' },
  eindestorm: { t:'De prijs van kracht', end:'Einde 3 van 3: bitterzoet', p:'Valerians storm raast tot aan het meer en breekt het zwarte water in duizend stukken. De vloed is verslagen. Maar als de wind gaat liggen, is Valerian verdwenen. Alleen zijn ketting ligt nog in het gras. Elara bewaart hem. Ze weet zeker dat hij terugkomt.' },
};
const gEl = document.getElementById('game');
let trail = [];
function playNode(k) {
  const n = G[k];
  trail.push(n.t);
  gEl.innerHTML = `<div class="page"><div class="pnum">Stap ${trail.length}</div><h4>${n.t}</h4><p>${n.p}</p></div>
    ${n.end ? `<p class="gend">${n.end}</p><p style="font-size:15px;color:var(--muted)">Jouw pad: ${trail.join(' → ')}</p><div class="cardbtns"><button class="btn" data-g="start" data-reset="1">Opnieuw spelen</button></div>`
            : `<div class="choices">${n.c.map(([l, to]) => `<button class="btn" data-g="${to}">${l}</button>`).join('')}</div>`}`;
}
gEl.addEventListener('click', e => {
  const b = e.target.closest('[data-g]'); if (!b) return;
  if (b.dataset.reset) trail = [];
  playNode(b.dataset.g);
  gEl.scrollIntoView({ block:'nearest', behavior:'smooth' });
});
playNode('start');

// Eed oefenen: regel voor regel
const oath = [...document.querySelectorAll('#oath li')];
let oi = -1;
document.getElementById('oathbtn').addEventListener('click', e => {
  oi = (oi + 1) % (oath.length + 1);
  oath.forEach((li, i) => li.classList.toggle('on', i === oi));
  e.target.textContent = oi === oath.length ? 'Opnieuw' : oi === oath.length - 1 ? 'Klaar!' : 'Volgende regel';
});

// Deelkaart als afbeelding
function loadImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }); }
function wrap(ctx, text, x, y, max, lh) {
  let line = '';
  for (const w of text.split(' ')) {
    if (ctx.measureText(line + w).width > max && line) { ctx.fillText(line.trim(), x, y); y += lh; line = ''; }
    line += w + ' ';
  }
  ctx.fillText(line.trim(), x, y);
}
async function makeCard(id) {
  const c = CH[id];
  const rol = document.querySelector(`.check[data-who="${id}"]`).closest('.char').querySelector('.tag').textContent;
  await document.fonts.ready;
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
  const x = cv.getContext('2d');
  x.fillStyle = c.acc; x.fillRect(0, 0, 1080, 1350);
  const img = await loadImg(c.img);
  if (img) { // cover in de bovenste 900px
    const s = Math.max(1080 / img.width, 900 / img.height), w = img.width * s, h = img.height * s;
    x.drawImage(img, (1080 - w) / 2, 0, w, h);
  }
  const g = x.createLinearGradient(0, 500, 0, 1350); g.addColorStop(0, 'rgba(16,23,15,0)'); g.addColorStop(.45, 'rgba(16,23,15,.92)'); g.addColorStop(1, '#10170f');
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  x.strokeStyle = '#c9a24a'; x.lineWidth = 10; x.strokeRect(30, 30, 1020, 1290);
  const crest = await loadImg('img/embleem.jpg');
  if (crest) { x.save(); x.beginPath(); x.arc(135, 1100, 70, 0, Math.PI * 2); x.clip(); x.drawImage(crest, 65, 1030, 140, 140); x.restore(); }
  x.fillStyle = '#c9a24a'; x.font = '600 34px Cinzel, serif'; x.fillText(c.wie.toUpperCase(), 70, 880);
  x.fillStyle = '#e8c35a'; x.font = '700 76px Cinzel, serif'; wrap(x, c.naam, 70, 960, 940, 80);
  x.fillStyle = '#e9dfc6'; x.font = 'italic 38px "EB Garamond", serif'; wrap(x, rol, 220, 1075, 790, 44);
  x.fillStyle = '#c9a24a'; x.font = '600 30px Cinzel, serif'; x.fillText('DE GETIJDENWACHT', 220, 1200);
  x.fillStyle = '#cdbf9c'; x.font = 'italic 30px "EB Garamond", serif'; x.fillText('Van dageraad tot diepe nacht, wij houden wacht.', 70, 1270);
  cv.toBlob(async blob => {
    const file = new File([blob], `getijdenwacht-${id}.png`, { type:'image/png' });
    if (navigator.canShare && navigator.canShare({ files:[file] })) { try { await navigator.share({ files:[file] }); return; } catch {} }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }, 'image/png');
}
document.addEventListener('click', e => { const b = e.target.closest('[data-card]'); if (b) makeCard(b.dataset.card); });
