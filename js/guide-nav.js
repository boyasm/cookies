// Past-year guide navigation.
// On guideYYYY.html pages, inject a bar at the top:
//   ← previous year   next year →            Jump to this year's box
// so archived pages can move between years without editing their HTML.
// Loaded directly by older guides, and by showcase.js on newer ones.
(function() {
  if (window.__guideNavLoaded) return;
  window.__guideNavLoaded = true;

  var FIRST_YEAR = 2020;
  // Newest archived guide. Years before this always have a next-year link;
  // for this year and later, the next guide is detected automatically on the
  // live site, so bumping this is optional.
  var LATEST_KNOWN_YEAR = 2024;
  var match = window.location.pathname.match(/guide(\d{4})(\.html)?\/?$/);
  if (!match) return;
  var year = parseInt(match[1], 10);

  function link(href, text) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    return a;
  }

  function build() {
    var style = document.createElement("style");
    style.textContent =
      ".guide-nav{position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;" +
      "justify-content:space-between;align-items:center;gap:16px;" +
      "padding:10px 16px;background:#951F15;color:#fff;" +
      "font-family:'Poppins',sans-serif;font-size:0.95rem;line-height:1.4;" +
      "box-shadow:0 2px 6px rgba(0,0,0,0.2)}" +
      ".guide-nav a{color:#fff;white-space:nowrap;text-decoration:none}" +
      ".guide-nav a:hover{color:#fff;text-decoration:underline}" +
      ".guide-nav-years{display:flex;gap:20px}" +
      ".guide-nav-home{font-weight:600;text-align:right}";
    document.head.appendChild(style);

    var nav = document.createElement("nav");
    nav.className = "guide-nav";
    nav.setAttribute("aria-label", "Past years");

    var years = document.createElement("span");
    years.className = "guide-nav-years";
    if (year > FIRST_YEAR) {
      years.appendChild(link("guide" + (year - 1) + ".html", "← " + (year - 1)));
    }

    var home = document.createElement("span");
    home.className = "guide-nav-home";
    home.appendChild(link("index.html", "Jump to this year's box"));

    nav.appendChild(years);
    nav.appendChild(home);
    document.body.insertBefore(nav, document.body.firstChild);
    // The bar is fixed, so push the page down by its height.
    document.body.style.paddingTop = nav.offsetHeight + "px";

    // Link the following year if its guide is known to exist; otherwise check
    // for it. The check needs the page served over http(s), so it is skipped
    // when the file is opened directly from disk.
    var nextHref = "guide" + (year + 1) + ".html";
    if (year < LATEST_KNOWN_YEAR) {
      years.appendChild(link(nextHref, (year + 1) + " \u2192"));
    } else if (window.fetch && /^https?:$/.test(window.location.protocol)) {
      fetch(nextHref, { method: "HEAD" })
        .then(function(res) {
          if (res.ok) years.appendChild(link(nextHref, (year + 1) + " →"));
        })
        .catch(function() {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
