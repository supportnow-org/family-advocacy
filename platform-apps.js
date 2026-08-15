/* ──────────────────────────────────────────────
   SupportNow platform registry for Family Advocacy.

   Every page carries the nav pill, the offcanvas and the footer as plain
   markup, so their links stay crawlable. Only the platform switcher is built
   here — that is the part that changes when an app is added or renamed, and
   this is the one file to edit when it does.

   Emergency Contact is held back until it is announced; FundingCoach has no
   public URL yet. Both are a one-line addition when they are ready.
   ────────────────────────────────────────────── */

(function () {
  'use strict';

  var KEY = 'advocacy';
  var PLATFORM = 'https://www.supportnow.org';

  var FEATURESETS = [
    { key: 'giving',  name: 'Giving',  icon: 'fa-hand-holding-heart', url: PLATFORM + '/giving',
      desc: 'Fundraising w/o all the fees.',          base: '#059669', tint: '#ecfdf5' },
    { key: 'meals',   name: 'Meals',   icon: 'fa-utensils',           url: PLATFORM + '/meals',
      desc: 'Organize mealtrains and gift cards.',    base: '#0d5da8', tint: '#e8f1fa' },
    { key: 'todos',   name: 'Todos',   icon: 'fa-list-check',         url: PLATFORM + '/todos',
      desc: 'Let supporters lend a hand.',            base: '#f97316', tint: '#fff7ed' },
    { key: 'updates', name: 'Updates', icon: 'fa-tower-broadcast',    url: PLATFORM + '/updates',
      desc: 'Tell everyone once, on your own terms.', base: '#8b5cf6', tint: '#f5f3ff' }
  ];

  var APPS = [
    { key: 'grants',   name: 'Grants',   icon: 'fa-hand-holding-dollar', url: 'https://grants.supportnow.org' },
    { key: 'podcast',  name: 'Podcast',  icon: 'fa-microphone-lines',    url: PLATFORM + '/podcast' },
    { key: 'advocacy', name: 'Advocacy', icon: 'fa-people-roof',         url: PLATFORM + '/advocacy' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function each(sel, fn) { [].forEach.call(document.querySelectorAll(sel), fn); }

  var featureHTML = FEATURESETS.map(function (f) {
    return '<a href="' + esc(f.url) + '" class="v2-feature"' +
             ' style="--f-base:' + esc(f.base) + ';--f-tint:' + esc(f.tint) + '">' +
             '<span class="v2-feature-ico"><i class="fa-solid ' + esc(f.icon) + '"></i></span>' +
             '<span>' +
               '<span class="v2-feature-name">' + esc(f.name) + '</span>' +
               '<p class="v2-feature-desc">' + esc(f.desc) + '</p>' +
             '</span>' +
           '</a>';
  }).join('');

  var appHTML = APPS.map(function (a) {
    var here = a.key === KEY;
    return '<a href="' + esc(a.url) + '" class="v2-app' + (here ? ' is-current' : '') + '">' +
             '<i class="fa-solid ' + esc(a.icon) + '" style="color:' + esc(a.base || '') + '"></i>' +
             '<span class="v2-app-name">' + esc(a.name) + '</span>' +
             (here ? '<span class="v2-here">You are here</span>' : '') +
           '</a>';
  }).join('');

  var otherHTML = FEATURESETS.concat(APPS).filter(function (a) { return a.key !== KEY; })
    .map(function (a) {
      return '<a href="' + esc(a.url) + '"><i class="fa-solid ' + esc(a.icon) + '"></i>' +
             esc(a.name) + '</a>';
    }).join('');

  each('.v2-features', function (n) { n.innerHTML = featureHTML; });
  each('.v2-apps',     function (n) { n.innerHTML = appHTML; });
  each('.pf-oc-apps',  function (n) { n.innerHTML = otherHTML; });

  /* Footer share field. execCommand is the fallback for browsers that refuse
     the async clipboard API outside a secure context. */
  var btn = document.getElementById('pfShareCopy');
  var field = document.getElementById('pfShareUrl');
  if (btn && field) {
    btn.addEventListener('click', function () {
      field.select();
      field.setSelectionRange(0, 99999);
      var done = function () {
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
      };
      var fallback = function () { try { document.execCommand('copy'); done(); } catch (e) {} };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(field.value).then(done, fallback);
      } else {
        fallback();
      }
    });
  }
})();
