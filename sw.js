/* MotoAlDía v2: service worker mínimo. No guarda la app en caché (así siempre ves la última versión);
   solo muestra un aviso si abres la app sin conexión. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).catch(()=>fetch(e.request)).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MotoAlDía</title><body style="font-family:system-ui;background:#1B2023;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px"><div><h1 style="color:#F2C200">Sin conexión</h1><p>MotoAlDía necesita internet para abrirse. Vuelve a intentarlo cuando tengas cobertura.</p></div>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
