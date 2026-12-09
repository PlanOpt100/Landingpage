// Zoho PageSense, loaded only after statistics consent (see consent.js).
// The vendor snippet's anti-flicker step (page hidden for up to 10 s) was removed on purpose.
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://cdn-eu.pagesense.io/js/germancertgermantrustmark/8c62a9af2cee4617820db472a892d095.js';
  var holder = document.getElementById('pagesenseCode');
  var nonce = holder && holder.getAttribute('nonce');
  if (nonce) s.setAttribute('nonce', nonce);
  document.head.appendChild(s);
})();
