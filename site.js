(function () {
  var input = document.getElementById("filter");
  var status = document.getElementById("filter-status");
  if (!input || !status) return;
  var entries = Array.prototype.slice.call(document.querySelectorAll(".entry"));
  var groups = Array.prototype.slice.call(document.querySelectorAll(".group"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".group-nav a"));
  var total = document.querySelectorAll("#credits .entry:not(.supplement)").length;

  function apply() {
    var query = input.value.trim().toLowerCase();
    var visible = 0;
    entries.forEach(function (entry) {
      var hay = entry.getAttribute("data-search") || "";
      var show = !query || hay.indexOf(query) !== -1;
      entry.classList.toggle("hidden", !show);
      if (show && !entry.classList.contains("supplement")) visible += 1;
    });
    groups.forEach(function (group) {
      var any = group.querySelector(".entry:not(.hidden)");
      group.classList.toggle("hidden", !any);
    });
    navLinks.forEach(function (link) {
      var id = (link.getAttribute("href") || "").replace("#", "");
      var group = id ? document.getElementById(id) : null;
      var hidden = !!(group && group.classList.contains("hidden"));
      link.classList.toggle("hidden", hidden);
      var badge = link.querySelector("span");
      if (!badge || !group) return;
      var shown = group.querySelectorAll(".entry:not(.hidden)").length;
      badge.textContent = query ? String(shown) : (link.getAttribute("data-total") || String(shown));
    });
    if (!query) {
      status.textContent = total + " Einträge";
    } else {
      status.textContent = visible + " von " + total + " Einträgen";
    }
  }

  input.addEventListener("input", apply);
  apply();
})();
