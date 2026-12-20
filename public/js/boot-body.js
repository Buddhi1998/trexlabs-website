// Runs right after the loading screen markup, before the app starts. A file, not inline, for the security policy.
      (function () {
        var el = document.getElementById("preload"), seen = false;
        try { seen = sessionStorage.getItem("trex-seen") === "1"; sessionStorage.setItem("trex-seen", "1"); } catch (e) {}
        if (!el) return;
        if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.remove(); return; }
        document.documentElement.classList.add("pl-on");
        var t0 = Date.now(), done = false;
        function hide() {
          if (done) return; done = true;
          var wait = Math.max(0, 750 - (Date.now() - t0));
          setTimeout(function () {
            el.classList.add("out");
            document.documentElement.classList.remove("pl-on");
            setTimeout(function () { el.remove(); }, 900);
          }, wait);
        }
        if (document.readyState === "complete") hide(); else addEventListener("load", hide);
        setTimeout(hide, 1600);
      })();

      // Prebuilt pages: colour the sections for dark/light mode before the first paint (same rule as src/lib/theme.ts).
      (function () { var th = document.documentElement.dataset.theme, prev = null, run = -1;
        document.querySelectorAll("main>section").forEach(function (el) { var o = el.className; el.dataset.orig = o;
          if (el.dataset.fixed) { prev = null; return; } var m = o.match(/\b(dark|light|mist)\b/), t = m ? m[1] : "";
          var base = o.replace(/\b(dark|light|mist|alt)\b/g, "").replace(/\s+/g, " ").trim();
          if (t !== prev) { run++; prev = t; } el.className = (base + " " + (th === "dark" ? (run % 2 ? "dark alt" : "dark") : (run % 2 ? "mist" : "light"))).trim(); });
        var f = document.querySelector("footer.foot"); if (f) f.className = f.className.replace(/\b(dark|light)\b/g, "").trim() + " " + th; })();
