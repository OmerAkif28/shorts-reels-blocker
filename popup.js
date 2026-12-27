const T = {
  tr: { title: "Shorts ve Reels Engelleyici", yt: "YouTube Shorts’u engelle", ig: "Instagram Reels’i engelle", note: "Değişiklik açık sekmelere hemen uygulanır.", other: "EN" },
  en: { title: "Shorts & Reels Blocker", yt: "Block YouTube Shorts", ig: "Block Instagram Reels", note: "Changes apply to open tabs right away.", other: "TR" }
};
const $ = (id) => document.getElementById(id);
let lang;
function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  $("title").textContent = t.title;
  $("tyt").textContent = t.yt;
  $("tig").textContent = t.ig;
  $("note").textContent = t.note;
  $("lang").textContent = t.other;
}
chrome.storage.local.get(["yt", "ig", "lang"], (s) => {
  lang = s.lang || (navigator.language.startsWith("tr") ? "tr" : "en");
  for (const id of ["yt", "ig"]) {
    $(id).checked = s[id] !== false;
    $(id).onchange = (e) => chrome.storage.local.set({ [id]: e.target.checked });
  }
  render();
});
$("lang").onclick = () => {
  lang = lang === "tr" ? "en" : "tr";
  chrome.storage.local.set({ lang });
  render();
};
