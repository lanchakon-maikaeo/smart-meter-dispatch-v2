// The app moved to https://smart-meter-dispatch-v2.vercel.app/. Drop the old offline copy, then reload into the redirect page.
self.oninstall = () => self.skipWaiting();
self.onactivate = event => event.waitUntil((async () => {
  for (const name of await caches.keys()) await caches.delete(name);
  await self.registration.unregister();
  for (const client of await self.clients.matchAll({type: 'window'})) client.navigate(client.url);
})());
