importScripts("/baremux/index.js");
importScripts("/scram/scramjet.all.js");

const { ScramjetServiceWorker } = $scramjetLoadWorker();
const scramjet = new ScramjetServiceWorker();

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", event => {
  if (event.data === "ping" && event.source) {
    event.source.postMessage("pong");
  }
});

async function handle(event) {
  try {
    await scramjet.loadConfig();
    if (scramjet.route(event)) {
      return await scramjet.fetch(event);
    }
    return await fetch(event.request);
  } catch (err) {
    console.error("[sw-scramjet] fetch error:", err);
    return new Response("Proxy Service Worker error: " + (err && err.message ? err.message : err), {
      status: 502,
      headers: { "Content-Type": "text/plain" }
    });
  }
}

self.addEventListener("fetch", event => {
  event.respondWith(handle(event));
});