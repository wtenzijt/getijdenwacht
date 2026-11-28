// Aftelklok, kies-je-pad avontuur, deelkaart en eed.

// Aftelklok tot Fable & Fantasy (26 juni 2027, editie volgens de site van het evenement)
(() => {
  const el = document.getElementById('count');
  const days = Math.ceil((new Date(2027, 5, 26) - new Date()) / 864e5);
  el.textContent = days > 1 ? `Nog ${days} dagen tot Fable & Fantasy` : days === 1 ? 'Morgen is het zover!' : days === 0 ? 'Vandaag is het zover!' : '';
  // Elke week een nieuwe boodschap van de eik, met een tip die past bij hoe ver het nog is
  const omens = [
    'De eik ruist: het zwarte water slaapt, maar het slaapt niet voor altijd.',
    'Een uil zag acht schaduwen bij de oude eik. Zijn jullie al compleet?',
    'In het moeras fluistert iets je naam. Luister niet, de wacht gaat voor.',
    'De wind over de bergkam draagt een lied. Ken jij het refrein al?',
    'Aan de zwarte oever brandt een vuurtje. Rowan roert de soep.',
    'Roderik slaat het ijzer heet. Word beter dan ik, klinkt het bij elke slag.',
    'Liora zag iets in het zeeglas: acht gezichten, lachend in de zon.',
    'De runen op Woordloos gloeien zwak. Maelis zwijgt, maar ze weet het.',
    'De blauwe steen van Valerian werd vanochtend warm. Het begint.',
    'Waar Elara loopt, bloeit het gras, in elk seizoen.',
    'De put bij Eikenhart is vannacht zwart gekleurd. De Vloedheer komt dichterbij.',
    'In het riet roept een stem je naam. Het klinkt als iemand die je mist. Loop niet mee.',
    'Diep in het Hart van de Vloed gaat een oog open. Het zoekt het licht van de eik.',
    'Het zwarte water biedt een ruil. Wie toegeeft, wordt zelf een stem in het riet.'
  ];
  const tip = days > 180 ? 'Tijd om te dromen: kies je stoffen en wapens.'
    : days > 90 ? 'Tijd om te bestellen en te bouwen: begin met het grootste kostuumstuk.'
    : days > 30 ? 'Tijd voor een paspop-dag: trek alles een keer aan, samen.'
    : days > 7 ? 'De laatste weken: test de make-up en maak het reparatiezakje klaar.'
    : days > 0 ? 'Bijna! Pak je tas, laad je telefoon op en oefen de eed.' : '';
  const week = Math.floor(Date.now() / 6048e5);
  const om = document.getElementById('omen');
  if (om && days > 0) om.innerHTML = `"${omens[week % omens.length]}"<br><b>${tip}</b>`;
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

// Albumspeler: één speler per album, tracklijst om op te tikken, speelt door naar het volgende nummer
(() => {
  const fmt = t => isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
  const players = [];
  document.querySelectorAll('.player').forEach(p => {
    const audio = p.querySelector('audio'), items = [...p.parentElement.querySelectorAll('.album li')];
    const bar = p.querySelector('.pbar'), pp = p.querySelector('.pp');
    const lyrBtn = p.querySelector('.plyr'), lyr = p.querySelector('.plyrics');
    let cur = -1, seeking = false;
    const showLyrics = () => {
      const key = cur < 0 ? '' : items[cur].dataset.src.replace(/^audio\/|\.mp3$/g, '');
      const secs = typeof LYRICS !== 'undefined' && LYRICS[key];
      lyr.innerHTML = cur < 0 ? '<p>Kies eerst een nummer.</p>'
        : secs ? secs.map(([h, ...l]) => `<div><h4>${h}</h4>${l.join("<br>")}</div>`).join('')
        : '<p>De tekst van het clanlied staat hieronder, met een meezingknop. <a href="#lied">Naar de tekst</a></p>';
      lyr.scrollTop = 0;
    };
    lyrBtn.addEventListener('click', () => {
      const open = lyr.hidden;
      lyr.hidden = !open; lyrBtn.setAttribute('aria-expanded', open);
      if (open) showLyrics();
    });
    const load = i => {
      cur = (i + items.length) % items.length;
      const li = items[cur];
      audio.src = li.dataset.src;
      p.querySelector('.ptitle').textContent = li.querySelector('.tt b').textContent;
      p.querySelector('.psub').textContent = li.querySelector('.tt span').textContent;
      items.forEach(x => x.classList.toggle('on', x === li));
      if (!lyr.hidden) showLyrics();
    };
    const play = i => { if (i !== undefined || cur < 0) load(i ?? 0); audio.play(); };
    pp.addEventListener('click', () => audio.paused ? play() : audio.pause());
    p.querySelector('.pprev').addEventListener('click', () => play(audio.currentTime > 3 && cur >= 0 ? cur : cur - 1));
    p.querySelector('.pnext').addEventListener('click', () => play(cur + 1));
    items.forEach((li, i) => li.querySelector('.tr').addEventListener('click', () => i === cur && !audio.paused ? audio.pause() : i === cur ? audio.play() : play(i)));
    audio.addEventListener('play', () => { p.classList.add('playing'); pp.setAttribute('aria-label', 'Pauzeren'); players.forEach(o => { if (o !== audio) o.pause(); }); });
    audio.addEventListener('pause', () => { p.classList.remove('playing'); pp.setAttribute('aria-label', 'Afspelen'); });
    // Na het laatste nummer van een album gaat de speler door met het eerste nummer van het volgende album
    const advance = () => {
      if (cur < items.length - 1) return play(cur + 1);
      const all = [...document.querySelectorAll('.player')], nextP = all[all.indexOf(p) + 1];
      if (nextP && nextP.playTrack) nextP.playTrack(0);
    };
    audio.addEventListener('ended', advance);
    // Een nummer dat niet laadt, slaan we over in plaats van de hele speler te laten stilvallen
    audio.addEventListener('error', () => { if (audio.getAttribute('src')) advance(); });
    audio.addEventListener('loadedmetadata', () => { p.querySelector('.pdur').textContent = fmt(audio.duration); });
    audio.addEventListener('timeupdate', () => {
      p.querySelector('.pcur').textContent = fmt(audio.currentTime);
      if (!seeking && audio.duration) bar.value = audio.currentTime / audio.duration * 1000;
    });
    bar.addEventListener('input', () => { seeking = true; if (audio.duration) p.querySelector('.pcur').textContent = fmt(bar.value / 1000 * audio.duration); });
    bar.addEventListener('change', () => { if (audio.duration) audio.currentTime = bar.value / 1000 * audio.duration; seeking = false; });
    players.push(audio);
    p.playTrack = play;
  });
  // Knop op de personagekaart: naar het eigen lied en afspelen
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-song]'); if (!b) return;
    const li = document.querySelector(`#album2 li[data-who="${b.dataset.song}"]`); if (!li) return;
    const ol = li.parentElement, p = ol.parentElement.querySelector('.player');
    if (window.showSection) showSection(p);
    p.scrollIntoView({ block:'center', behavior:'smooth' });
    p.playTrack([...ol.children].indexOf(li));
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

// Offline: service worker registreren en op verzoek alle muziek opslaan
(() => {
  const btn = document.getElementById('savemusic'), st = document.getElementById('savestatus');
  if (!('serviceWorker' in navigator) || !('caches' in window)) { if (btn) { btn.disabled = true; st.textContent = 'Deze browser kan niets offline bewaren.'; } return; }
  navigator.serviceWorker.register('sw.js').catch(() => {});
  if (!btn) return;
  const urls = [...new Set([...document.querySelectorAll('.album li[data-src]')].map(li => new URL(li.dataset.src, location.href).href))];
  caches.open('getijden-muziek-v1').then(c => c.keys()).then(k => {
    if (k.length >= urls.length) { st.textContent = 'Alle muziek staat al op dit toestel.'; btn.textContent = 'Muziek opnieuw opslaan'; }
  });
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    const c = await caches.open('getijden-muziek-v1');
    let done = 0, failed = 0;
    for (const u of urls) {
      st.textContent = `Bezig: ${done + 1} van ${urls.length}...`;
      try { if (!(await c.match(u))) { const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r); } done++; }
      catch { failed++; }
    }
    st.textContent = failed ? `${done} nummers opgeslagen, ${failed} mislukt. Probeer het opnieuw op wifi.` : 'Klaar: alle muziek staat op dit toestel en werkt zonder internet.';
    btn.disabled = false;
  });
})();
