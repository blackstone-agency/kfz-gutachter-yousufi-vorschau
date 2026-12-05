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

  /* ---- Hero: Wörter wechseln, Größe bleibt fix (alle Varianten liegen übereinander) ---- */
  const rot = document.querySelector('.rot');
  if (rot && !REDUCED) {
    const items = [...rot.children]; let i = 0;
    setInterval(() => {
      if (document.hidden) return;
      const cur = items[i]; i = (i + 1) % items.length; const nxt = items[i];
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      nxt.classList.remove('is-out'); nxt.classList.add('is-on');
      setTimeout(() => cur.classList.remove('is-out'), 700);
    }, 2800);
  }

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


/* ---- Ergänzungen zum Wörterbuch (Redesign 2026): vollständige englische Version ---- */
Object.assign(I18N_DICT, {
  'Jetzt anrufen ·': 'Call now ·',
  'Unfall gehabt? Keine Schuld?': 'Been in an accident? Not your fault?',
  'Schadenspunkt Frontschaden — Details anzeigen': 'Damage point front damage — show details',
  'für Sie — bei Haftpflichtschaden': 'for you — for third-party liability claims',
  'Ihr unabhängiger Kfz-Sachverständiger.': 'Your independent vehicle appraiser.',
  'Wischen für alle Schritte': 'Swipe to see all steps',
  'Reparatur + Wertminderung + Nutzungsausfall': 'Repair + diminished value + loss of use',
  'Ihr Unfallgutachten —': 'Your accident report —',
  'vollständig und unabhängig.': 'complete and independent.',
  'Einfach. Transparent.': 'Simple. Transparent.',
  'Ohne Stress.': 'Stress-free.',
  'Kompetenz, der Sie': 'Expertise you can',
  'vertrauen': 'trust.',
  'können.': '\u200B',
  '„Sie sollen bekommen, was Ihnen': '“You should get what you are',
  'zusteht': 'entitled to',
  '— nicht weniger.“': '— nothing less.”',
  'Nach einem Unfall stehen Sie oft allein da — die Versicherung schickt ihren eigenen Gutachter, der Schaden wird schnell klein gerechnet. Genau hier setzen wir an.': 'After an accident you are often on your own — the insurer sends its own appraiser, and the damage is quickly played down. That is exactly where we come in.',
  'Als unabhängiges Sachverständigenbüro ermitteln wir den tatsächlichen Schaden an Ihrem Fahrzeug — vollständig, transparent und nachvollziehbar. Ob Reparaturkosten, Wertminderung oder Wiederbeschaffungswert: Sie erhalten ein Gutachten, das vor der Versicherung und vor Gericht Bestand hat.': 'As an independent appraisal office, we determine the actual damage to your vehicle — completely, transparently and traceably. Whether repair costs, diminished value or replacement value: you receive a report that holds up with the insurer and in court.',
  'Unser Anspruch ist einfach: Fairness und Klarheit.': 'Our standard is simple: fairness and clarity.',
  'Sprechen wir über': 'Let’s talk about',
  'Ihren Fall.': 'your case.',

  /* Impressum */
  'Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)': 'Information pursuant to Section 5 of the German Digital Services Act (DDG)',
  'Diensteanbieter': 'Service provider',
  'Inhaber: Amir Yousufi': 'Owner: Amir Yousufi',
  'Rechtsform: Einzelunternehmen': 'Legal form: sole proprietorship',
  'Deutschland': 'Germany',
  'Telefon / WhatsApp:': 'Phone / WhatsApp:',
  'E-Mail:': 'Email:',
  'Telefon:': 'Phone:',
  'Umsatzsteuer': 'VAT',
  'Gemäß § 19 Abs. 1 Umsatzsteuergesetz (UStG) wird als Kleinunternehmer keine Umsatzsteuer berechnet und daher in Rechnungen nicht gesondert ausgewiesen.': 'As a small business pursuant to Section 19 (1) of the German VAT Act (UStG), no VAT is charged and it is therefore not shown separately on invoices.',
  'Wirtschafts-Identifikationsnummer': 'Business identification number',
  'Wirtschafts-Identifikationsnummer gemäß § 139c Abgabenordnung (AO):': 'Business identification number pursuant to Section 139c of the German Fiscal Code (AO):',
  'Berufsbezeichnung und Tätigkeit': 'Professional title and activity',
  'Tätigkeit: Kfz-Sachverständiger (Erstellung von Unfall-, Schadens- und Wertgutachten an Kraftfahrzeugen).': 'Activity: vehicle appraiser (preparation of accident, damage and valuation reports on motor vehicles).',
  'Herr Amir Yousufi ist als': 'Mr Amir Yousufi works as a',
  'freier und unabhängiger Kfz-Sachverständiger': 'freelance and independent vehicle appraiser',
  'tätig. Eine öffentliche Bestellung und Vereidigung im Sinne des § 36 Gewerbeordnung (GewO) besteht nicht. Die Berufsbezeichnung „Kfz-Sachverständiger" bzw. „Kfz-Gutachter" ist in der Bundesrepublik Deutschland nicht gesetzlich geschützt; die Tätigkeit unterliegt keiner berufsständischen Kammer und keiner besonderen berufsrechtlichen Aufsicht.': '. He is not publicly appointed and sworn within the meaning of Section 36 of the German Trade Regulation Act (GewO). The professional title “Kfz-Sachverständiger” or “Kfz-Gutachter” (vehicle appraiser) is not legally protected in the Federal Republic of Germany; the activity is not subject to any professional chamber or special professional supervision.',
  'Redaktionell verantwortlich (§ 18 Abs. 2 Medienstaatsvertrag – MStV)': 'Responsible for content (Section 18 (2) of the German Interstate Media Treaty – MStV)',
  'Anschrift wie unter „Diensteanbieter"': 'Address as stated under “Service provider”',
  'Verbraucherstreitbeilegung': 'Consumer dispute resolution',
  'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle im Sinne des Verbraucherstreitbeilegungsgesetzes (VSBG) teilzunehmen.': 'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board within the meaning of the German Consumer Dispute Resolution Act (VSBG).',
  'Hinweis: Die Plattform der Europäischen Kommission zur Online-Streitbeilegung (OS-Plattform) wurde zum 20. Juli 2025 endgültig eingestellt. Ein Link darauf entfällt daher.': 'Note: The European Commission’s online dispute resolution platform (ODR platform) was permanently discontinued on 20 July 2025. A link to it is therefore no longer provided.',
  'Haftung für Inhalte': 'Liability for content',
  'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.': 'As a service provider, we are responsible for our own content on these pages under general law pursuant to Section 7 (1) DDG. However, under Sections 8 to 10 DDG we are not obliged to monitor transmitted or stored third-party information or to investigate circumstances indicating illegal activity. Obligations to remove or block the use of information under general law remain unaffected. Liability in this respect is only possible from the time we become aware of a specific infringement. Upon becoming aware of such infringements, we will remove this content immediately.',
  'Haftung für Links': 'Liability for links',
  'Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.': 'Our website contains links to external third-party websites whose content we have no influence over. We therefore cannot accept any liability for this external content. The respective provider or operator of the linked pages is always responsible for their content. The linked pages were checked for possible legal violations at the time of linking; no illegal content was recognisable at that time. Permanent monitoring of the content of linked pages is not reasonable without concrete evidence of an infringement. Upon becoming aware of infringements, we will remove such links immediately.',
  'Urheberrecht': 'Copyright',
  'Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet und als solche gekennzeichnet. Sollten Sie dennoch auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.': 'The content and works created by the site operator on these pages are subject to German copyright law. Reproduction, editing, distribution and any kind of exploitation beyond the limits of copyright require the written consent of the respective author or creator. Downloads and copies of this site are permitted for private, non-commercial use only. Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected and marked as such. Should you nevertheless become aware of a copyright infringement, please let us know. Upon becoming aware of infringements, we will remove such content immediately.',
  'Stand:': 'Last updated:',
  'Juli 2026': 'July 2026',
  '. Es gilt jeweils die aktuelle, auf dieser Seite veröffentlichte Fassung.': '. The current version published on this page applies.',
  '. Es gilt jeweils die auf dieser Seite veröffentlichte Fassung.': '. The version published on this page applies.',

  /* Datenschutz */
  'Informationen zur Verarbeitung personenbezogener Daten nach Art. 13 und 14 der Datenschutz-Grundverordnung (DSGVO)': 'Information on the processing of personal data pursuant to Articles 13 and 14 of the General Data Protection Regulation (GDPR)',
  'Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Diese Erklärung informiert Sie darüber, welche Daten beim Besuch dieser Website erhoben werden, zu welchem Zweck und auf welcher Rechtsgrundlage das geschieht und welche Rechte Ihnen zustehen. Diese Website ist bewusst datensparsam gestaltet: Es werden': 'The protection of your personal data is important to us. This policy informs you which data is collected when you visit this website, for what purpose and on what legal basis, and which rights you have. This website is deliberately designed to collect as little data as possible:',
  'keine Analyse-, Tracking- oder Werbe-Cookies': 'no analytics, tracking or advertising cookies',
  'eingesetzt, und es werden': 'are used, and',
  'keine Schriften oder Skripte von externen Servern': 'no fonts or scripts from external servers',
  'nachgeladen.': 'are loaded.',
  '1. Verantwortlicher': '1. Controller',
  'Verantwortlicher im Sinne der DSGVO ist:': 'The controller within the meaning of the GDPR is:',
  'Ein Datenschutzbeauftragter ist gesetzlich nicht bestellt, da die Voraussetzungen des Art. 37 DSGVO bzw. § 38 BDSG nicht vorliegen.': 'No data protection officer has been appointed, as the requirements of Art. 37 GDPR and Section 38 of the German Federal Data Protection Act (BDSG) are not met.',
  '2. Ihre Rechte als betroffene Person': '2. Your rights as a data subject',
  'Ihnen stehen gegenüber dem Verantwortlichen hinsichtlich Ihrer personenbezogenen Daten folgende Rechte zu:': 'You have the following rights vis-à-vis the controller with regard to your personal data:',
  'Auskunft': 'Access',
  '(Art. 15 DSGVO) — ob und welche Daten wir über Sie verarbeiten;': '(Art. 15 GDPR) — whether and which data we process about you;',
  'Berichtigung': 'Rectification',
  '(Art. 16 DSGVO) — unrichtige oder unvollständige Daten;': '(Art. 16 GDPR) — of inaccurate or incomplete data;',
  'Löschung': 'Erasure',
  '(Art. 17 DSGVO), soweit keine gesetzlichen Aufbewahrungspflichten entgegenstehen;': '(Art. 17 GDPR), unless statutory retention obligations prevent this;',
  'Einschränkung der Verarbeitung': 'Restriction of processing',
  '(Art. 18 DSGVO);': '(Art. 18 GDPR);',
  'Datenübertragbarkeit': 'Data portability',
  '(Art. 20 DSGVO);': '(Art. 20 GDPR);',
  'Widerspruch': 'Objection',
  'gegen die Verarbeitung (Art. 21 DSGVO, siehe gesonderter Hinweis unten);': 'to processing (Art. 21 GDPR, see separate notice below);',
  'Widerruf': 'Withdrawal',
  'einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).': 'of consent given, with effect for the future (Art. 7 (3) GDPR).',
  'Zur Ausübung Ihrer Rechte genügt eine formlose Nachricht an die oben genannten Kontaktdaten.': 'To exercise your rights, an informal message to the contact details above is sufficient.',
  '3. Widerspruchsrecht': '3. Right to object',
  'Soweit wir Daten auf Grundlage berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten, haben Sie das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen diese Verarbeitung einzulegen. Wir verarbeiten die betroffenen Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.': 'Where we process data on the basis of legitimate interests (Art. 6 (1)(f) GDPR), you have the right to object to this processing at any time on grounds relating to your particular situation. We will then no longer process the data concerned unless we can demonstrate compelling legitimate grounds that override your interests, rights and freedoms, or the processing serves the establishment, exercise or defence of legal claims.',
  '4. Beschwerderecht bei der Aufsichtsbehörde': '4. Right to lodge a complaint with a supervisory authority',
  'Unbeschadet anderweitiger Rechtsbehelfe haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO) — insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes. Für uns als in Schleswig-Holstein ansässiges Unternehmen ist dies das Unabhängige Landeszentrum für Datenschutz Schleswig-Holstein (ULD), Holstenstraße 98, 24103 Kiel (': 'Without prejudice to any other remedy, you have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR) — in particular in the member state of your habitual residence, place of work or place of the alleged infringement. As a business based in Schleswig-Holstein, the authority responsible for us is the Independent Centre for Privacy Protection Schleswig-Holstein (ULD), Holstenstraße 98, 24103 Kiel, Germany (',
  '5. Rechtsgrundlagen der Verarbeitung': '5. Legal bases for processing',
  'Wir verarbeiten personenbezogene Daten auf Grundlage von Art. 6 Abs. 1 DSGVO: lit. a (Einwilligung), lit. b (Anbahnung/Erfüllung eines Vertrags bzw. vorvertragliche Maßnahmen auf Ihre Anfrage) sowie lit. f (Wahrung berechtigter Interessen, z. B. sicherer und stabiler Betrieb der Website).': 'We process personal data on the basis of Art. 6 (1) GDPR: point (a) (consent), point (b) (initiation/performance of a contract or pre-contractual measures at your request) and point (f) (legitimate interests, e.g. secure and stable operation of the website).',
  '6. Hosting': '6. Hosting',
  'Diese Website wird bei einem externen Dienstleister gehostet:': 'This website is hosted by an external service provider:',
  'IONOS SE, Elgendorfer Straße 57, 56410 Montabaur, Deutschland.': 'IONOS SE, Elgendorfer Straße 57, 56410 Montabaur, Germany.',
  'Der Anbieter verarbeitet in unserem Auftrag die über die Website anfallenden Daten (insbesondere Zugriffsdaten, siehe Ziffer 7) auf Servern innerhalb der Europäischen Union. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und effizienten Bereitstellung). Mit dem Anbieter besteht ein Vertrag über Auftragsverarbeitung gemäß Art. 28 DSGVO, der die vertragskonforme Verarbeitung sicherstellt.': 'On our behalf, the provider processes the data generated via the website (in particular access data, see section 7) on servers within the European Union. The legal basis is Art. 6 (1)(f) GDPR (legitimate interest in secure and efficient provision). A data processing agreement pursuant to Art. 28 GDPR has been concluded with the provider, ensuring processing in compliance with the contract.',
  '7. Server-Logfiles': '7. Server log files',
  'Bei jedem Aufruf dieser Website erhebt der Hosting-Anbieter automatisch Informationen, die Ihr Browser übermittelt, und speichert sie in sogenannten Server-Logfiles. Dies sind insbesondere:': 'Each time this website is accessed, the hosting provider automatically collects information transmitted by your browser and stores it in so-called server log files. This includes in particular:',
  'anonymisierte bzw. gekürzte IP-Adresse des zugreifenden Geräts,': 'the anonymised or shortened IP address of the accessing device,',
  'Datum und Uhrzeit des Zugriffs,': 'date and time of access,',
  'Name und URL der abgerufenen Datei,': 'name and URL of the file accessed,',
  'übertragene Datenmenge und Meldung über den erfolgreichen Abruf,': 'amount of data transferred and notification of successful retrieval,',
  'verwendeter Browsertyp und -version sowie Betriebssystem,': 'browser type and version used, and operating system,',
  'die zuvor besuchte Seite (Referrer-URL).': 'the previously visited page (referrer URL).',
  'Die Verarbeitung erfolgt zur Gewährleistung eines störungsfreien Verbindungsaufbaus, einer komfortablen Nutzung, zur Auswertung der Systemsicherheit und -stabilität sowie zu administrativen Zwecken. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Eine Zusammenführung dieser Daten mit anderen Datenquellen oder eine Nutzung zur Identifizierung Ihrer Person findet nicht statt. Die Logfiles werden nach Ablauf der beim Anbieter üblichen Speicherfrist gelöscht.': 'This processing serves to ensure a smooth connection, convenient use, the evaluation of system security and stability, and administrative purposes. The legal basis is Art. 6 (1)(f) GDPR. This data is not merged with other data sources or used to identify you. The log files are deleted after the provider’s usual retention period.',
  '8. SSL-/TLS-Verschlüsselung': '8. SSL/TLS encryption',
  'Diese Website nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie am „https://" in der Adresszeile und am Schloss-Symbol Ihres Browsers. Dadurch können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.': 'For security reasons, this website uses TLS encryption. You can recognise an encrypted connection by “https://” in the address bar and the padlock symbol in your browser. This prevents third parties from reading the data you transmit to us.',
  '9. Kontaktaufnahme per Telefon oder E-Mail': '9. Contact by phone or email',
  'Wenn Sie uns telefonisch oder per E-Mail kontaktieren, werden Ihre Angaben (z. B. Name, Telefonnummer, E-Mail-Adresse und der Inhalt Ihrer Anfrage) zum Zweck der Bearbeitung Ihres Anliegens und für den Fall von Anschlussfragen verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen / Vertragsanbahnung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung). Die Daten werden gelöscht, sobald sie für die Zweckerreichung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.': 'If you contact us by phone or email, your details (e.g. name, phone number, email address and the content of your enquiry) are processed in order to handle your request and in case of follow-up questions. The legal basis is Art. 6 (1)(b) GDPR (pre-contractual measures / initiation of a contract) or Art. 6 (1)(f) GDPR (legitimate interest in responding). The data is deleted as soon as it is no longer required for the purpose and no statutory retention periods apply.',
  '10. Kontaktformular mit Weiterleitung an WhatsApp': '10. Contact form with forwarding to WhatsApp',
  'Das Kontaktformular auf dieser Website speichert Ihre Eingaben nicht auf unserem Server. Stattdessen werden die von Ihnen eingegebenen Angaben beim Absenden zu einer vorausgefüllten Nachricht zusammengestellt und Ihr Gerät öffnet den Messenger-Dienst': 'The contact form on this website does not store your input on our server. Instead, when you submit it, the details you entered are compiled into a pre-filled message and your device opens the messaging service',
  ', über den Sie die Nachricht selbst und aktiv an uns versenden. Die Übermittlung erfolgt also erst durch Ihr bewusstes Absenden in WhatsApp. Rechtsgrundlage für diese von Ihnen veranlasste Kontaktaufnahme ist Art. 6 Abs. 1 lit. a und lit. b DSGVO. Bitte beachten Sie die Hinweise zu WhatsApp in Ziffer 11. Sie können uns selbstverständlich auch ohne WhatsApp — telefonisch oder per E-Mail — erreichen.': ', through which you actively send the message to us yourself. The data is therefore only transmitted when you deliberately send it in WhatsApp. The legal basis for this contact initiated by you is Art. 6 (1)(a) and (b) GDPR. Please note the information on WhatsApp in section 11. You can of course also reach us without WhatsApp — by phone or email.',
  '11. WhatsApp': '11. WhatsApp',
  'Wir bieten die Kontaktaufnahme über den Messenger-Dienst WhatsApp an (Verlinkungen sowie die in Ziffer 10 beschriebene Formular-Funktion). Anbieter ist die WhatsApp Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland, ein Unternehmen der Meta-Unternehmensgruppe. Wenn Sie uns über WhatsApp kontaktieren, werden die von Ihnen übermittelten Daten (insbesondere Ihre Mobilfunknummer und der Nachrichteninhalt) durch WhatsApp verarbeitet. Dabei kann es zu einer Übermittlung von Daten in Drittländer, insbesondere in die USA, kommen. Für die USA besteht ein Angemessenheitsbeschluss der EU-Kommission (EU-US Data Privacy Framework). Auf Art und Umfang der Datenverarbeitung durch WhatsApp haben wir keinen Einfluss. Nähere Informationen finden Sie in der Datenschutzerklärung von WhatsApp:': 'We offer contact via the messaging service WhatsApp (links and the form function described in section 10). The provider is WhatsApp Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Ireland, a company of the Meta group. If you contact us via WhatsApp, the data you transmit (in particular your mobile number and the content of the message) is processed by WhatsApp. This may involve a transfer of data to third countries, in particular the USA. For the USA, an adequacy decision of the EU Commission exists (EU-US Data Privacy Framework). We have no influence on the type and scope of data processing by WhatsApp. Further information can be found in WhatsApp’s privacy policy:',
  '. Die Nutzung von WhatsApp erfolgt freiwillig und auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie durch die aktive Kontaktaufnahme erteilen.': '. Using WhatsApp is voluntary and based on your consent (Art. 6 (1)(a) GDPR), which you give by actively contacting us.',
  '12. Lokal gespeicherte Einstellungen (statt Cookies)': '12. Locally stored settings (instead of cookies)',
  'Diese Website speichert einige Einstellungen ausschließlich lokal in Ihrem Browser (im sogenannten „Local Storage") — es werden dafür keine Cookies gesetzt und keine Daten an uns oder Dritte übertragen. Gespeichert werden:': 'This website stores some settings exclusively locally in your browser (in the so-called “local storage”) — no cookies are set for this and no data is transferred to us or third parties. The following is stored:',
  'Ihre Auswahl von hellem oder dunklem Design,': 'your choice of light or dark design,',
  'Ihre Sprachwahl (Deutsch/Englisch),': 'your language choice (German/English),',
  'Ihre Auswahl beim Hinweis zu lokalen Einstellungen (damit dieser nicht erneut erscheint).': 'your choice in the notice on local settings (so that it does not appear again).',
  'Diese Speicherung ist technisch erforderlich, damit die von Ihnen gewählten Einstellungen erhalten bleiben; sie ist nach § 25 Abs. 2 Nr. 2 des Gesetzes über den Datenschutz und den Schutz der Privatsphäre in der Telekommunikation und bei digitalen Diensten (TDDDG) einwilligungsfrei zulässig. Sie können diese lokal gespeicherten Daten jederzeit über die Einstellungen bzw. den Verlauf Ihres Browsers löschen.': 'This storage is technically necessary so that the settings you have chosen are retained; it is permitted without consent under Section 25 (2) No. 2 of the German Telecommunications and Digital Services Data Protection Act (TDDDG). You can delete this locally stored data at any time via your browser’s settings or history.',
  '13. Keine Tracking- und Werbe-Cookies': '13. No tracking or advertising cookies',
  'Diese Website verwendet keine Cookies oder vergleichbaren Technologien zu Analyse-, Reichweiten- oder Werbezwecken. Es kommen insbesondere keine Dienste wie Google Analytics, Meta-Pixel oder ähnliche Tracking-Werkzeuge zum Einsatz. Es findet keine Erstellung von Nutzungsprofilen statt.': 'This website does not use cookies or comparable technologies for analytics, reach measurement or advertising purposes. In particular, no services such as Google Analytics, Meta Pixel or similar tracking tools are used. No usage profiles are created.',
  '14. Schriftarten und Skripte': '14. Fonts and scripts',
  'Alle auf dieser Website verwendeten Schriftarten sowie das Stylesheet und die Skripte sind lokal auf dem Server dieser Website gespeichert und werden von dort ausgeliefert. Es werden': 'All fonts used on this website, as well as the stylesheet and scripts, are stored locally on this website’s server and delivered from there.',
  'keine externen Dienste': 'No external services',
  'wie Google Fonts, Font-CDNs oder Skript-CDNs eingebunden. Beim Laden der Schriften und Skripte wird Ihre IP-Adresse daher nicht an Dritte übermittelt.': 'such as Google Fonts, font CDNs or script CDNs are integrated. Your IP address is therefore not transmitted to third parties when fonts and scripts are loaded.',
  '15. Speicherdauer': '15. Storage period',
  'Wir verarbeiten personenbezogene Daten nur so lange, wie dies für die jeweiligen Zwecke erforderlich ist. Anfragen, die zu einem Vertrag führen, werden nach Maßgabe der handels- und steuerrechtlichen Aufbewahrungsfristen (in der Regel bis zu 10 Jahre) aufbewahrt. Anfragen ohne Vertragsschluss werden gelöscht, sobald feststeht, dass die Angelegenheit abgeschlossen ist und keine Aufbewahrungspflichten bestehen.': 'We process personal data only for as long as necessary for the respective purposes. Enquiries that lead to a contract are retained in accordance with commercial and tax retention periods (generally up to 10 years). Enquiries without a contract are deleted as soon as it is clear that the matter is closed and no retention obligations apply.',
  '16. Aktualität und Änderung dieser Datenschutzerklärung': '16. Validity and changes to this privacy policy',
  'Diese Datenschutzerklärung ist aktuell gültig. Durch die Weiterentwicklung der Website oder aufgrund geänderter gesetzlicher bzw. behördlicher Vorgaben kann es notwendig werden, sie anzupassen. Es gilt jeweils die auf dieser Seite veröffentlichte Fassung.': 'This privacy policy is currently valid. Further development of the website or changes in legal or regulatory requirements may make it necessary to amend it. The version published on this page applies.',

  /* Bedienelemente (Screenreader, Alt-Texte) */
  'KFZ-Gutachter Yousufi – Startseite': 'KFZ-Gutachter Yousufi – Home',
  'Hauptnavigation': 'Main navigation',
  'Helles oder dunkles Design umschalten': 'Switch between light and dark design',
  'Sprache wechseln (Deutsch/Englisch)': 'Change language (German/English)',
  'Menü öffnen': 'Open menu',
  'Mobile Navigation': 'Mobile navigation',
  'Seitenbereiche': 'Page sections',
  'Schadenakte – Beispielwerte · Muster-Gutachten': 'Damage file – example values · sample report',
  'Logo – Klick für den Crash': 'Logo – click for the crash',
  'KFZ Gutachter – Kfz-Sachverständigenbüro Yousufi': 'KFZ Gutachter – Yousufi vehicle appraisal office',
  'Rechtliches': 'Legal',
  'Schnellkontakt': 'Quick contact',
  'Per WhatsApp kontaktieren': 'Contact via WhatsApp',
  'Cookie-Hinweis': 'Cookie notice'
});


