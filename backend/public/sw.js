if (!self.define) {
  let e,
    n = {};
  const i = (i, o) => (
    (i = new URL(i + ".js", o).href),
    n[i] ||
      new Promise((n) => {
        if ("document" in self) {
          const e = document.createElement("script");
          (e.src = i), (e.onload = n), document.head.appendChild(e);
        } else (e = i), importScripts(i), n();
      }).then(() => {
        let e = n[i];
        if (!e) throw new Error(`Module ${i} didn’t register its module`);
        return e;
      })
  );
  self.define = (o, s) => {
    const r =
      e ||
      ("document" in self ? document.currentScript.src : "") ||
      location.href;
    if (n[r]) return;
    let c = {};
    const f = (e) => i(e, r),
      d = { module: { uri: r }, exports: c, require: f };
    n[r] = Promise.all(o.map((e) => d[e] || f(e))).then((e) => (s(...e), c));
  };
}
define(["./workbox-54f7bae5"], function (e) {
  "use strict";
  self.skipWaiting(),
    e.clientsClaim(),
    e.precacheAndRoute(
      [
        { url: "assets/index-Bzc_YTzR.css", revision: null },
        { url: "assets/index-W0O9OmFd.js", revision: null },
        { url: "assets/workbox-window.prod.es5-CwtvwXb3.js", revision: null },
        { url: "index.html", revision: "930579ab5eba7386ff12ac4acb38c150" },
        {
          url: "icons/ChefAnia_icon-128x128.png",
          revision: "57a5dfe4d7c410bea0a229b1e1bc6ef0",
        },
        {
          url: "icons/ChefAnia_icon-144x144.png",
          revision: "b7d4e2fd555294171240c5dde0632483",
        },
        {
          url: "icons/ChefAnia_icon-152x152.png",
          revision: "576eb74b101ae19d04511b0dbf81335d",
        },
        {
          url: "icons/ChefAnia_icon-192x192.png",
          revision: "78a150e292000a94a1a5945c536ee4d1",
        },
        {
          url: "icons/ChefAnia_icon-256x256.png",
          revision: "ea1fdefb3ffeecdef4e18276a5598454",
        },
        {
          url: "icons/ChefAnia_icon-384x384.png",
          revision: "28272b7f048ba57b4486af5c0cc40654",
        },
        {
          url: "icons/ChefAnia_icon-48x48.png",
          revision: "50196b85258d2382a880a9b420559798",
        },
        {
          url: "icons/ChefAnia_icon-512x512.png",
          revision: "aff6d83daf95e970caf142716e4fe155",
        },
        {
          url: "icons/ChefAnia_icon-72x72.png",
          revision: "1dc2910e4afd1992249fd73439f99ad5",
        },
        {
          url: "icons/ChefAnia_icon-96x96.png",
          revision: "a2da2e4ce2e649a8409056de4b546c48",
        },
        {
          url: "manifest.webmanifest",
          revision: "dfd33f9b34ed42c4029530d70bdbbdb7",
        },
      ],
      {}
    ),
    e.cleanupOutdatedCaches(),
    e.registerRoute(
      new e.NavigationRoute(e.createHandlerBoundToURL("index.html"))
    ),
    e.registerRoute("*", new e.CacheFirst(), "GET");
});
