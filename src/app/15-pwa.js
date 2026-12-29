  // ------------------------------------------------------------------ application installable et hors connexion
  function buildInstall() {
    if (!document.querySelector('link[rel="manifest"]')) {
      $('#installBtn').hidden = true;
      $('#spaceSel [value="install"]').hidden = true;
      return;
    }
    const dlg = $('#installDlg'), installNow = $('#installNow'), offlineBtn = $('#offlineBtn');
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let deferred = null, registration = null, preparing = false;
    const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

    function syncInstall() {
      const installed = standalone();
      $('#installBtn').hidden = installed;
      $('#spaceSel [value="install"]').hidden = installed;
      $('#installState').textContent = installed ? 'L’application est installée sur cet appareil.' : '';
      installNow.hidden = !deferred || installed;
      if (installed) return;
      if (ios) $('#installHelp').textContent = 'Dans Safari, touchez Partager, puis « Ajouter à l’écran d’accueil ». L’icône Atelier Khattat apparaîtra avec vos autres applications.';
      else if (deferred) $('#installHelp').textContent = 'Touchez « Installer » : l’icône Atelier Khattat sera ajoutée à votre écran d’accueil et l’atelier s’ouvrira en plein écran.';
      else $('#installHelp').textContent = 'Dans le menu du navigateur, choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ». Sur Android, ce menu se trouve souvent derrière les trois points.';
    }

    async function prepareOffline() {
      if (preparing) return;
      preparing = true;
      offlineBtn.disabled = true;
      $('#offlineProgress').hidden = false;
      $('#offlineState').textContent = 'Préparation des styles pour une utilisation hors connexion…';
      try {
        registration = registration || await navigator.serviceWorker.ready;
        registration.active.postMessage({ type: 'CACHE_ALL' });
      } catch (e) {
        $('#offlineState').textContent = 'La préparation hors connexion n’est pas disponible dans ce navigateur.';
        offlineBtn.disabled = false;
        preparing = false;
      }
    }

    $('#installBtn').addEventListener('click', () => { syncInstall(); openDialog(dlg); });
    $('#installClose').addEventListener('click', () => closeDialog(dlg));
    installNow.addEventListener('click', async () => {
      prepareOffline();
      if (!deferred) return;
      const prompt = deferred;
      deferred = null;
      syncInstall();
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === 'accepted') status('Atelier Khattat est en cours d’installation.');
    });
    offlineBtn.addEventListener('click', prepareOffline);
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      deferred = event;
      syncInstall();
    });
    window.addEventListener('appinstalled', () => {
      deferred = null;
      $('#installState').textContent = 'L’application est installée sur cet appareil.';
      installNow.hidden = true;
      status('Atelier Khattat est installé. Vous pouvez maintenant l’ouvrir depuis son icône.');
      prepareOffline();
    });
    navigator.serviceWorker.addEventListener('message', event => {
      const d = event.data;
      if (!d || d.type !== 'offline-progress') return;
      $('#offlineProgress').max = d.total;
      $('#offlineProgress').value = d.done;
      $('#offlineProgress').hidden = d.state === 'ready';
      if (d.state === 'ready') {
        $('#offlineState').textContent = 'Tous les styles sont prêts : l’application fonctionne sans connexion.';
        offlineBtn.textContent = 'Application prête hors connexion';
        offlineBtn.disabled = true;
        preparing = false;
      } else if (d.state === 'error') {
        $('#offlineState').textContent = 'Certains fichiers n’ont pas pu être préparés. Vérifiez la connexion puis réessayez.';
        offlineBtn.textContent = 'Réessayer la préparation';
        offlineBtn.disabled = false;
        preparing = false;
      } else {
        $('#offlineState').textContent = 'Préparation hors connexion : ' + d.done + ' / ' + d.total + ' fichiers.';
      }
    });
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').then(reg => {
        registration = reg;
        if (standalone()) prepareOffline();
      }).catch(() => {
        $('#offlineState').textContent = 'L’installation et le hors connexion nécessitent d’ouvrir l’atelier depuis son adresse HTTPS.';
      });
    } else {
      offlineBtn.disabled = true;
      $('#offlineState').textContent = 'Ce navigateur ne permet pas l’utilisation hors connexion.';
    }
    syncInstall();
  }
  buildInstall();
