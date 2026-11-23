// Kaart: de reizen van de clanleden naar Eikenhart afspelen.
(() => {
  const tokens = [...document.querySelectorAll('.map .token')];
  const btn = document.getElementById('playtrip');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function place(tok, p) { tok.setAttribute('transform', `translate(${p.x} ${p.y})`); }
  function play() {
    btn.disabled = true;
    const start = performance.now(), dur = 3800, gap = 450;
    const paths = tokens.map(t => document.getElementById('j-' + t.dataset.tok));
    const lens = paths.map(p => p.getTotalLength());
    tokens.forEach(t => t.setAttribute('opacity', 1));
    function frame(now) {
      let busy = false;
      tokens.forEach((t, i) => {
        let k = still ? 1 : (now - start - i * gap) / dur;
        if (k < 1) busy = true;
        k = Math.max(0, Math.min(1, k));
        const e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        place(t, paths[i].getPointAtLength(lens[i] * e));
      });
      if (busy) requestAnimationFrame(frame);
      else { // aangekomen: in een kring rond de eik
        tokens.forEach((t, i) => { const a = (i / tokens.length) * Math.PI * 2; place(t, { x: 545 + Math.cos(a) * 46, y: 282 + Math.sin(a) * 30 }); });
        btn.disabled = false; btn.textContent = 'Nog een keer';
      }
    }
    requestAnimationFrame(frame);
  }
  btn.addEventListener('click', play);
})();
