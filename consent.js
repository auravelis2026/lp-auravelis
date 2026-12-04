/* AURAVELIS landing pages - cookie consent (2026-12-04). One choice for all pages on lp.auravelis.eu (localStorage lp_consent, 180 days).
   Layer 1: "Accept all" + "Settings". Layer 2: toggles + "Save choice" / "Accept all" / "Reject all".
   Until marketing consent the Meta pixel runs with fbq('consent','revoke') (set inline before fbq('init')), and no click data is stored. */
(function () {
  var KEY = 'lp_consent', DAYS = 180;
  var path = (location.pathname.split('/')[1] || '').toLowerCase();
  var lang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
  var cc = ({ sk: 'sk', cz: 'cz', hu: 'hu' })[path] || ({ sk: 'sk', cs: 'cz', hu: 'hu' })[lang] || 'sk';
  var T = {
    sk: { t: 'Cookies a súkromie', p: 'Používame cookies, aby stránka fungovala správne a aby sme ti ukazovali ponuky, ktoré ťa naozaj zaujímajú.',
      acc: 'Prijať všetko', set: 'Nastavenia', save: 'Uložiť výber', rej: 'Odmietnuť všetko', more: 'Viac o ochrane súkromia',
      n: ['Nevyhnutné', 'Potrebné, aby stránka a objednávka fungovali. Vždy zapnuté.'],
      a: ['Štatistické', 'Pomáhajú nám pochopiť, ako sa stránka používa, aby sme ju mohli zlepšovať.'],
      m: ['Marketingové', 'Meta pixel: meranie reklám a zobrazovanie relevantných ponúk na Facebooku a Instagrame.'] },
    cz: { t: 'Cookies a soukromí', p: 'Používáme cookies, aby stránka fungovala správně a abychom ti ukazovali nabídky, které tě opravdu zajímají.',
      acc: 'Přijmout vše', set: 'Nastavení', save: 'Uložit výběr', rej: 'Odmítnout vše', more: 'Více o ochraně soukromí',
      n: ['Nezbytné', 'Potřebné, aby stránka a objednávka fungovaly. Vždy zapnuté.'],
      a: ['Statistické', 'Pomáhají nám pochopit, jak se stránka používá, abychom ji mohli zlepšovat.'],
      m: ['Marketingové', 'Meta pixel: měření reklam a zobrazování relevantních nabídek na Facebooku a Instagramu.'] },
    hu: { t: 'Sütik és adatvédelem', p: 'Sütiket használunk, hogy az oldal megfelelően működjön, és hogy olyan ajánlatokat mutassunk, amelyek tényleg érdekelnek.',
      acc: 'Összes elfogadása', set: 'Beállítások', save: 'Kiválasztottak mentése', rej: 'Összes elutasítása', more: 'Adatvédelmi tájékoztató',
      n: ['Szükséges', 'Az oldal és a rendelés működéséhez kell. Mindig bekapcsolva.'],
      a: ['Statisztikai', 'Segítenek megérteni, hogyan használják az oldalt, hogy fejleszthessük.'],
      m: ['Marketing', 'Meta pixel: hirdetésmérés és releváns ajánlatok a Facebookon és az Instagramon.'] }
  }[cc];
  var privacy = 'https://' + cc + '.auravelis.eu/policies/privacy-policy';

  function read() { try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); if (c && c.v === 1 && Date.now() - c.t < DAYS * 864e5) return c; } catch (e) {} return null; }
  function apply(c) {
    window.__lpConsent = c;
    try { if (window.fbq) fbq('consent', c && c.m ? 'grant' : 'revoke'); } catch (e) {}
    if (c && c.m) { /* keep the ad click for the order attributes only after consent */
      try { var q = new URLSearchParams(location.search);
        [['fbclid', 'lp_fbclid'], ['utm_content', 'lp_utm_content'], ['utm_campaign', 'lp_utm_campaign']].forEach(function (p) {
          var v = q.get(p[0]); if (v) sessionStorage.setItem(p[1], String(v).slice(0, 300)); }); } catch (e) {}
    }
    try { document.dispatchEvent(new CustomEvent('lp-consent', { detail: c })); } catch (e) {}
  }
  function save(a, m) {
    var c = { v: 1, a: !!a, m: !!m, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    apply(c); close();
  }
  window.lpConsentOpen = function () { show(true); };

  var root;
  function css() {
    var s = document.createElement('style');
    s.textContent =
      '#lpc{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;justify-content:center;padding:0 10px 10px;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
      '#lpc .b{pointer-events:auto;width:100%;max-width:520px;background:#fff;color:#1b1b1b;border-radius:16px;box-shadow:0 -4px 30px rgba(0,0,0,.18);padding:14px 16px 12px;font-size:13.5px;line-height:1.45}' +
      '#lpc h4{margin:0 0 4px;font-size:15px;font-weight:800}#lpc p{margin:0 0 10px;color:#444}' +
      '#lpc .acc{display:block;width:100%;border:0;border-radius:11px;background:#16a34a;color:#fff;font-size:16px;font-weight:800;padding:13px 14px;cursor:pointer}' +
      '#lpc .row{display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:10px}' +
      '#lpc .lnk{background:none;border:0;padding:4px 0;color:#555;font-size:13px;text-decoration:underline;cursor:pointer}' +
      '#lpc a{color:#555;font-size:12px}' +
      '#lpc .cat{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;border-top:1px solid #eee;padding:9px 0}' +
      '#lpc .cat b{display:block;font-size:13.5px}#lpc .cat span{display:block;color:#666;font-size:12.5px}' +
      '#lpc .sw{position:relative;flex:none;width:42px;height:24px;margin-top:2px}#lpc .sw input{opacity:0;width:0;height:0}' +
      '#lpc .sw i{position:absolute;inset:0;border-radius:24px;background:#ccc;transition:.15s}#lpc .sw i:before{content:"";position:absolute;width:18px;height:18px;left:3px;top:3px;border-radius:50%;background:#fff;transition:.15s}' +
      '#lpc .sw input:checked+i{background:#16a34a}#lpc .sw input:checked+i:before{transform:translateX(18px)}#lpc .sw input:disabled+i{opacity:.55}' +
      '#lpc .btns{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}#lpc .btns button{flex:1 1 30%;border-radius:10px;padding:11px 8px;font-size:13.5px;font-weight:700;cursor:pointer}' +
      '#lpc .sec{background:#fff;border:1px solid #bbb;color:#222}#lpc .btns .acc{flex:1 1 100%;font-size:15px}';
    document.head.appendChild(s);
  }
  function sw(id, on, dis) { return '<label class="sw"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '><i></i></label>'; }
  function close() { if (root) { root.remove(); root = null; } }
  function show(settings) {
    close(); if (!document.getElementById('lpc-css')) { css(); }
    root = document.createElement('div'); root.id = 'lpc'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', T.t);
    var c = read() || { a: false, m: false };
    root.innerHTML = '<div class="b">' + (settings
      ? '<h4>' + T.set + '</h4>' +
        '<div class="cat"><div><b>' + T.n[0] + '</b><span>' + T.n[1] + '</span></div>' + sw('lpc-n', true, true) + '</div>' +
        '<div class="cat"><div><b>' + T.a[0] + '</b><span>' + T.a[1] + '</span></div>' + sw('lpc-a', c.a) + '</div>' +
        '<div class="cat"><div><b>' + T.m[0] + '</b><span>' + T.m[1] + '</span></div>' + sw('lpc-m', c.m) + '</div>' +
        '<div class="btns"><button class="acc" data-k="all">' + T.acc + '</button><button class="sec" data-k="save">' + T.save + '</button><button class="sec" data-k="rej">' + T.rej + '</button></div>' +
        '<div class="row"><a href="' + privacy + '" target="_blank" rel="noopener">' + T.more + '</a></div>'
      : '<h4>' + T.t + '</h4><p>' + T.p + '</p><button class="acc" data-k="all">' + T.acc + '</button>' +
        '<div class="row"><button class="lnk" data-k="set">' + T.set + '</button><a href="' + privacy + '" target="_blank" rel="noopener">' + T.more + '</a></div>') + '</div>';
    root.addEventListener('click', function (e) {
      var k = e.target && e.target.getAttribute && e.target.getAttribute('data-k'); if (!k) return;
      if (k === 'all') save(true, true);
      else if (k === 'set') show(true);
      else if (k === 'rej') save(false, false);
      else if (k === 'save') save(document.getElementById('lpc-a').checked, document.getElementById('lpc-m').checked);
    });
    (document.body || document.documentElement).appendChild(root);
  }
  function footLink() { /* a small way back to the settings at the very end of the page (withdrawing consent must stay easy) */
    try { var p = document.createElement('p'); p.style.cssText = 'text-align:center;font:12px system-ui,sans-serif;margin:10px 0 96px;';
      var a = document.createElement('a'); a.href = '#'; a.textContent = T.t; a.style.color = '#888';
      a.addEventListener('click', function (e) { e.preventDefault(); show(true); }); p.appendChild(a); document.body.appendChild(p); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', footLink); else footLink();
  var c = read();
  apply(c);
  if (!c) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { show(false); }); else show(false); }
})();
