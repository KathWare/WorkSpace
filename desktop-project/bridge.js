// KWComment Se inyecta en la ventana local de Tauri; no altera WorkSpace.html.
(() => {
  if (window.top !== window) return;
  const publicKey = "__WORKSPACE_DROPBOX_APP_KEY__";
  if (publicKey) window.WS_DROPBOX_APP_KEY = publicKey;
  const invoke = (name, args) => window.__TAURI__.core.invoke(name, args);
  const fail = error => {
    const status = document.getElementById('statusMessage');
    if (status) status.textContent = 'Windows: ' + String(error?.message || error);
  };
  const timers = new Map();
  const notification = () => window.__TAURI__.notification;
  function arm(notice, at) {
    const pending = timers.get(notice.id);
    if (!pending || pending.notice !== notice) return;
    const remaining = at - Date.now();
    if (remaining > 0) {
      pending.timer = setTimeout(() => arm(notice, at), Math.min(remaining, 2147480000));
      return;
    }
    timers.delete(notice.id);
    Promise.resolve(notification().sendNotification({title: notice.title, body: notice.body})).catch(fail);
  }
  const permissions = async () => ({display: await notification().isPermissionGranted() ? 'granted' : 'prompt'});
  const notifications = {
    checkPermissions: permissions,
    async requestPermissions() {
      if (await notification().isPermissionGranted()) return {display: 'granted'};
      return {display: await notification().requestPermission()};
    },
    async schedule({notifications: notices}) {
      if (!(await notification().isPermissionGranted())) throw Error('Activá los avisos de Windows primero.');
      const validated = notices.map(notice => {
        const at = new Date(notice.schedule?.at).getTime();
        if (!Number.isFinite(at) || !Number.isInteger(notice.id)) throw Error('Aviso inválido.');
        return {notice, at};
      });
      for (const {notice, at} of validated) {
        clearTimeout(timers.get(notice.id)?.timer);
        timers.set(notice.id, {notice}); arm(notice, at);
      }
    },
    async cancel({notifications: notices}) {
      for (const {id} of notices) { clearTimeout(timers.get(id)?.timer); timers.delete(id); }
    },
    async getPending() { return {notifications: [...timers.values()].map(x => ({id:x.notice.id}))}; },
  };
  const openExternal = async ({url}) => {
    const target = new URL(url);
    if (!['http:', 'https:'].includes(target.protocol)) throw Error('El enlace debe ser HTTP o HTTPS.');
    return invoke('ws_open_external', {url: target.href});
  };
  window.wsDesktop = Object.freeze({
    platform: 'windows', notifications,
    // KWComment El selector nativo escribe texto UTF-8 o bytes PDF codificados en base64.
    saveDocument: ({content, name, mime, encoding}) => invoke('ws_save_document', {content, name, mime, encoding:encoding||'utf8'}),
    openExternal,
  });
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || event.defaultPrevented) return;
    const url = new URL(link.href, location.href);
    if (['http:', 'https:'].includes(url.protocol) && url.origin !== location.origin) {
      event.preventDefault(); openExternal({url: url.href}).catch(fail);
    }
  }, true);
  window.open = url => { openExternal({url}).catch(fail); return null; };
  window.addEventListener('pagehide', () => {
    for (const pending of timers.values()) clearTimeout(pending.timer);
    timers.clear();
  });
})();
