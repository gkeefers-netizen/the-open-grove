/* The Open Grove — simple cookie/analytics consent banner.
   Remembers the visitor's choice in localStorage. Analytics in use
   (Google Analytics, Meta Pixel, Microsoft Clarity) are disclosed
   in the Privacy Policy. */
(function () {
  'use strict';
  var KEY = 'og-consent-v1';
  var choice = null;
  try { choice = window.localStorage.getItem(KEY); } catch (e) { /* private mode */ }

  function applyDecline() {
    window['ga-disable-G-J2MFKQN4EV'] = true;
    try { if (window.fbq) window.fbq('consent', 'revoke'); } catch (e) {}
    try { if (window.clarity) window.clarity('consent', false); } catch (e) {}
  }

  if (choice === 'declined') { applyDecline(); return; }
  if (choice === 'accepted') { return; }

  function show() {
    if (document.getElementById('og-consent')) return;
    var bar = document.createElement('div');
    bar.id = 'og-consent';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookie consent');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;' +
      'max-width:640px;margin:0 auto;padding:14px 16px;border-radius:12px;' +
      'background:#1d2b1f;color:#f3efe4;box-shadow:0 8px 30px rgba(0,0,0,.35);' +
      'font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;' +
      'display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;box-sizing:border-box';
    var text = document.createElement('span');
    text.style.cssText = 'flex:1 1 260px;min-width:0';
    text.innerHTML = 'We use cookies to count visits and improve the site. ' +
      'See our <a href="/privacy.html" style="color:#cfe3b8;text-decoration:underline">Privacy Policy</a>.';
    var btns = document.createElement('span');
    btns.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    function button(label, value, primary) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'cursor:pointer;border-radius:8px;padding:8px 16px;font:inherit;font-weight:600;' +
        (primary
          ? 'background:#cfe3b8;color:#1d2b1f;border:1px solid #cfe3b8'
          : 'background:transparent;color:#f3efe4;border:1px solid #8fa58c');
      b.addEventListener('click', function () {
        try { window.localStorage.setItem(KEY, value); } catch (e) {}
        if (value === 'declined') applyDecline();
        bar.remove();
      });
      return b;
    }
    btns.appendChild(button('Accept', 'accepted', true));
    btns.appendChild(button('Decline', 'declined', false));
    bar.appendChild(text);
    bar.appendChild(btns);
    document.body.appendChild(bar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', show);
  } else {
    show();
  }
})();
