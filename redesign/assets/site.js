/* ==========================================================================
   KFZ-Sachverständigenbüro Yousufi — site.js (Redesign 2026)
   Kein Framework, keine externen Skripte. Alle Daten lokal (DSGVO).
   ========================================================================== */
document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js');

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA_NUMBER = '4917684718552';
const WA_ICON = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg>';
const PHONE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z"/></svg>';
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ok */ } }
};
const fmt2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
const tween = (from, to, dur, onUpdate) => {
  if (REDUCED) { onUpdate(to); return () => {}; }
  let raf = 0; const t0 = performance.now();
  const step = (now) => {
    const p = Math.min((now - t0) / dur, 1);
    onUpdate(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
};

/* ---- Theme (hell/dunkel) – früh setzen gegen Flackern ---- */
(() => {
  const saved = store.get('yousufi-theme');
  if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved;
})();

document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;

  /* ---- Theme-Toggle ---- */
  document.querySelectorAll('.theme-toggle').forEach(b => b.addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    store.set('yousufi-theme', next);
  }));


  /* ---- v4: Header über dem Hero transparent ---- */
  const heroTop = document.querySelector('.hero');
  if (heroTop) {
    const top = () => html.classList.toggle('on-hero', window.scrollY < 40 && !document.body.classList.contains('menu-open'));
    top(); window.addEventListener('scroll', top, { passive: true });
    document.querySelector('.burger')?.addEventListener('click', () => setTimeout(top, 0));
  }

  /* ---- Header: beim Scrollen kompakter ---- */
  const onScroll = () => document.body.classList.toggle('scrolled', window.scrollY > 40);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobiles Menü ---- */
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('m-menu');
  if (burger && menu) {
    const set = (open) => {
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      menu.inert = !open;
    };
    set(false);
    burger.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1060) set(false); });
  }

  /* ---- Reveal ---- */
  const revealEls = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !REDUCED) {
    const io = new IntersectionObserver((es) => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => io.observe(el));
  } else revealEls.forEach(el => el.classList.add('in'));

  /* ---- Zähler (data-count) ---- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((es) => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; cio.unobserve(el);
      const target = parseFloat(el.dataset.count);
      const dec = el.dataset.dec ? parseInt(el.dataset.dec, 10) : 0;
      const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
      const f = dec ? fmt2 : fmt0;
      tween(0, target, 1500, v => { el.textContent = pre + f.format(dec ? v : Math.round(v)) + suf; });
    }), { threshold: 0.4 });
    counters.forEach(c => cio.observe(c));
  }

  /* ---- Akkordeon (FAQ) ---- */
  document.querySelectorAll('.acc').forEach(item => {
    const head = item.querySelector('.acc-head');
    head.addEventListener('click', () => {
      const open = !item.classList.contains('open');
      item.parentElement.querySelectorAll('.acc.open').forEach(o => { if (o !== item) { o.classList.remove('open'); o.querySelector('.acc-head').setAttribute('aria-expanded', 'false'); } });
      item.classList.toggle('open', open);
      head.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---- Schadenakte: Schadenspunkte ---- */
  const dmgBtns = document.querySelectorAll('.dmg');
  if (dmgBtns.length) {
    const $ = id => document.getElementById(id);
    let stop = () => {}; let shown = 0;
    const open = (btn) => {
      dmgBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      document.querySelectorAll('.zone').forEach(z => z.classList.toggle('on', z.dataset.zone === btn.dataset.zone));
      $('dmg-title').textContent = T(btn.dataset.title);
      $('dmg-sub').textContent = T(btn.dataset.sub);
      $('dmg-act').textContent = T(btn.dataset.act);
      $('dmg-doc').textContent = T(btn.dataset.doc);
      stop(); const target = parseFloat(btn.dataset.costNum); const from = shown;
      stop = tween(from, target, 700, v => { shown = v; $('dmg-cost').textContent = fmt2.format(v) + ' €'; });
    };
    let auto = 0, idx = 0;
    const stopAuto = () => { clearInterval(auto); auto = 0; };
    dmgBtns.forEach(b => b.addEventListener('click', () => { stopAuto(); open(b); }));
    const startAuto = () => { if (REDUCED || dmgBtns.length < 2) return; auto = setInterval(() => { idx = (idx + 1) % dmgBtns.length; open(dmgBtns[idx]); }, 4200); };
    // Erster Punkt öffnet sich automatisch, sobald die Akte sichtbar ist
    const fileEl = document.querySelector('.file');
    if (fileEl && 'IntersectionObserver' in window) {
      const fio = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => { open(dmgBtns[0]); startAuto(); }, REDUCED ? 0 : 900); fio.disconnect(); } }, { threshold: 0.4 });
      fio.observe(fileEl);
    } else open(dmgBtns[0]);
  }

  /* ---- Hero: App-Fenster richtet sich beim Scrollen auf ---- */
  const win = document.querySelector('.window');
  if (win && !REDUCED) {
    let ticking = false;
    const upd = () => {
      const r = win.getBoundingClientRect(); const vh = window.innerHeight;
      const p = Math.min(Math.max((vh - r.top) / (vh * 0.9), 0), 1);
      win.style.setProperty('--tilt', (14 * (1 - p)).toFixed(2) + 'deg');
      win.style.setProperty('--sc', (0.94 + 0.06 * p).toFixed(3));
      ticking = false;
    };
    upd();
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', upd);
  }

  /* ---- v3: Lokale Navigation (Startseite) ---- */
  const hl = document.querySelector('.lnav--home');
  const heroEl = document.querySelector('.hero');
  if (hl && heroEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => hl.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 }).observe(heroEl);
    const links = [...hl.querySelectorAll('.r a[href^="#"]')];
    const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const sio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(x => sio.observe(x));
  }

  /* ---- v3: Text füllt sich beim Scrollen ---- */
  const fills = document.querySelectorAll('.fill-text');
  if (fills.length && !REDUCED) {
    let tk = false;
    const upd = () => {
      const vh = window.innerHeight;
      fills.forEach(el => {
        const r = el.getBoundingClientRect();
        const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0), 1);
        el.style.setProperty('--p', p.toFixed(3));
      });
      tk = false;
    };
    upd();
    window.addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
  } else fills.forEach(el => el.style.setProperty('--p', 1));

  /* ---- Anspruchs-Check ---- */
  const calcTotal = document.getElementById('calc-total');
  if (calcTotal) {
    const BASE = 4862.40; // Reparaturkosten, immer enthalten
    const boxes = document.querySelectorAll('#anspruch input[type="checkbox"][data-val]');
    const sum = () => { let t = BASE; boxes.forEach(b => { if (b.checked) t += parseFloat(b.dataset.val); }); return t; };
    let shown = sum(); let stop = () => {};
    calcTotal.textContent = fmt2.format(shown) + ' €';
    boxes.forEach(b => b.addEventListener('change', () => {
      stop(); const from = shown;
      stop = tween(from, sum(), 450, v => { shown = v; calcTotal.textContent = fmt2.format(v) + ' €'; });
    }));
  }

  /* ---- Der Unterschied: Balken ---- */
  const dbars = document.querySelector('.bars');
  if (dbars) {
    const run = () => dbars.querySelectorAll('.fill').forEach(f => { f.style.width = f.dataset.w + '%'; });
    if ('IntersectionObserver' in window && !REDUCED) {
      const dio = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); dio.disconnect(); } }, { threshold: 0.35 });
      dio.observe(dbars);
    } else run();
  }

  /* ---- Soforthilfe-Checkliste ---- */
  const chkList = document.querySelector('.rem');
  if (chkList) {
    const boxes = chkList.querySelectorAll('input[type="checkbox"]');
    const fg = document.querySelector('.ring .fg');
    const cnt = document.getElementById('chk-count');
    const panel = document.querySelector('.ring-tile');
    const len = fg ? fg.getTotalLength() : 0;
    if (fg) { fg.style.strokeDasharray = len; fg.style.strokeDashoffset = len; }
    const upd = () => {
      const n = [...boxes].filter(b => b.checked).length;
      if (cnt) cnt.textContent = n + '/' + boxes.length;
      if (fg) fg.style.strokeDashoffset = len * (1 - n / boxes.length);
      panel && panel.classList.toggle('done', n === boxes.length);
    };
    boxes.forEach(b => b.addEventListener('change', upd)); upd();
  }

  /* ---- Logo-Bühne: Neigen + Crash ---- */
  const stage = document.querySelector('.logo-stage');
  if (stage) {
    const tilt = stage.querySelector('.logo-tilt');
    if (!REDUCED) {
      stage.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        tilt.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg) translateZ(0)`;
      });
      stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    }
    const crash = () => {
      stage.classList.remove('crash'); void stage.offsetWidth; stage.classList.add('crash');
      if (navigator.vibrate) { try { navigator.vibrate(40); } catch (e) { /* ok */ } }
    };
    stage.addEventListener('click', crash);
    stage.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); crash(); } });
  }

  /* ---- Rechtstexte: Inhaltsverzeichnis markieren ---- */
  const tocLinks = document.querySelectorAll('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const map = new Map([...tocLinks].map(a => [a.getAttribute('href').slice(1), a]));
    const tio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { tocLinks.forEach(a => a.classList.remove('act')); map.get(e.target.id)?.classList.add('act'); }
    }), { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((a, id) => { const t = document.getElementById(id); if (t) tio.observe(t); });
  }

  /* ---- Mobile Action-Bar ---- */
  const bar = document.createElement('nav');
  bar.className = 'action-bar';
  bar.setAttribute('aria-label', 'Schnellkontakt');
  bar.innerHTML =
    '<a class="ab-call" href="tel:+4917684718552">' + PHONE_ICON + 'Anrufen</a>' +
    '<a class="ab-wa" href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Hallo, ich möchte ein KFZ-Gutachten anfragen.') + '" target="_blank" rel="noopener">' + WA_ICON + 'WhatsApp</a>';
  document.body.appendChild(bar);
  const heroCta = document.querySelector('[data-hero-cta]');
  if (heroCta && 'IntersectionObserver' in window) {
    bar.classList.add('away'); bar.inert = true;
    new IntersectionObserver(([e]) => { bar.classList.toggle('away', e.isIntersecting); bar.inert = e.isIntersecting; }).observe(heroCta);
  }

  /* ---- WhatsApp-Button (Desktop) ---- */
  const wa = document.createElement('a');
  wa.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Hallo, ich möchte ein KFZ-Gutachten anfragen.');
  wa.target = '_blank'; wa.rel = 'noopener'; wa.className = 'wa-float';
  wa.setAttribute('aria-label', 'Per WhatsApp kontaktieren');
  wa.innerHTML = WA_ICON;
  document.body.appendChild(wa);

  /* ---- Hinweis „Keine Tracking-Cookies“ ---- */
  const CONSENT_KEY = 'yousufi-consent';
  if (!store.get(CONSENT_KEY)) {
    const c = document.createElement('div');
    c.className = 'cookie'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', 'Cookie-Hinweis');
    c.innerHTML =
      '<p><strong>Keine Tracking-Cookies.</strong> Diese Website kommt ohne Werbe- und Analyse-Cookies aus. ' +
      'Gespeichert wird nur technisch Notwendiges — etwa diese Auswahl. Details in der ' +
      '<a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
      '<div class="cb"><button type="button" class="cookie-accept">Alles klar</button>' +
      '<button type="button" class="cookie-essential">Nur notwendige</button></div>';
    document.body.appendChild(c); c.inert = true;
    const show = () => { c.inert = false; c.classList.add('show'); };
    if (heroCta && 'IntersectionObserver' in window) {
      const cio = new IntersectionObserver(([e]) => { if (!e.isIntersecting) { show(); cio.disconnect(); } });
      cio.observe(heroCta);
    } else setTimeout(show, 900);
    const decide = v => { store.set(CONSENT_KEY, v); c.classList.remove('show'); setTimeout(() => c.remove(), 600); };
    c.querySelector('.cookie-accept').addEventListener('click', () => decide('all'));
    c.querySelector('.cookie-essential').addEventListener('click', () => decide('essential'));
  }

  /* ---- Kontaktformular → WhatsApp (kein Backend) ---- */
  const waForm = document.querySelector('form[data-wa]');
  if (waForm) {
    waForm.addEventListener('submit', e => {
      e.preventDefault();
      const g = n => (waForm.querySelector('[name="' + n + '"]')?.value || '').trim();
      const lines = ['Neue Gutachten-Anfrage', '', 'Name: ' + g('name'), 'Telefon: ' + g('telefon'), 'E-Mail: ' + g('email'), 'Art des Schadens: ' + g('art'), '', 'Nachricht: ' + g('nachricht')];
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank');
      const btn = waForm.querySelector('[type="submit"]'); const lbl = btn.querySelector('.t');
      if (btn && !btn.dataset.sent) {
        btn.dataset.sent = '1'; const orig = lbl.textContent;
        lbl.textContent = T('WhatsApp geöffnet ✓'); btn.classList.add('sent');
        setTimeout(() => { lbl.textContent = orig; btn.classList.remove('sent'); delete btn.dataset.sent; }, 2600);
      }
    });
  }

  /* ---- Jahr im Footer ---- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
});

/* ==========================================================================
   i18n — Deutsch/Englisch
   Wörterbuch 1:1 aus der bisherigen Website übernommen. Übersetzt per
   Text-Knoten (kein Markup nötig). Rechtsseiten bleiben bewusst Deutsch.
   ========================================================================== */
const I18N_DICT = {
  // Chrome / Navigation
  'Start': 'Home', 'Leistungen': 'Services', 'Ablauf': 'Process', 'Über uns': 'About us', 'Kontakt': 'Contact',
  'Gutachten anfragen': 'Request an appraisal', 'Zum Inhalt springen': 'Skip to content', 'Anrufen': 'Call',
  'Navigation': 'Navigation', 'Impressum': 'Legal notice', 'Datenschutz': 'Privacy',
  'Ihr unabhängiges KFZ-Sachverständigenbüro für Unfallgutachten nach unverschuldetem Unfall.': 'Your independent vehicle assessment office for accident reports after not-at-fault accidents.',
  'KFZ-Sachverständigenbüro Yousufi. Alle Rechte vorbehalten.': 'KFZ-Sachverständigenbüro Yousufi. All rights reserved.',
  'WhatsApp: 0176 84718552': 'WhatsApp: 0176 84718552',
  'Vor-Ort-Service · Elmshorn & Norddeutschland': 'On-site service · Elmshorn & northern Germany',
  // Cookie
  'Keine Tracking-Cookies.': 'No tracking cookies.',
  'Diese Website kommt ohne Werbe- und Analyse-Cookies aus. Gespeichert wird nur technisch Notwendiges — etwa diese Auswahl. Details in der': 'This website works without advertising or analytics cookies. Only technically necessary data is stored — such as this choice. Details in the',
  'Datenschutzerklärung': 'privacy policy',
  'Alles klar': 'Got it', 'Nur notwendige': 'Essential only',
  // Einstieg (Unfall-Kontakt, ganz oben)
  'Kfz-Gutachter · 24/7 erreichbar': 'Vehicle assessor · available 24/7',
  'Keine Schuld?': 'Not your fault?',
  'Jetzt direkt Kontakt aufnehmen und Ihr unabhängiges Unfallgutachten erstellen lassen — die Kosten trägt die gegnerische Versicherung.': 'Get in touch now and have your independent accident report prepared — the opposing insurer covers the costs.',
  'Jetzt anrufen': 'Call now', 'Fotos direkt mitschicken': 'Send photos right away',
  'Kostenlos bei unverschuldetem Unfall': 'Free after a not-at-fault accident', 'Termin meist binnen 24 h': 'Appointment usually within 24 h',
  // Profil (ehemaliger Hero)
  'Spezialisiert auf Unfallgutachten nach unverschuldeten Verkehrsunfällen — neutral bewertet, gerichtsfest dokumentiert und so aufbereitet, dass Sie bekommen, was Ihnen zusteht. Termin in der Regel innerhalb von 24 Stunden.': 'Specialised in accident reports after not-at-fault collisions — assessed neutrally, documented court-proof and prepared so you get what you are entitled to. Appointments usually within 24 hours.',
  'Unabhängig · Neutral · Gerichtsfest': 'Independent · Neutral · Court-proof',
  'Ihr unabhängiger': 'Your independent', 'Kfz-Sachverständiger.': 'vehicle assessor.',
  'Unfallgutachten, Wertermittlung und Beweissicherung — neutral bewertet, gerichtsfest dokumentiert, Termin in der Regel innerhalb von 24 Stunden. Bei unverschuldetem Unfall trägt die gegnerische Versicherung die Kosten.': 'Accident reports, vehicle valuation and evidence documentation — assessed neutrally, documented court-proof, appointments usually within 24 hours. After a not-at-fault accident, the opposing insurer covers the costs.',
  'Kostenlose Erstberatung': 'Free initial consultation',
  'Kostenlos bei Haftpflichtschaden': 'Free with a liability claim', '24/7 erreichbar': 'Available 24/7', 'Vor-Ort-Service': 'On-site service',
  'Ihr Gesamtanspruch · Beispiel': 'Your total claim · example',
  'für Sie — bei': 'for you — with a', 'Haftpflichtschaden': 'liability claim',
  'Seitenwand': 'Side panel', 'Schadenspunkte antippen — Details ansehen': 'Tap the damage points — view details',
  // Schadenakte
  'Schadenakte': 'Damage file', 'Frontschaden': 'Front-end damage', 'Stoßfänger & Scheinwerfer rechts': 'Bumper & right headlight',
  'Reparaturkosten': 'Repair costs', 'Maßnahme': 'Measure', 'Dokumentation': 'Documentation',
  'Beispielwerte · Muster-Gutachten': 'Example values · sample report',
  'Austausch erforderlich': 'Replacement required', '14 Fotos · Spaltmaß vermessen': '14 photos · gaps measured',
  'Seitenwand / Tür': 'Side panel / door', 'Beifahrerseite, hintere Tür': 'Passenger side, rear door',
  'Instandsetzung + Lackierung': 'Repair + repaint', '9 Fotos · Lackschichtmessung': '9 photos · paint depth measured',
  // Marquee
  'Unfallgutachten': 'Accident reports', 'Wertgutachten': 'Valuations', 'Beweissicherung': 'Evidence reports',
  'Oldtimer': 'Classic cars', 'Leasingrückgabe': 'Lease returns', 'Kaskoschaden': 'Comprehensive claims',
  // Stats
  'Erstkontakt & Terminvergabe': 'First contact & appointment', 'Neutral & unabhängig': 'Neutral & independent',
  'Erreichbar — auch am Wochenende': 'Available — weekends included', 'bei unverschuldetem Unfall*': 'for not-at-fault accidents*',
  '*Bei einem Haftpflichtschaden trägt die eintrittspflichtige gegnerische Versicherung die Gutachterkosten.': '*In a third-party liability claim, the opposing insurer is required to cover the assessor’s fees.',
  // Sektionslabels
  'Warum Yousufi': 'Why Yousufi', 'Anspruchs-Check': 'Claim check', 'Der Unterschied': 'The difference',
  'Unfall-Soforthilfe': 'Accident first aid', 'Häufige Fragen': 'Common questions', 'Unser Zeichen': 'Our mark',
  // 01 Leistungen (Schwerpunkt Unfallgutachten)
  'Spezialisiert auf Ihren Unfallschaden.': 'Specialised in your accident damage.',
  'Mein Schwerpunkt sind Unfallgutachten nach unverschuldeten Verkehrsunfällen — lückenlos dokumentiert, jede Anspruchsposition beziffert.': 'My focus is accident reports after not-at-fault collisions — fully documented, every claim item quantified.',
  'Alle Leistungen': 'All services', 'Schwerpunkt': 'Main focus',
  'Unfallgutachten nach unverschuldetem Unfall': 'Accident report after a not-at-fault accident',
  'Vollständige Schadenaufnahme direkt nach dem Unfall — die Grundlage dafür, dass die gegnerische Versicherung Ihren Schaden voll ersetzt.': 'Complete damage assessment right after the accident — the basis for the opposing insurer covering your damage in full.',
  'Mehr zum Unfallgutachten →': 'More about accident reports →',
  'Ihre Kosten bei unverschuldetem Unfall': 'Your cost after a not-at-fault accident',
  'Die Gutachterkosten trägt die gegnerische Versicherung.': 'The assessor’s fee is paid by the opposing insurer.',
  'Weitere Gutachten': 'Other reports',
  'Wertminderung': 'Diminished value', 'Nutzungsausfall': 'Loss of use', 'Wiederbeschaffungswert': 'Replacement value',
  'Bei Haftpflichtschaden: Kosten trägt die Gegenseite →': 'Liability claim: the other side pays →',
  'Marktgerechte Fahrzeugbewertung für Kauf, Verkauf, Versicherung oder Nachlass.': 'Market-accurate vehicle valuation for purchase, sale, insurance or inheritance.',
  'Mehr erfahren →': 'Learn more →',
  'Transparente Schadenermittlung für Ihre eigene Versicherung — wirkt Kürzungen entgegen.': 'Transparent damage assessment for your own insurer — counters deductions.',
  'Oldtimer & Youngtimer': 'Classic & modern classics',
  'Zustands- und Wertgutachten für Klassiker — für H-Kennzeichen, Versicherung oder Verkauf.': 'Condition and value reports for classics — for historic plates, insurance or sale.',
  'Neutrale Zustandsdokumentation vor der Rückgabe — schützt vor überzogenen Nachforderungen.': 'Neutral condition documentation before return — protects against inflated claims.',
  'Kurzgutachten & KV': 'Short reports & estimates',
  'Für Bagatellschäden bis ca. 750 € — schnelle, kostengünstige Bewertung.': 'For minor damage up to approx. €750 — fast, affordable assessment.',
  'Nicht sicher, was Sie brauchen?': 'Not sure what you need?',
  'Schildern Sie mir kurz Ihren Fall — ich sage Ihnen ehrlich, welches Gutachten sinnvoll ist.': 'Describe your case briefly — I will tell you honestly which report makes sense.',
  'Fall schildern': 'Describe your case',
  // 02 Ablauf
  'In vier Schritten zum Gutachten.': 'Your report in four steps.',
  'Sie melden den Schaden — den Rest übernehme ich. Ohne Papierkram, ohne Wartezeiten.': 'You report the damage — I handle the rest. No paperwork, no waiting.',
  'Sie schildern kurz den Schaden — per Telefon, WhatsApp oder Formular.': 'Briefly describe the damage — by phone, WhatsApp or form.',
  'Antwort binnen 24 h': 'Reply within 24 h', 'Begutachtung': 'Inspection',
  'Ich komme zu Ihnen — nach Hause, zur Werkstatt oder an den Unfallort — und dokumentiere alles.': 'I come to you — home, workshop or accident scene — and document everything.',
  'Ca. 30–60 Minuten': 'Approx. 30–60 minutes', 'Gutachten': 'Report',
  'Präzise Ausarbeitung aller Schäden, Werte und Ansprüche — gerichtsfest und nachvollziehbar.': 'Precise preparation of all damage, values and claims — court-proof and transparent.',
  'In wenigen Werktagen': 'Within a few working days', 'Abwicklung': 'Settlement',
  'Ich sende das Gutachten direkt an die Versicherung und ggf. an Ihren Anwalt — und übernehme die Kommunikation.': 'I send the report directly to the insurer and, if needed, to your lawyer — and handle all communication.',
  'Sie erhalten Ihr Geld': 'You receive your money', 'Den Ablauf im Detail ansehen →': 'View the process in detail →',
  // 03 Warum
  'Die Versicherung hat ihre Gutachter.': 'The insurer has its assessors.', 'Sie haben mich.': 'You have me.',
  'Als unabhängiger Sachverständiger vertrete ich ausschließlich Ihre Interessen. Kein Interessenkonflikt, keine gekürzten Beträge — nur eine ehrliche, belastbare Bewertung Ihres Schadens.': 'As an independent assessor I represent your interests only. No conflicts of interest, no reduced payouts — just an honest, robust assessment of your damage.',
  'Keine Bindung': 'No ties', 'an Versicherungen, Werkstätten oder Autohäuser': 'to insurers, workshops or dealerships',
  'Gerichtsfeste Dokumentation': 'Court-proof documentation', 'mit lückenloser Foto- und Messaufnahme': 'with complete photo and measurement records',
  'Kalkulation mit aktuellen Systemen': 'Calculation with current systems', 'und Herstellervorgaben — nachvollziehbar bis zur letzten Position': 'and manufacturer specifications — transparent to the last item',
  'Starkes Partnernetzwerk': 'Strong partner network', '— auf Wunsch Vermittlung an erfahrene Verkehrsrechts-Anwälte': '— referral to experienced traffic-law attorneys on request',
  'Ich bewerte den Schaden — nicht die Interessen der Versicherung.': 'I assess the damage — not the insurer’s interests.',
  'Schnell vor Ort': 'Quickly on site', 'Begutachtung an Ihrem Wunschort, in der Regel binnen 24 Stunden.': 'Inspection wherever suits you, usually within 24 hours.',
  'Gerichtsfest': 'Court-proof', 'Dokumentation, die vor Gericht und gegenüber Versicherern Bestand hat.': 'Documentation that holds up in court and against insurers.',
  'Ein Unfall passiert nicht nach Termin — ich bin auch abends und am Wochenende da.': 'Accidents don’t keep office hours — I’m there evenings and weekends too.',
  'Volle Abwicklung': 'Full settlement', 'Ich reiche das Gutachten bei der Versicherung ein und übernehme die komplette Kommunikation.': 'I submit the report to the insurer and handle all communication.',
  'Über das Büro': 'About the office',
  // 04 Anspruchs-Check
  'Was steht Ihnen eigentlich zu?': 'What are you actually entitled to?',
  'Nach einem unverschuldeten Unfall besteht Ihr Anspruch aus deutlich mehr als der reinen Reparatur. Schalten Sie die Positionen durch, die auf Ihren Fall zutreffen — und sehen Sie, was schnell zusammenkommt.': 'After a not-at-fault accident your claim covers far more than just the repair. Toggle the items that apply to your case — and see how quickly it adds up.',
  'Beispielwerte aus einem Muster-Gutachten': 'Example values from a sample report',
  'Ihr konkreter Fall kann abweichen — genau das klärt das Gutachten': 'Your actual case may differ — that is exactly what the report clarifies',
  'Ihre Anspruchspositionen': 'Your claim items', 'Beispiel': 'Example',
  'Reparaturkosten (netto)': 'Repair costs (net)', 'immer enthalten': 'always included',
  'Merkantile Wertminderung': 'Diminished market value', 'Ihr Auto ist nach dem Unfall weniger wert': 'Your car is worth less after the accident',
  '8 Tage ohne Fahrzeug à 59 €': '8 days without a car at €59',
  'Abschleppkosten': 'Towing costs', 'vom Unfallort zur Werkstatt': 'from the scene to the workshop',
  'Unkostenpauschale': 'Expense allowance', 'Telefon, Porto, Wege': 'phone, postage, travel',
  'Ihr Beispiel-Anspruch': 'Your example claim',
  'Gutachterkosten: 0 € für Sie — trägt die gegnerische Versicherung': 'Assessor’s fee: €0 for you — paid by the opposing insurer',
  'Anspruch prüfen lassen': 'Have your claim checked',
  // 05 Vergleich
  'Was die Versicherung zahlt.': 'What the insurer pays.', 'Und was Ihnen zusteht.': 'And what you are entitled to.',
  'Beide Zahlen betreffen': 'Both figures relate to', 'denselben Schaden': 'the same damage',
  '. Der Unterschied ist genau das, was ohne unabhängiges Gutachten unter den Tisch fällt.': '. The difference is exactly what gets lost without an independent report.',
  'Mit dem Gutachter der Versicherung': 'With the insurer’s assessor',
  'nur Reparaturkosten — Wertminderung und Nutzungsausfall fehlen': 'repair costs only — diminished value and loss of use are missing',
  'Mit Ihrem unabhängigen Gutachten': 'With your independent report',
  'Reparatur': 'Repair', '+ Wertminderung + Nutzungsausfall': '+ diminished value + loss of use',
  'Ihr Plus mit Gutachten': 'Your gain with a report',
  'Beispielwerte aus einem Muster-Gutachten — ohne Abschlepp- und Nebenkosten. Ihr konkreter Fall kann höher ausfallen.': 'Example values from a sample report — excluding towing and incidentals. Your actual case may be higher.',
  // 06 Checkliste
  'Nach dem Unfall: alles richtig machen.': 'After the accident: get everything right.',
  'Sechs Schritte, die bares Geld wert sind. Haken Sie ab —': 'Six steps worth real money. Tick them off —',
  'Schritt 6 übernehme ich.': 'step 6 is on me.',
  'Unfallstelle absichern': 'Secure the scene', 'Warnblinker an, Warnweste anziehen, Warndreieck aufstellen.': 'Hazard lights on, hi-vis vest on, warning triangle out.',
  'Bei Verletzten: 112': 'If anyone is injured: 112', 'Erste Hilfe leisten — bei Personenschaden immer die Polizei rufen.': 'Give first aid — always call the police if anyone is hurt.',
  'Fotos machen': 'Take photos', 'Fahrzeuge, Schäden, Umfeld, Kennzeichen — lieber zu viele als zu wenige.': 'Vehicles, damage, surroundings, plates — better too many than too few.',
  'Daten austauschen': 'Exchange details', 'Name, Kennzeichen und Versicherung der Gegenseite notieren.': 'Note the other party’s name, plate and insurer.',
  'Nichts unterschreiben': 'Sign nothing', 'Kein Schuldanerkenntnis, keine Abtretung an die gegnerische Versicherung.': 'No admission of fault, no assignment to the opposing insurer.',
  'Unabhängigen Gutachter anrufen': 'Call an independent assessor', 'Vor dem Anruf bei der gegnerischen Versicherung — Ihr gutes Recht.': 'Before you call the opposing insurer — it’s your right.',
  'Gehen Sie die Punkte durch — oder rufen Sie direkt an.': 'Work through the steps — or call right away.',
  'Guter Anfang — weiter geht\'s.': 'Good start — keep going.', 'Sie machen das richtig.': 'You’re doing it right.',
  'Halbzeit — dranbleiben.': 'Halfway — keep at it.', 'Fast geschafft.': 'Almost there.', 'Nur noch ein Schritt.': 'Just one step left.',
  'Alles erledigt — jetzt Schritt 6: der Anruf.': 'All done — now step 6: the call.',
  'Schritt 6: Jetzt anrufen': 'Step 6: call now', '24/7 erreichbar — auch am Unfallort': 'Available 24/7 — even at the scene',
  // 08 FAQ
  'Gut zu wissen.': 'Good to know.',
  'Wer zahlt das Gutachten nach einem Unfall?': 'Who pays for the report after an accident?',
  'Bei einem unverschuldeten Unfall (Haftpflichtschaden) trägt die gegnerische Versicherung die Kosten des Gutachtens vollständig. Für Sie entstehen keine Kosten.': 'After a not-at-fault accident (liability claim) the opposing insurer covers the full cost of the report. You pay nothing.',
  'Muss ich den Gutachter der Versicherung akzeptieren?': 'Do I have to accept the insurer’s assessor?',
  'Nein. Als Geschädigter haben Sie das Recht, einen unabhängigen Sachverständigen Ihrer Wahl zu beauftragen. Der Gutachter der gegnerischen Versicherung arbeitet in deren Interesse — nicht in Ihrem.': 'No. As the injured party you have the right to appoint an independent assessor of your choice. The opposing insurer’s assessor works in their interest — not yours.',
  'Wie schnell bekomme ich einen Termin?': 'How quickly can I get an appointment?',
  'In der Regel innerhalb von 24 Stunden. Die Begutachtung findet an Ihrem Wunschort statt — zu Hause, in der Werkstatt oder am Unfallort. Das fertige Gutachten erhalten Sie meist innerhalb weniger Werktage.': 'Usually within 24 hours. The inspection takes place wherever suits you — at home, at the workshop or at the scene. The finished report is typically ready within a few working days.',
  'Reicht nicht der Kostenvoranschlag der Werkstatt?': 'Isn’t the workshop’s estimate enough?',
  'Ein Kostenvoranschlag erfasst nur die Reparaturkosten. Wertminderung, Nutzungsausfall und Wiederbeschaffungswert bleiben unberücksichtigt — Positionen, die schnell mehrere hundert Euro ausmachen. Nur bei Bagatellschäden bis ca. 750 € ist ein Kurzgutachten oder Kostenvoranschlag sinnvoll.': 'An estimate only covers repair costs. Diminished value, loss of use and replacement value are ignored — items quickly worth several hundred euros. Only for minor damage up to about €750 is a short report or estimate the right choice.',
  'Was kostet ein Gutachten bei selbst verschuldetem Unfall?': 'What does a report cost if the accident was my fault?',
  'Bei Kaskoschäden oder selbst verschuldeten Unfällen richtet sich das Honorar nach der Schadenhöhe. Die Kosten bespreche ich transparent mit Ihnen, bevor Sie beauftragen — ohne versteckte Positionen.': 'For comprehensive claims or at-fault accidents the fee depends on the damage amount. I discuss the costs transparently with you before you commission — no hidden items.',
  'Weitere Fragen?': 'More questions?', 'Schreiben Sie mir': 'Write to me',
  '— ich antworte in der Regel innerhalb von 24 Stunden.': '— I usually reply within 24 hours.',
  // 09 Marke
  'Zwei Autos. Ein Moment.': 'Two cars. One moment.', 'Danach: Klarheit.': 'Then: clarity.',
  'Unser Logo zeigt den Moment, in dem Sie uns brauchen. Ab da übernehmen wir: dokumentieren, beziffern, durchsetzen.': 'Our logo shows the moment you need us. From then on we take over: document, quantify, enforce.',
  'Maus durchs Logo bewegen — Klick für den Crash': 'Move your mouse through the logo — click for the crash',
  // 10 Kontakt-CTA
  'Unfall gehabt?': 'Been in an accident?', 'Sichern Sie Ihre Ansprüche.': 'Secure your claims.',
  'Warten Sie nicht auf die Versicherung. Je früher der Schaden dokumentiert ist, desto besser stehen Ihre Chancen auf volle Entschädigung.': 'Don’t wait for the insurer. The sooner the damage is documented, the better your chances of full compensation.',
  'Per WhatsApp': 'Via WhatsApp', 'Telefon / WhatsApp': 'Phone / WhatsApp', 'E-Mail': 'Email',
  'Erreichbarkeit': 'Availability', 'Rund um die Uhr — 24/7': 'Around the clock — 24/7',
  // Unterseiten (Hero/Kern)
  'LEISTUNGEN': 'SERVICES', 'ABLAUF': 'PROCESS', 'ÜBER UNS': 'ABOUT US', 'KONTAKT': 'CONTACT',
  'Ihr Unfallgutachten — vollständig und unabhängig.': 'Your accident report — complete and independent.',
  'Schwerpunkt: Unfallgutachten nach unverschuldeten Verkehrsunfällen — neutral erstellt, klar dokumentiert und rechtssicher.': 'Focus: accident reports after not-at-fault collisions — neutral, clearly documented, legally sound.',
  'Rund um Ihren Unfallschaden.': 'Everything around your accident damage.',
  'Alles, was nach einem Unfall zählt — aus einer Hand.': 'Everything that matters after an accident — from a single source.',
  'Auch außerhalb eines Unfallschadens bin ich für Sie da.': 'I’m also there for you beyond accident damage.',
  'Einfach. Transparent. Ohne Stress.': 'Simple. Transparent. Stress-free.',
  'Sie kümmern sich um sich — den Rest übernehme ich. So läuft Ihr Gutachten in vier Schritten ab.': 'You look after yourself — I handle the rest. Your report in four steps.',
  'Kompetenz, der Sie vertrauen können.': 'Expertise you can trust.',
  'Das KFZ-Sachverständigenbüro Yousufi steht für unabhängige, präzise Begutachtung. Wir arbeiten ausschließlich in Ihrem Interesse — objektiv, fundiert und verständlich.': 'The Yousufi assessment office stands for independent, precise appraisals. We work exclusively in your interest — objective, well-founded, clear.',
  'Sprechen wir über Ihren Fall.': 'Let’s talk about your case.',
  'Schildern Sie uns Ihren Schaden — wir melden uns in der Regel innerhalb von 24 Stunden.': 'Tell us about your damage — we usually reply within 24 hours.',
  'Starten wir mit Schritt 1.': 'Let’s start with step 1.',
  'Melden Sie Ihren Schaden — der Rest ist unkompliziert.': 'Report your damage — the rest is easy.',
  'Jetzt Kontakt aufnehmen': 'Get in touch now', 'Lernen wir uns kennen.': 'Let’s get to know each other.',
  'Haben Sie Fragen zu Ihrem Fall? Wir beraten Sie gern.': 'Questions about your case? We’re happy to advise.',
  'Kontakt aufnehmen': 'Get in touch',
  '„Sie sollen bekommen, was Ihnen zusteht —': '“You should get what you are entitled to —', 'nicht weniger.': 'nothing less.',
  'Unabhängigkeit': 'Independence', 'Keine Bindung an Versicherer oder Werkstätten. Unser Urteil gehört Ihnen.': 'No ties to insurers or workshops. Our judgement belongs to you.',
  'Schnelligkeit': 'Speed', 'Kurzfristige Termine und zügige Bearbeitung — damit Sie schnell handeln können.': 'Short-notice appointments and swift processing — so you can act fast.',
  'Präzision': 'Precision', 'Sorgfältige Dokumentation bis ins Detail — für ein Gutachten, das überzeugt.': 'Meticulous documentation down to the detail — for a report that convinces.',
  // Ablauf-Seite Timeline
  'Kontakt & Terminvereinbarung': 'Contact & appointment',
  'Sie melden Ihren Schaden telefonisch oder über das Kontaktformular. Ich melde mich in der Regel innerhalb von 24 Stunden und vereinbare einen Begutachtungstermin an Ihrem Wunschort.': 'Report your damage by phone or via the contact form. I usually reply within 24 hours and arrange an inspection wherever suits you.',
  'Begutachtung vor Ort': 'On-site inspection',
  'Ich untersuche das Fahrzeug gründlich, dokumentiere alle Schäden mit Fotos und erfasse alle relevanten Daten — sichtbare wie auch versteckte Schäden.': 'I examine the vehicle thoroughly, document all damage with photos and record all relevant data — visible and hidden damage alike.',
  'Erstellung des Gutachtens': 'Preparing the report',
  'Aus den Daten erstelle ich ein präzises, nachvollziehbares und gerichtsfestes Gutachten — mit Reparaturkosten, Wertminderung, Wiederbeschaffungs- und Restwert.': 'From the data I prepare a precise, transparent, court-proof report — with repair costs, diminished value, replacement and residual value.',
  'Abwicklung & Auszahlung': 'Settlement & payout',
  'Ich reiche Ihr Gutachten direkt bei der gegnerischen Versicherung ein und übernehme die komplette Kommunikation — Sie müssen nichts selbst einreichen. Eine Kopie erhalten Sie selbstverständlich auch.': 'I submit your report directly to the opposing insurer and handle all communication — you don’t have to submit anything yourself. You of course receive a copy as well.',
  'Dauer: ca. 30–60 Minuten': 'Duration: approx. 30–60 minutes', 'Fertig in wenigen Werktagen': 'Ready within a few working days',
  // Leistungen-Seite Karten
  'Unfallgutachten (Haftpflicht)': 'Accident report (liability)',
  'Umfassendes Gutachten nach unverschuldetem Unfall: Reparaturkosten, Wertminderung, Nutzungsausfall, Wiederbeschaffungswert.': 'Comprehensive report after a not-at-fault accident: repair costs, diminished value, loss of use, replacement value.',
  'Kosten trägt die Gegenseite.': 'The other side pays.',
  'Kaskoschaden-Gutachten': 'Comprehensive-claim report',
  'Schadenermittlung für Ihre eigene Kaskoversicherung — transparente Bewertung, die Kürzungen entgegenwirkt.': 'Damage assessment for your own comprehensive insurer — a transparent valuation that counters deductions.',
  'Marktgerechte Fahrzeugbewertung für Kauf, Verkauf, Finanzierung, Versicherung oder Nachlassregelung.': 'Market-accurate valuation for purchase, sale, financing, insurance or estate settlement.',
  'Leasingrückgabe-Gutachten': 'Lease-return report',
  'Neutrale Zustandsdokumentation vor der Rückgabe — schützt vor überzogenen Nachforderungen des Leasinggebers.': 'Neutral condition documentation before return — protects against inflated lessor claims.',
  'Lückenlose Foto- und Schadendokumentation zur Sicherung von Beweisen für spätere Auseinandersetzungen.': 'Complete photo and damage documentation to secure evidence for later disputes.',
  'Kostenvoranschlag oder Kurzgutachten für Bagatellschäden bis ca. 750 € — schnell und günstig.': 'Estimate or short report for minor damage up to approx. €750 — fast and affordable.',
  'Ermittlung der merkantilen Wertminderung — auch reparierte Fahrzeuge verlieren an Wert. Wir beziffern ihn.': 'Determining diminished market value — even repaired cars lose value. We quantify it.',
  'Anwaltliche Begleitung': 'Legal support',
  'Auf Wunsch vermitteln wir Sie an starke Partner-Rechtsanwälte, die Ihre Ansprüche konsequent durchsetzen.': 'On request we refer you to strong partner attorneys who enforce your claims rigorously.',
  '24/7 Notfall-Service': '24/7 emergency service',
  'Rund um die Uhr erreichbar — auch am Wochenende und nach Feierabend. Ein Unfall wartet nicht.': 'Reachable around the clock — weekends and evenings included. An accident doesn’t wait.',
  'Wir kommen zu Ihnen — nach Hause, zur Werkstatt oder an den Unfallort. Ganz ohne Umstände für Sie.': 'We come to you — home, workshop or accident scene. No hassle for you.',
  'Schildern Sie mir Ihren Fall — ich empfehle Ihnen das passende Gutachten.': 'Describe your case — I’ll recommend the right report.',
  'Darf ich den Gutachter frei wählen?': 'May I choose the assessor freely?',
  'Ja. Als Geschädigter haben Sie das Recht, einen unabhängigen Sachverständigen Ihrer Wahl zu beauftragen — Sie sind nicht an den Gutachter der Versicherung gebunden.': 'Yes. As the injured party you may appoint an independent assessor of your choice — you are not bound to the insurer’s assessor.',
  'Wie schnell ist mein Gutachten fertig?': 'How fast is my report ready?',
  'In der Regel erhalten Sie innerhalb weniger Werktage nach der Begutachtung Ihr fertiges Gutachten. Die Terminvergabe erfolgt meist innerhalb von 24 Stunden.': 'You usually receive the finished report within a few working days after the inspection. Appointments are typically scheduled within 24 hours.',
  'Kommen Sie auch zu mir?': 'Do you come to me?',
  'Ja, die Begutachtung erfolgt an Ihrem Wunschort — zu Hause, in der Werkstatt oder am Unfallort. Ganz nach Absprache.': 'Yes — the inspection happens wherever suits you: at home, at the workshop or at the scene.',
  // Kontakt-Formular
  'Name': 'Name', 'Ihr Name': 'Your name', 'Telefon': 'Phone', 'Rückrufnummer': 'Callback number',
  'ihre@email.de': 'you@email.com', 'Art des Schadens': 'Type of damage',
  'Oldtimer / Youngtimer': 'Classic / modern classic', 'Sonstiges': 'Other',
  'Ihre Nachricht': 'Your message', 'Beschreiben Sie kurz, was passiert ist.': 'Briefly describe what happened.',
  'Ich habe die': 'I have read the', 'gelesen und stimme der Verarbeitung meiner Daten zu.': 'and agree to the processing of my data.',
  'Per WhatsApp senden': 'Send via WhatsApp', 'WhatsApp geöffnet ✓': 'WhatsApp opened ✓',
  'Öffnet WhatsApp mit Ihrer vorausgefüllten Anfrage — schnellste Antwort. Alternativ direkt per': 'Opens WhatsApp with your pre-filled request — fastest reply. Alternatively directly via',
  'Adresse': 'Address', 'Vor-Ort-Service — wir kommen zu Ihnen': 'On-site service — we come to you',
  'Öffnungszeiten': 'Hours', 'Rund um die Uhr · 24/7 erreichbar': 'Around the clock · available 24/7',
};

const i18nNorm = (s) => s.replace(/­/g, '').replace(/‑/g, '-').replace(/ /g, ' ').trim().replace(/\s+/g, ' ');
function T(s) {
  if (document.documentElement.lang !== 'en') return s;
  return I18N_DICT[i18nNorm(s)] || s;
}

document.addEventListener('DOMContentLoaded', () => {
  // Läuft NACH dem Haupt-Handler → erfasst auch eingefügte Elemente (Cookie-Hinweis, Action-Bar …)
  const registry = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    const key = i18nNorm(n.data);
    if (key && I18N_DICT[key]) {
      const ws = n.data.match(/^(\s*)[\s\S]*?(\s*)$/);
      registry.push({ n, de: n.data, en: ws[1] + I18N_DICT[key] + ws[2] });
    }
  }
  const attrRegistry = [];
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    const de = el.getAttribute('placeholder');
    if (I18N_DICT[i18nNorm(de)]) attrRegistry.push({ el, de, en: I18N_DICT[i18nNorm(de)] });
  });
  const setLang = (lang) => {
    document.documentElement.lang = lang;
    registry.forEach(r => { r.n.data = lang === 'en' ? r.en : r.de; });
    attrRegistry.forEach(r => r.el.setAttribute('placeholder', lang === 'en' ? r.en : r.de));
    document.querySelectorAll('.lang-label').forEach(l => { l.textContent = lang === 'en' ? 'DE' : 'EN'; });
    try { localStorage.setItem('yousufi-lang', lang); } catch (e) { /* ok */ }
  };
  let lang = 'de';
  try { lang = localStorage.getItem('yousufi-lang') === 'en' ? 'en' : 'de'; } catch (e) { /* ok */ }
  if (lang === 'en') setLang('en');
  document.querySelectorAll('.lang-toggle').forEach(btn => btn.addEventListener('click', () => setLang(document.documentElement.lang === 'en' ? 'de' : 'en')));
});
