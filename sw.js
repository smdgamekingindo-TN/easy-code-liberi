// EasyCodeJS optional JavaScript keyword transformation service worker.
// The custom "fncton" keyword is transformed only for same-origin JavaScript.
self.addEventListener("install", function(event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function(event) {
  var request = event.request;
  var url = new URL(request.url);

  // Never intercept third-party scripts, worker source, or non-GET requests.
  if (request.method !== "GET" ||
      url.origin !== self.location.origin ||
      !url.pathname.endsWith(".js") ||
      url.pathname === new URL(self.location.href).pathname) {
    return;
  }

  event.respondWith(
    fetch(request).then(function(response) {
      // Preserve errors, redirects, opaque responses, and other non-OK results.
      if (!response.ok || response.type === "opaque" || response.type === "opaqueredirect") {
        return response;
      }
      return response.clone().text().then(function(source) {
        var transformed = source.replace(/\bfncton\b/g, "function");
        if (transformed === source) return response;
        var headers = new Headers(response.headers);
        // The payload changed; these original response metadata are now invalid.
        headers.delete("content-length");
        headers.delete("content-encoding");
        headers.delete("etag");
        headers.delete("content-md5");
        return new Response(transformed, {
          status: response.status,
          statusText: response.statusText,
          headers: headers
        });
      });
    })
  );
});
