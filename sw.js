// Service worker minimo: permite instalar la app en el movil. No guarda nada en cache:
// la app siempre se carga de la red (asi cada version nueva llega al momento).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
