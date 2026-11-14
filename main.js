// Accessible case-study modals using native <dialog>.
(function () {
  var lastTrigger = null;

  function open(dlg, trigger) {
    lastTrigger = trigger || null;
    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    document.documentElement.classList.add('modal-open');
    var close = dlg.querySelector('.close');
    if (close) close.focus();
  }

  function close(dlg) {
    if (typeof dlg.close === 'function') dlg.close();
    else { dlg.removeAttribute('open'); onClosed(dlg); }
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
    // Esc is handled natively by <dialog>; restore focus/scroll on any close.
    dlg.addEventListener('close', onClosed);
    // Fallback Esc for browsers without <dialog> support.
    dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape' && typeof dlg.close !== 'function') close(dlg); });
  });
})();
