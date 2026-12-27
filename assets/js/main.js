(function () {
  "use strict";
  var header = document.getElementById("site-header");
  if (header) {
    var lastY = window.scrollY;
    var ticking = false;
    var onScroll = function () {
      var maxY = document.documentElement.scrollHeight - window.innerHeight;
      var y = Math.max(0, Math.min(window.scrollY, maxY));
      if (y > lastY && y > header.offsetHeight) {
        header.classList.add("site-header--hidden");
      } else {
        header.classList.remove("site-header--hidden");
      }
      lastY = y;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true },
    );
  }
  var modeToggle = document.getElementById("mode-toggle");
  var iconDark = document.getElementById("mode-icon-dark");
  var iconLight = document.getElementById("mode-icon-light");
  var root = document.documentElement;
  function applyMode(mode) {
    root.setAttribute("data-mode", mode);
    if (iconDark && iconLight) {
      iconDark.style.display = mode === "dark" ? "" : "none";
      iconLight.style.display = mode === "light" ? "" : "none";
    }
  }
  var osMode = window.matchMedia("(prefers-color-scheme: light)");
  // Set by the inline script in head.html, unless storage is unavailable.
  applyMode(
    root.getAttribute("data-mode") || (osMode.matches ? "light" : "dark"),
  );
  if (modeToggle) {
    modeToggle.addEventListener("click", function () {
      var mode = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
      applyMode(mode);
      try {
        localStorage.setItem(
          "theme",
          JSON.stringify({
            mode: mode,
            osMode: osMode.matches ? "light" : "dark",
          }),
        );
      } catch (e) {}
    });
  }
})();
