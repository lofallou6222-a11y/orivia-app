document.getElementById('year').textContent = new Date().getFullYear();
let deferredPrompt;
const installBtn = document.getElementById('installBtn');
const installHelp = document.getElementById('installHelp');
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
  installHelp.textContent = 'Tu peux installer ORIVIA APP sur ton téléphone.';
});
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
