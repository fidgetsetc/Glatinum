importScripts("/baremux/index.js");
importScripts("/scram/scramjet.all.js");

const { ScramjetServiceWorker } = $scramjetLoadWorker();
const scramjet = new ScramjetServiceWorker();

const AD_DOMAINS = new Set([
  "doubleclick.net", "googlesyndication.com", "googleadservices.com",
  "googletagmanager.com", "google-analytics.com", "adservice.google.com",
  "amazon-adsystem.com", "adnxs.com", "adsrvr.org", "criteo.com", "criteo.net",
  "outbrain.com", "taboola.com", "pubmatic.com", "rubiconproject.com",
  "openx.net", "casalemedia.com", "advertising.com", "scorecardresearch.com",
  "quantserve.com", "moatads.com", "media.net", "bidswitch.net",
  "sharethrough.com", "triplelift.com", "mgid.com", "revcontent.com",
  "popads.net", "popcash.net", "propellerads.com", "exoclick.com",
  "juicyads.com", "trafficjunky.net", "adsterra.com", "zedo.com",
  "yieldmo.com", "smartadserver.com", "indexexchange.com", "33across.com",
  "undertone.com", "sovrn.com", "spotxchange.com", "teads.tv",
  "adsafeprotected.com", "demdex.net", "omtrdc.net", "krxd.net",
  "bluekai.com", "rlcdn.com", "branch.io", "adjust.com", "appsflyer.com",
  "mixpanel.com", "hotjar.com", "fullstory.com", "adcolony.com",
  "applovin.com", "unityads.unity3d.com", "chartboost.com", "vungle.com",
  "inmobi.com", "mopub.com", "adroll.com", "buysellads.com", "carbonads.com"
]);

const AD_PATH_RE = /(\/pagead\/|\/adserver\/|\/adsystem\/|\/ads\/|\/popunder|\/vast\.xml|doubleclick\.net|googlesyndication\.com)/i;

let adblockEnabled = null;

async function isAdblockEnabled() {
  if (adblockEnabled !== null) return adblockEnabled;
  try {
    const cache = await caches.open("glatinum-settings");
    const res = await cache.match("/__glatinum_adblock");
    adblockEnabled = res ? (await res.text()) !== "0" : true;
  } catch {
    adblockEnabled = true;
  }
  return adblockEnabled;
}

function isBlockedUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase();
    const parts = host.split(".");
    for (let i = 0; i < parts.length - 1; i++) {
      if (AD_DOMAINS.has(parts.slice(i).join("."))) return true;
    }
    return AD_PATH_RE.test(u.pathname + u.search);
  } catch {
    return false;
  }
}

function getTargetUrl(event) {
  try {
    if (typeof scramjet.decodeUrl === "function") return scramjet.decodeUrl(event.request.url);
    const prefix = (scramjet.config && scramjet.config.prefix) || "/scramjet/";
    const u = new URL(event.request.url);
    if (u.pathname.startsWith(prefix)) {
      const rest = u.pathname.slice(prefix.length) + u.search;
      return (scramjet.codec && scramjet.codec.decode) ? scramjet.codec.decode(rest) : decodeURIComponent(rest);
    }
  } catch {}
  return null;
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", event => {
  if (event.data === "ping" && event.source) {
    event.source.postMessage("pong");
  } else if (event.data && event.data.type === "adblock") {
    adblockEnabled = !!event.data.enabled;
  }
});

function withBufferedRequest(event, req) {
  return new Proxy(event, {
    get(target, prop) {
      if (prop === "request") return req;
      const val = target[prop];
      return typeof val === "function" ? val.bind(target) : val;
    }
  });
}

async function handle(event) {
  try {
    const method = (event.request.method || "GET").toUpperCase();
    const hasBody = method !== "GET" && method !== "HEAD";
    const bodyPromise = hasBody ? event.request.clone().arrayBuffer().catch(() => null) : Promise.resolve(null);

    await scramjet.loadConfig();
    if (scramjet.route(event)) {
      if (event.request.mode !== "navigate" && event.request.destination !== "document" && await isAdblockEnabled()) {
        const target = getTargetUrl(event);
        if (target && isBlockedUrl(target)) {
          if (event.request.destination === "script") {
            return new Response("", { status: 200, headers: { "Content-Type": "application/javascript" } });
          }
          if (event.request.destination === "style") {
            return new Response("", { status: 200, headers: { "Content-Type": "text/css" } });
          }
          return new Response(null, { status: 204 });
        }
      }
      if (hasBody) {
        const buf = await bodyPromise;
        if (buf && buf.byteLength > 0) {
          const headers = new Headers(event.request.headers);
          const rebuilt = new Request(event.request.url, {
            method,
            headers,
            body: buf,
            mode: event.request.mode === "navigate" ? "cors" : event.request.mode,
            credentials: event.request.credentials,
            redirect: event.request.redirect
          });
          return await scramjet.fetch(withBufferedRequest(event, rebuilt));
        }
      }
      return await scramjet.fetch(event);
    }
    if (hasBody) {
      const buf = await bodyPromise;
      if (buf && buf.byteLength > 0) {
        return await fetch(event.request.url, {
          method,
          headers: event.request.headers,
          body: buf,
          mode: event.request.mode === "navigate" ? "cors" : event.request.mode,
          credentials: event.request.credentials,
          redirect: event.request.redirect
        });
      }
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