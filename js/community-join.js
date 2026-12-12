/* KILLERS VIP — Telegram community invitation popup */
(() => {
  'use strict';

  const modal = document.getElementById('community-join-modal');
  const closeButton = document.getElementById('community-modal-close');
  if (!modal || !closeButton) return;

  const dismissedKey = 'killersVipCommunityPopupDismissed';
  let previouslyFocused = null;
  let openTimer = null;

  const wasDismissed = () => {
    try {
      return window.sessionStorage.getItem(dismissedKey) === '1';
    } catch (_) {
      return false;
    }
  };

  const rememberDismissal = () => {
    try {
      window.sessionStorage.setItem(dismissedKey, '1');
    } catch (_) {
      // The popup remains dismissible even when browser storage is unavailable.
    }
  };

  const openModal = () => {
    if (!modal.hidden) return;
    previouslyFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('community-popup-active');
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      closeButton.focus({ preventScroll: true });
    });
  };

  const closeModal = () => {
    if (modal.hidden) return;
    rememberDismissal();
    modal.classList.remove('is-open');
    document.body.classList.remove('community-popup-active');

    window.setTimeout(() => {
      modal.hidden = true;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus({ preventScroll: true });
      }
    }, 280);
  };

  closeButton.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });

  if (!wasDismissed()) {
    openTimer = window.setTimeout(openModal, 420);
  }

  // Avoid leaving a pending timer if the page is being unloaded very early.
  window.addEventListener('pagehide', () => {
    if (openTimer !== null) window.clearTimeout(openTimer);
  }, { once: true });
})();
