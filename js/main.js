// Theme toggle, footer year, and the whiteboard sketch "drawing itself" when it scrolls into view.
// The initial theme class is set by a small inline script in <head> to avoid a flash.
(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function label() {
    var dark = root.classList.contains("dark");
    toggle.textContent = dark ? "Light" : "Dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }

  if (toggle) {
    label();
    toggle.addEventListener("click", function () {
      var dark = !root.classList.contains("dark");
      root.classList.toggle("dark", dark);
      localStorage.setItem("color-theme", dark ? "dark" : "light");
      label();
    });
  }

  var sketches = Array.prototype.slice.call(document.querySelectorAll(".sketch"));
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("drawn");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    sketches.forEach(function (el) { obs.observe(el); });
  } else {
    sketches.forEach(function (el) { el.classList.add("drawn"); });
  }

  var year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
})();
