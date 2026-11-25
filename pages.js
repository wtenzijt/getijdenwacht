// Eén onderdeel tegelijk: de homepage toont het wapen en een menu, elk menu-item opent alleen zijn eigen onderdeel.
(() => {
  const root = document.documentElement;
  const hero = document.querySelector('header.hero');
  const sections = [...document.querySelectorAll('body > section')];
  const homeIds = ['start', 'wapen', 'verhaal'];
  const navLinks = [...document.querySelectorAll('nav a[href^="#"]')].filter(a => document.getElementById(a.hash.slice(1)));
  const pages = navLinks.map(a => document.getElementById(a.hash.slice(1)));

  // Onderaan elk onderdeel: door naar het volgende, of terug naar het begin
  pages.forEach((s, i) => {
    const next = pages[i + 1], p = document.createElement('p');
    p.className = 'pagenext';
    p.innerHTML = (next ? `<a class="btn" href="#${next.id}">Verder: ${navLinks[i + 1].textContent}</a> ` : '') + '<a href="#home">Terug naar het begin</a>';
    s.querySelector('.wrap').appendChild(p);
  });

  const show = (target, scroll = true) => {
    const sec = target && target.closest('body > section');
    const home = !sec || homeIds.includes(sec.id);
    hero.classList.toggle('on', home);
    sections.forEach(s => s.classList.toggle('on', home ? homeIds.includes(s.id) : s === sec));
    navLinks.forEach(a => a.classList.toggle('cur', !home && a.hash === '#' + sec.id));
    if (!scroll) return;
    if (!target || (!home && target === sec)) window.scrollTo({ top: 0, behavior: 'instant' });
    else target.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  const fromHash = () => show(location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null);

  // Laatste updates op de homepage, uit news.js
  const wn = document.getElementById('whatsnew');
  if (wn && typeof NEWS !== 'undefined') {
    wn.innerHTML = '<h3>Wat is er nieuw</h3><p class="hint">De vijf laatste updates. Alle updates staan onderaan de pagina bij Wat is er nieuw?</p><ul>' + NEWS.slice(0, 5).map(n => `<li><span>${n.datum}</span> <a href="${n.link}">${n.tekst}</a></li>`).join('') + '</ul><p><button class="btn" type="button" id="allnews" style="border:none;cursor:pointer">Alle updates</button></p>';
    document.getElementById('allnews').addEventListener('click', () => document.getElementById('newsbtn').click());
  }

  root.classList.add('paged');
  window.addEventListener('hashchange', fromHash);
  fromHash();
  // Voor scripts die zelf naar een element springen (zoals de liedknop op een personagekaart)
  window.showSection = el => show(el, false);
})();
