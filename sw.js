// Desliga o app antigo deste endereço: apaga o cache, se desregistra e recarrega as abas, que caem no
// redirecionamento para https://enxoval-xubirubi.web.app/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) await caches.delete(key);
  await self.registration.unregister();
  for (const client of await self.clients.matchAll({type: 'window'})) client.navigate(client.url);
})()));
