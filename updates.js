// Defer updates during a level or duel so reopening cannot cost a player a turn.
if ('serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:') {
  const sw = navigator.serviceWorker;
  let pending = false;
  function applyRelease() {
    if (!pending || document.hidden) return;
    if (state === 'menu' || state === 'levels') {
      pending = false;
      location.reload();
    } else {
      setTimeout(applyRelease, 1500);
    }
  }
  function checkRelease() {
    if (document.hidden) return;
    if (pending) return applyRelease();
    sw.controller?.postMessage('check-release');
    sw.getRegistration().then(reg => reg?.update()).catch(() => {});
  }
  sw.addEventListener('message', event => {
    if (event.data === 'release-ready' && !pending) {
      pending = true;
      applyRelease();
    }
  });
  sw.register('./sw.js', {scope:'./',updateViaCache:'none'}).catch(console.warn);
  document.addEventListener('visibilitychange', checkRelease);
  window.addEventListener('pageshow', event => { if (event.persisted) checkRelease(); });
  window.addEventListener('online', checkRelease);
}
