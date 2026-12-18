/*
 * Disqus comments for Insights.
 * Set DISQUS_SHORTNAME to the site name registered at https://disqus.com/admin/create/
 * Each page marks where comments go with:
 *   <div id="disqus_thread" data-identifier="unique-id"></div>
 */
(function () {
  var DISQUS_SHORTNAME = "https-insights-wenyincheng-org";
  var SITE = "https://insights.wenyincheng.org";

  var box = document.getElementById("disqus_thread");
  if (!box || DISQUS_SHORTNAME === "REPLACE_WITH_SHORTNAME") return;

  var path = window.location.pathname.replace(/index\.html$/, "");
  var identifier = box.getAttribute("data-identifier") || path;

  window.disqus_config = function () {
    this.page.url = SITE + path;
    this.page.identifier = identifier;
  };

  // Load Disqus only when the reader scrolls near the comments.
  function load() {
    if (load.done) return;
    load.done = true;
    var s = document.createElement("script");
    s.src = "https://" + DISQUS_SHORTNAME + ".disqus.com/embed.js";
    s.setAttribute("data-timestamp", String(+new Date()));
    (document.head || document.body).appendChild(s);
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); load(); }
    }, { rootMargin: "400px" });
    io.observe(box);
  } else {
    load();
  }
})();
