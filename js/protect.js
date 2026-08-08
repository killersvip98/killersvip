/* ═══════════════════════════════════════
   KILLERS VIP — Source Code Protection
   ═══════════════════════════════════════ */

(function () {
  'use strict';

  /* 1. Block Right-Click Context Menu */
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    return false;
  });

  /* 2. Block Keyboard Shortcuts */
  document.addEventListener('keydown', function (e) {
    // F12 — DevTools
    if (e.key === 'F12' || e.keyCode === 123) {
      e.preventDefault(); return false;
    }
    // Ctrl+Shift+I — DevTools Inspector
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
      e.preventDefault(); return false;
    }
    // Ctrl+Shift+J — DevTools Console
    if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
      e.preventDefault(); return false;
    }
    // Ctrl+Shift+C — DevTools Element Inspector
    if (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
      e.preventDefault(); return false;
    }
    // Ctrl+U — View Page Source
    if (e.ctrlKey && (e.key === 'U' || e.key === 'u')) {
      e.preventDefault(); return false;
    }
    // Ctrl+S — Save Page
    if (e.ctrlKey && (e.key === 'S' || e.key === 's')) {
      e.preventDefault(); return false;
    }
    // Ctrl+A — Select All
    if (e.ctrlKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault(); return false;
    }
    // Ctrl+P — Print (source visible)
    if (e.ctrlKey && (e.key === 'P' || e.key === 'p')) {
      e.preventDefault(); return false;
    }
    // Ctrl+Shift+K — Firefox DevTools
    if (e.ctrlKey && e.shiftKey && (e.key === 'K' || e.key === 'k')) {
      e.preventDefault(); return false;
    }
    // F5 / Ctrl+R — Disable source refresh tricks (optional)
    // Uncomment below if needed:
    // if (e.key === 'F5' || (e.ctrlKey && (e.key === 'R' || e.key === 'r'))) {
    //   e.preventDefault(); return false;
    // }
  });

  /* 3. Block Text Selection */
  document.addEventListener('selectstart', function (e) {
    e.preventDefault(); return false;
  });

  /* 4. Block Drag (prevents image/text drag-copy) */
  document.addEventListener('dragstart', function (e) {
    e.preventDefault(); return false;
  });

  /* 5. DevTools Window Size Detection (detects when DevTools is open) */
  var devtoolsOpen = false;
  var threshold = 160;
  setInterval(function () {
    var widthDiff  = window.outerWidth  - window.innerWidth  > threshold;
    var heightDiff = window.outerHeight - window.innerHeight > threshold;
    if (widthDiff || heightDiff) {
      if (!devtoolsOpen) {
        devtoolsOpen = true;
        document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#060609;color:#f7931a;font-family:Outfit,sans-serif;font-size:1.5rem;text-align:center;flex-direction:column;gap:16px;"><i class="fas fa-shield-alt" style="font-size:3rem;"></i><strong>Access Denied</strong><p style="color:#9898b0;font-size:1rem;">Developer Tools detected. Please close DevTools to continue.</p></div>';
      }
    } else {
      if (devtoolsOpen) {
        devtoolsOpen = false;
        location.reload();
      }
    }
  }, 500);

  /* 6. Console Warning Message */
  console.clear();
  var warning = [
    '%c⚠ STOP! %c This is a protected website.',
    'color:#f7931a;font-size:2rem;font-weight:bold;',
    'color:#fff;font-size:1rem;'
  ];
  console.log.apply(console, warning);
  console.log('%cIf someone told you to paste something here, it is a scam!', 'color:#e53935;font-size:0.9rem;');

  /* 7. Disable CSS user-select via JS (backup) */
  document.documentElement.style.webkitUserSelect = 'none';
  document.documentElement.style.MozUserSelect    = 'none';
  document.documentElement.style.msUserSelect     = 'none';
  document.documentElement.style.userSelect       = 'none';

})();
