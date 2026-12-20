// Runs in <head> before the first paint. Kept as a file (not inline) so the security policy can block all inline scripts.
      // Pick dark or light mode before the first paint, so the page doesn't flash.
      (function () { var t; try { t = localStorage.getItem("trex-theme"); } catch (e) {} if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; document.documentElement.dataset.theme = t; })();

      // Christmas and New Year look: on from 1 December to 6 January (visitor's own date), off the rest of the year.
      // Add ?season=xmas or ?season=off to the address to preview it either way.
      (function () { var d = new Date(), m = d.getMonth(), on = m === 11 || (m === 0 && d.getDate() <= 6), q = /[?&]season=(xmas|off)\b/.exec(location.search); if (q) on = q[1] === "xmas"; if (on) document.documentElement.classList.add("xmas"); })();

      // Google Analytics (GA4). Loads only when VITE_GA_ID is set in .env AND the visitor chose
      // "Accept all" in the cookie banner (stored as trex-consent = all). The banner calls trexLoadGA().
      (function () {
        var m = document.querySelector('meta[name="trex-ga"]'), id = m ? m.getAttribute("content") || "" : "", loaded = false;
        window.trexLoadGA = function () {
          if (loaded || !id || id.indexOf("%") !== -1) return;
          loaded = true;
          var s = document.createElement("script");
          s.async = true;
          s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
          document.head.appendChild(s);
          window.dataLayer = window.dataLayer || [];
          function gtag() { window.dataLayer.push(arguments); }
          window.gtag = gtag;
          gtag("js", new Date());
          gtag("config", id, { anonymize_ip: true });
        };
        try { if (localStorage.getItem("trex-consent") === "all") window.trexLoadGA(); } catch (e) {}
      })();
