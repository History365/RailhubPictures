/* Homepage feed. Expects these Worker endpoints (JSON):
   GET /api/photos/featured      -> {photo}
   GET /api/photos/recent?limit= -> {photos:[]}
   GET /api/photos/on-this-day   -> {photos:[]}
   GET /api/photos/random        -> {url}
   photo = {url, thumb_url, photographer_url, title, locomotives:[..], location, photographer, photo_date:'YYYY-MM-DD'} */
(function () {
  var API = window.RAILHUB_API_BASE || '';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var get = function (path) {
    return fetch(API + path).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  };
  var fmtDate = function (d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || '');
    return m ? m[2] + '/' + m[3] + '/' + m[1] : '';
  };
  var meta = function (p) {
    return [(p.locomotives || []).join(', '), p.location, p.photographer, fmtDate(p.photo_date)]
      .filter(Boolean).map(esc).join(' · ');
  };
  var card = function (p) {
    return '<a class="photo-card" href="' + esc(p.url) + '"><img loading="lazy" src="' + esc(p.thumb_url) +
      '" alt="' + esc(p.title) + '"><div class="photo-card-body"><h3>' + esc(p.title) + '</h3><p>' + meta(p) + '</p></div></a>';
  };
  var fillGrid = function (id, path, key, empty) {
    var el = $(id);
    get(path).then(function (d) {
      var list = d[key] || [];
      el.innerHTML = list.length ? list.map(card).join('') : '<p class="grid-empty">' + empty + '</p>';
    }).catch(function () { el.innerHTML = '<p class="grid-empty">Could not load photos right now.</p>'; });
  };

  document.addEventListener('DOMContentLoaded', function () {
    fillGrid('latest-photos', '/api/photos/recent?limit=8', 'photos', 'No photos yet.');
    fillGrid('on-this-day', '/api/photos/on-this-day', 'photos', 'No photos for today\'s date yet.');

    get('/api/photos/featured').then(function (d) {
      var p = d.photo; if (!p) throw new Error('none');
      var img = $('featured-img');
      img.src = p.url_large || p.thumb_url; img.alt = p.title; img.hidden = false;
      $('featured-placeholder').hidden = true;
      $('featured-link').href = p.url;
      var t = $('featured-title'); t.textContent = p.title; t.href = p.url;
      var au = $('featured-author'); au.textContent = p.photographer || 'Unknown';
      if (p.photographer_url) au.href = p.photographer_url; else au.removeAttribute('href');
      $('featured-date').textContent = fmtDate(p.photo_date); /* later: link to same-day photos */
    }).catch(function () {});



    $('random-photo').addEventListener('click', function () {
      get('/api/photos/random').then(function (d) { if (d.url) location.href = d.url; }).catch(function () {});
    });
  });
})();