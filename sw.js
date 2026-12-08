const SB_URL = 'https://mehnlxmztmfkkxfmznpa.supabase.co';
const SB_KEY = 'sb_publishable_gLpuotyWzcDcsHsPx6bztA_UeeElc4E';

self.addEventListener('push', function (event) {
  let data = { title: 'Bonny', body: '' };
  try { data = event.data.json(); } catch (e) {
    if (event.data) data.body = event.data.text();
  }
  const title = data.title || 'Bonny';
  const options = {
    body: data.body || '',
    icon: 'img/icon-192.png',
    badge: 'img/icon-192.png'
  };
  // Acuse de recibo (08/12/2026): apunta en Supabase que el aviso ha llegado a este móvil
  const acuse = (shown) => data.msgId ? fetch(SB_URL + '/rest/v1/push_receipts', {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ msg_id: data.msgId, shown })
  }).catch(() => {}) : Promise.resolve();
  event.waitUntil(
    self.registration.showNotification(title, options)
      .then(() => acuse(true), () => acuse(false))
  );
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('./');
    })
  );
});
