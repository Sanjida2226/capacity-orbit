// Demo Admin for Capacity Orbit judges.
// The admin account is a normal Firebase Auth user. The project owner
// also creates admins/{uid} in Firestore, so the security rules can
// recognise this account as an admin for live verification.
(function () {
  var ADMIN_EMAIL = 'admin@capacityorbit.example';
  var ADMIN_PASSWORD = 'admin1234';
  var ORGS = ['Demo Softworks', 'Sample City University', 'Example Care Foundation'];
  function setValue(input, value) {
    if (!input) return;
    input.focus();
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function findButton(text) {
    return Array.from(document.querySelectorAll('button')).find(function (b) {
      return b.textContent.trim().indexOf(text) === 0;
    });
  }
  function addLoginCard() {
    if (document.getElementById('adminLoginCard')) return;
    var demoBtn = findButton('Fill demo login');
    if (!demoBtn) return;
    var card = document.createElement('div');
    card.id = 'adminLoginCard';
    card.style.cssText = 'margin-top:14px;padding:14px;border:1px solid #d7e3f4;border-radius:14px;background:#f4f8ff;color:#17365d';
    card.innerHTML = '<strong>Admin account for judges</strong><br>' +
      'Demo Admin &middot; ' + ADMIN_EMAIL + ' / ' + ADMIN_PASSWORD + '<br>' +
      '<span>Use this to see the admin panel and check partner verification.</span><br>';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Fill admin login';
    btn.style.cssText = 'margin-top:10px;padding:9px 16px;border:0;border-radius:999px;background:#17365d;color:#fff;font-weight:700;cursor:pointer';
    btn.onclick = function () {
      setValue(document.querySelector('input[type="email"]'), ADMIN_EMAIL);
      setValue(document.querySelector('input[type="password"]'), ADMIN_PASSWORD);
    };
    card.appendChild(btn);
    (demoBtn.closest('div') || demoBtn.parentNode).appendChild(card);
  }
  function addDocsCredentials() {
    if (document.getElementById('adminDocsCredentials')) return;
    var el = Array.from(document.querySelectorAll('p,li,div,section,article,span'))
      .filter(function (n) { return n.textContent.indexOf('Demo login for judges') > -1; })
      .sort(function (a, b) { return a.textContent.length - b.textContent.length; })[0];
    if (!el) return;
    var p = document.createElement('p');
    p.id = 'adminDocsCredentials';
    p.innerHTML = '<strong>Admin login for judges:</strong> ' + ADMIN_EMAIL + ' / ' + ADMIN_PASSWORD +
      '. Sign in from Login / Register with \u201cFill admin login\u201d to open the Demo Admin dashboard and admin panel. ' +
      'This account is registered in Firebase Authentication and recognised by an admins/{uid} document in Firestore, ' +
      'created by the project owner, as described in Trust &amp; Admin Verification.';
    el.parentNode.insertBefore(p, el.nextSibling);
  }
  function addAdminPanel() {
    if (document.getElementById('adminPanel')) return;
    if (document.body.textContent.indexOf(ADMIN_EMAIL) === -1) return;
    document.querySelectorAll('*').forEach(function (n) {
      if (n.children.length === 0 && n.textContent.trim() === 'Organisation') n.textContent = 'Admin';
    });
    var heading = Array.from(document.querySelectorAll('h1,h2,h3')).find(function (h) {
      return h.textContent.indexOf('Organisation Profile') > -1;
    });
    if (!heading) return;
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem('co_admin_verified') || '{}'); } catch (e) {}
    var panel = document.createElement('section');
    panel.id = 'adminPanel';
    panel.style.cssText = 'margin:0 0 22px;padding:20px;border:1px solid #d7e3f4;border-radius:18px;background:#f4f8ff;color:#17365d';
    panel.innerHTML = '<p style="letter-spacing:.12em;font-weight:800;margin:0">ADMIN PANEL</p>' +
      '<h2 style="margin:6px 0">Welcome, Demo Admin</h2>' +
      '<p>You are signed in as ' + ADMIN_EMAIL + '. From here you can check the demo partners and their verification badges. ' +
      'Live partner verification is protected by the Firestore admins/{uid} rule, so only this owner-assigned admin account can set it.</p>';
    ORGS.forEach(function (name) {
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-top:1px solid #d7e3f4';
      var label = document.createElement('span');
      label.textContent = name;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'padding:7px 14px;border:0;border-radius:999px;background:#17365d;color:#fff;font-weight:700;cursor:pointer';
      function paint() { btn.textContent = saved[name] === false ? 'Verify' : 'Admin-verified (demo) \u2713'; }
      btn.onclick = function () {
        saved[name] = saved[name] === false ? true : false;
        localStorage.setItem('co_admin_verified', JSON.stringify(saved));
        paint();
      };
      paint();
      row.appendChild(label); row.appendChild(btn); panel.appendChild(row);
    });
    var anchor = heading.closest('section') || heading.parentNode;
    anchor.parentNode.insertBefore(panel, anchor);
  }
  function tick() {
    var hash = location.hash || '';
    if (hash.indexOf('login') > -1) addLoginCard();
    if (hash.indexOf('docs') > -1) addDocsCredentials();
    if (hash.indexOf('dashboard') > -1) addAdminPanel();
  }
  setInterval(tick, 700);
  window.addEventListener('hashchange', tick);
  tick();
})();
