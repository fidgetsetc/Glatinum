importScripts("/baremux/index.js");
importScripts("/uv/uv.bundle.js");
importScripts("/uv/uv.config.js");
importScripts("/uv/uv.sw.js");

const uv = new UVServiceWorker();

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
    if (typeof uv.route === "function" ? uv.route(event) : true) {
      return await uv.fetch(event);
    }
    return await fetch(event.request);
  } catch (err) {
    console.error("[sw-uv] fetch error:", err);
    return new Response("UV Service Worker error: " + (err && err.message ? err.message : err), {
      status: 502,
      headers: { "Content-Type": "text/plain" }
    });
  }
}

self.addEventListener("fetch", event => {
  event.respondWith(handle(event));
});