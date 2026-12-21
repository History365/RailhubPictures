/* Clerk sign-in plus photo display. Load on every page that needs either. */
(function () {
  var PK = 'pk_test_Y29tbXVuYWwtY2F0LTI1LmNsZXJrLmFjY291bnRzLmRldiQ';
  if (!document.querySelector('[data-clerk-publishable-key]')) {
    var s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.dataset.clerkPublishableKey = PK;
    s.src = 'https://communal-cat-25.clerk.accounts.dev/npm/@clerk/clerk-js@5/dist/clerk.browser.js';
    document.head.appendChild(s);
  }
  var ready = new Promise(function (resolve, reject) {
    var tries = 0, t = setInterval(function () {
      if (window.Clerk) { clearInterval(t); window.Clerk.load().then(function () { resolve(window.Clerk); }, reject); }
      else if (++tries > 200) { clearInterval(t); reject(new Error('Sign-in did not load')); }
    }, 50);
  });
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function date(p) { return p.taken ? p.taken.slice(5, 7) + '/' + p.taken.slice(8) + '/' + p.taken.slice(0, 4) : 'Date unknown'; }
  function link(p) { return 'unit.html?rr=' + encodeURIComponent(p.railroad) + '&num=' + encodeURIComponent(p.unit); }
  function get(query) {
    return fetch('/api/photos?' + query).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function grid(id, query) {
    var box = document.getElementById(id);
    if (!box) return;
    get(query).then(function (list) {
      box.textContent = '';
      if (!list.length) return box.appendChild(el('p', 'grid-empty', 'No photos yet.'));
      list.forEach(function (p) {
        var a = el('a', 'photo-card'), img = el('img'), body = el('div', 'photo-card-body');
        a.href = link(p); img.src = p.url; img.alt = p.title; img.loading = 'lazy';
        body.append(el('h3', '', p.title), el('p', '', date(p) + ' · ' + p.author));
        a.append(img, body); box.appendChild(a);
      });
    }).catch(function () { box.textContent = 'Photos could not be loaded.'; });
  }
  function featured(p) {
    var img = document.getElementById('featured-img');
    if (!img) return;
    var empty = document.getElementById('featured-placeholder');
    img.hidden = !p; empty.hidden = !!p;
    document.getElementById('featured-caption').hidden = !p;
    if (!p) return;
    img.src = p.url; img.alt = p.title;
    document.getElementById('featured-link').href = link(p);
    var t = document.getElementById('featured-title');
    t.textContent = p.title; t.href = link(p);
    var d = document.getElementById('featured-date');
    d.textContent = date(p); d.dateTime = p.taken || '';
    var by = document.querySelectorAll('.featured-info a')[1];
    if (by) { by.textContent = p.author; by.removeAttribute('href'); }
  }
  document.addEventListener('DOMContentLoaded', function () {
    var now = new Date(), md = String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    grid('latest-photos', 'limit=8');
    grid('on-this-day', 'limit=8&md=' + md);
    if (document.getElementById('featured-img')) get('limit=50').then(function (list) {
      var pick = function () { featured(list[Math.floor(Math.random() * list.length)]); };
      pick();
      var b = document.getElementById('random-photo');
      if (b) b.onclick = pick;
    }).catch(function () { featured(); });
    ready.then(function (clerk) {
      var box = document.getElementById('auth-buttons') || document.querySelector('.dh-auth');
      if (box && clerk.user) { box.textContent = ''; var d = el('div'); box.appendChild(d); clerk.mountUserButton(d); }
    });
  });
  window.Railhub = { ready: ready, grid: grid, get: get, link: link };
})();
