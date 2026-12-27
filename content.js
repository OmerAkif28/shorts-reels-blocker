// No polling and no DOM observers: CSS hides items, JS only reacts to page changes.
(() => {
  const yt = location.hostname.endsWith("youtube.com");
  const key = yt ? "yt" : "ig";
  const blocked = yt ? /^\/shorts(\/|$)/ : /^\/(?:[^/]+\/)?reels?(\/|$)/;
  const root = document.documentElement;
  let on = true, ready = false;

  root.setAttribute("data-srb", key);

  const check = () => {
    if (ready && on && blocked.test(location.pathname)) location.replace("/");
  };
  const apply = (value) => {
    on = value !== false;
    ready = true;
    on ? root.setAttribute("data-srb", key) : root.removeAttribute("data-srb");
    check();
  };

  chrome.storage.local.get(key, (s) => apply(s[key]));
  chrome.storage.onChanged.addListener((c) => { if (c[key]) apply(c[key].newValue); });

  // YouTube and Instagram change pages without reloading
  window.navigation?.addEventListener("currententrychange", check);
  addEventListener("popstate", check);
  addEventListener("yt-navigate-finish", check);
})();
