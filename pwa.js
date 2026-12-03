(() => {
  'use strict';

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
  }

  let installPrompt;
  let installButton;
  const language = () => document.documentElement.lang === 'en' ? 'en' : 'zh-Hant';

  function addInstallButton() {
    if (installButton) return;
    const header = document.querySelector('header');
    if (!header) return;
    installButton = document.createElement('button');
    installButton.type = 'button';
    installButton.className = 'pwa-install';
    installButton.textContent = language() === 'en' ? 'Install app' : '安裝 App';
    installButton.setAttribute('aria-label', installButton.textContent);
    installButton.addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      installButton.remove();
      installButton = null;
    });
    header.append(installButton);
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    addInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installButton?.remove();
    installButton = null;
  });

  const style = document.createElement('style');
  style.textContent = '.pwa-install{border:1px solid #9db88e;background:#365f45;color:#fff;border-radius:999px;padding:.55rem .85rem;font-weight:700;font-size:.8rem;letter-spacing:.02em;box-shadow:0 3px 0 #335a3c22;cursor:pointer}.pwa-install:hover{background:#294f3c}.pwa-install:focus-visible{outline:3px solid #c2a14d;outline-offset:3px}@media(max-width:850px){.pwa-install{padding:.45rem .7rem;font-size:.75rem}}';
  document.head.append(style);
})();