/* ---- Rechtlich angepasste Formulierungen (Dez. 2026) ---- */
Object.assign(I18N_DICT, {
  'Sichern Sie Ihre': 'Secure your',
  'Ansprüche.': 'claims.',
  'Wertminderung.': 'diminished value.',
  'Entschädigung.': 'compensation.',
  'Rechte.': 'rights.',
  'Kostenlos bei unverschuldetem Unfall*': 'Free after a not-at-fault accident*',
  'Jetzt direkt Kontakt aufnehmen und Ihr unabhängiges Unfallgutachten erstellen lassen — die Kosten trägt die gegnerische Versicherung.*': 'Get in touch now and have your independent accident report prepared — the opposing insurer covers the costs.*',
  'Die Gutachterkosten trägt die gegnerische Versicherung.*': 'The assessor’s fee is paid by the opposing insurer.*',
  'Bei Mithaftung oder bei Bagatellschäden (bis ca. 750 €) kann die Kostenübernahme ganz oder teilweise entfallen.': 'In cases of shared liability or minor damage (up to approx. €750), cost coverage may be reduced or excluded.',
  'Bei einem unverschuldeten Unfall (Haftpflichtschaden) trägt die gegnerische Versicherung die Kosten des Gutachtens. Für Sie entstehen dann keine Kosten. Ausnahme: Bei Bagatellschäden (bis ca. 750 €) oder bei Mithaftung kann die Kostenübernahme eingeschränkt sein.': 'After a not-at-fault accident (liability claim) the opposing insurer covers the cost of the report, so you pay nothing. Exception: for minor damage (up to approx. €750) or shared liability, cost coverage may be limited.',
  'Ich sende das Gutachten direkt an die Versicherung und ggf. an Ihren Anwalt — und beantworte Rückfragen zum Gutachten.': 'I send the report directly to the insurer and, if applicable, to your lawyer — and answer any questions about the report.',
  'Übermittlung': 'Submission',
  'Direkt an die Versicherung': 'Straight to the insurer',
  'Direkter Versand': 'Direct submission',
  'Ich reiche das Gutachten bei der Versicherung ein und beantworte alle Rückfragen zum Gutachten.': 'I submit the report to the insurer and answer all questions about it.',
  'Übermittlung des Gutachtens': 'Submitting the report',
  'Ich reiche Ihr Gutachten direkt bei der gegnerischen Versicherung ein und beantworte Rückfragen zum Gutachten — Sie müssen nichts selbst einreichen. Eine Kopie erhalten Sie selbstverständlich auch. Die rechtliche Durchsetzung Ihrer Ansprüche übernimmt auf Wunsch ein Anwalt für Verkehrsrecht.': 'I submit your report directly to the opposing insurer and answer questions about it — you don’t have to submit anything yourself. You will of course receive a copy too. If you wish, a traffic-law attorney will take care of enforcing your claims.'
});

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
  [['placeholder', '[placeholder]'], ['aria-label', '[aria-label]'], ['alt', 'img[alt]']].forEach(([attr, sel]) => {
    document.querySelectorAll(sel).forEach(el => {
      const de = el.getAttribute(attr);
      if (de && I18N_DICT[i18nNorm(de)]) attrRegistry.push({ el, attr, de, en: I18N_DICT[i18nNorm(de)] });
    });
  });
  const setLang = (lang) => {
    document.documentElement.lang = lang;
    registry.forEach(r => { r.n.data = lang === 'en' ? r.en : r.de; });
    attrRegistry.forEach(r => r.el.setAttribute(r.attr, lang === 'en' ? r.en : r.de));
    document.querySelectorAll('.lang-label').forEach(l => { l.textContent = lang === 'en' ? 'DE' : 'EN'; });
    try { localStorage.setItem('yousufi-lang', lang); } catch (e) { /* ok */ }
  };
  let lang = 'de';
  try { lang = localStorage.getItem('yousufi-lang') === 'en' ? 'en' : 'de'; } catch (e) { /* ok */ }
  if (lang === 'en') setLang('en');
  document.querySelectorAll('.lang-toggle').forEach(btn => btn.addEventListener('click', () => setLang(document.documentElement.lang === 'en' ? 'de' : 'en')));
});
