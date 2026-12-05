(function () {
  var k = "bh-theme",
    r = document.documentElement,
    t = "dark";
  try {
    var v = localStorage.getItem(k);
    if (v === "light" || v === "dark") t = v;
  } catch (e) {}
  r.setAttribute("data-theme", t);
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("themebtn");
    if (!b) return;
    function paint() {
      var cur = r.getAttribute("data-theme");
      b.setAttribute("aria-pressed", cur === "light" ? "true" : "false");
      b.querySelector("span.t").textContent =
        cur === "light" ? "Dark mode" : "Light mode";
    }
    paint();
    b.addEventListener("click", function () {
      var n = r.getAttribute("data-theme") === "light" ? "dark" : "light";
      r.setAttribute("data-theme", n);
      try {
        localStorage.setItem(k, n);
      } catch (e) {}
      paint();
    });
  });
})();
