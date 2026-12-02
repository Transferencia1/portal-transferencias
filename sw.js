/* Portal de Transferências — service worker mínimo, só para o navegador permitir instalar como app.
   Não guarda nada em cache: o portal sempre abre a versão mais nova do GitHub. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><title>Portal de Transferências</title><body style="font-family:system-ui;background:#24282f;color:#fff;display:grid;place-items:center;height:100vh;margin:0"><div style="text-align:center"><h2>Sem conexão com a internet</h2><p>O portal abre assim que a conexão voltar.</p></div>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
