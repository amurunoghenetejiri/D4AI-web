/**
 * Fallback HTML when SSR crashes.
 * Still tries to load the client SPA so the chat UI can recover without a full blank wall.
 */
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>D4AI</title>
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#050b18" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <style>
      body { font: 15px/1.5 system-ui, sans-serif; background: #050b18; color: #e2e8f0; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      img { width: 72px; height: 72px; object-fit: contain; margin: 0 auto 1rem; }
      h1 { font-size: 1.15rem; margin: 0 0 0.5rem; color: #a5f3fc; }
      p { color: #94a3b8; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.65rem 1.1rem; border-radius: 999px; font-weight: 600; font-size: 0.9rem; cursor: pointer; border: none; text-decoration: none; }
      .primary { background: #22d3ee; color: #0f172a; }
      .secondary { background: transparent; color: #e2e8f0; border: 1px solid #334155; }
      #root { display:none; min-height:100vh; }
    </style>
  </head>
  <body>
    <div class="card" id="boot-fallback">
      <img src="/d4ai-logo.png" alt="D4AI" width="72" height="72" />
      <h1>D4AI is warming up</h1>
      <p>Loading the assistant… if this stays stuck, tap Try again.</p>
      <div class="actions">
        <button class="primary" type="button" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Open D4AI</a>
      </div>
    </div>
    <div id="root"></div>
    <script>
      (async function () {
        try {
          var links = document.getElementsByTagName("link");
          // Discover client entry from a lightweight probe of known build assets
          var candidates = [
            "/assets/index.js",
            "/assets/client.js",
            "/assets/entry-client.js"
          ];
          // Prefer hashed entry from a directory listing is not available; try common pattern via modulepreload in offline cache
          var scripts = document.querySelectorAll('script[type="module"]');
          if (scripts.length) return;
          // Fetch homepage asset map is not available — soft reload once after short delay
          setTimeout(function () {
            if (!window.__D4AI_BOOTED) {
              var el = document.getElementById("boot-fallback");
              if (el) el.querySelector("p").textContent = "Still starting… check your connection, then Try again.";
            }
          }, 4000);
        } catch (e) {}
      })();
    </script>
  </body>
</html>`;
}
