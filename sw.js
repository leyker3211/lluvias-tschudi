// La app se mudó a https://ucp-chanchan.github.io/ (30-nov-2026).
// Este reemplaza al service worker viejo: borra lo guardado, se da de baja y lleva las ventanas abiertas a la dirección nueva.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) { try { c.navigate('https://ucp-chanchan.github.io/'); } catch (err) {} }
})()));
