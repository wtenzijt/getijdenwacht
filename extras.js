// Aftelklok, kies-je-pad avontuur, deelkaart en eed.

// Aftelklok tot Fable & Fantasy (26 juni 2027, editie volgens de site van het evenement)
(() => {
  const el = document.getElementById('count');
  const days = Math.ceil((new Date(2027, 5, 26) - new Date()) / 864e5);
  el.textContent = days > 1 ? `Nog ${days} dagen tot Fable & Fantasy` : days === 1 ? 'Morgen is het zover!' : days === 0 ? 'Vandaag is het zover!' : '';
})();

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

// Album: één nummer tegelijk, daarna automatisch het volgende
(() => {
  const all = [...document.querySelectorAll('.album audio')];
  all.forEach(a => a.addEventListener('play', () => all.forEach(o => { if (o !== a) o.pause(); o.closest('li').classList.toggle('on', o === a); })));
  document.querySelectorAll('.album').forEach(ol => {
    const tracks = [...ol.querySelectorAll('audio')];
    tracks.forEach((a, k) => a.addEventListener('ended', () => { const n = tracks[k + 1]; if (n) n.play(); }));
  });
  // Knop op de personagekaart: naar het eigen lied en afspelen
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-song]'); if (!b) return;
    const li = document.querySelector(`#album2 li[data-who="${b.dataset.song}"]`); if (!li) return;
    li.scrollIntoView({ block:'center', behavior:'smooth' });
    li.querySelector('audio').play();
  });
})();

// Meezingen: couplet voor couplet oplichten
(() => {
  const vs = [...document.querySelectorAll('#lied .verse')], b = document.getElementById('singbtn');
  let i = -1;
  b.addEventListener('click', () => {
    i = (i + 1) % (vs.length + 1);
    vs.forEach((v, j) => v.classList.toggle('on', j === i));
    if (vs[i]) vs[i].scrollIntoView({ block:'center', behavior:'smooth' });
    b.textContent = i === vs.length ? 'Opnieuw' : i === vs.length - 1 ? 'Klaar!' : 'Volgende couplet';
  });
})();
