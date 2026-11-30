// Accessible case-study pop-ups using native <dialog>.
// Esc, the × button and clicking the backdrop close; focus is trapped,
// then returned to the "Read more" button; the page behind is scroll-locked.
(function () {
  var lastTrigger = null;
  var FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

  function open(dlg, trigger) {
    lastTrigger = trigger || null;
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    document.documentElement.classList.add('modal-open');
    dlg.scrollTop = 0;
    var close = dlg.querySelector('.close');
    if (close) close.focus();
  }

  function close(dlg) {
    if (typeof dlg.close === 'function') dlg.close();
    else { dlg.removeAttribute('open'); onClosed(); }
  }

  function onClosed() {
    document.documentElement.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
    lastTrigger = null;
  }

  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dlg = document.getElementById(btn.getAttribute('data-open'));
      if (dlg) open(dlg, btn);
    });
  });

  document.querySelectorAll('dialog.modal').forEach(function (dlg) {
    dlg.querySelector('.close').addEventListener('click', function () { close(dlg); });
    // Click on the backdrop (outside .modal-in) closes.
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(dlg); });
    dlg.addEventListener('close', onClosed);
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && typeof dlg.close !== 'function') { close(dlg); return; }
      if (e.key !== 'Tab') return;
      var f = dlg.querySelectorAll(FOCUSABLE);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  });
})();
