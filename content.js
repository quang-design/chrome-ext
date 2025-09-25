const KEY = "rbOn";

// 1) Add style once
(() => {
  const style = document.createElement("style");
  style.id = "__rb_style";
  style.textContent = `html.__rb_on * { outline: 2px solid red !important; }`;
  document.documentElement.appendChild(style);
})();

// 2) Apply current state on load
chrome.storage.sync.get(KEY, ({ [KEY]: on = false }) => apply(on));

// 3) React to state changes from any tab
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync" || !(KEY in changes)) return;
  apply(changes[KEY].newValue);
});

function apply(on) {
  document.documentElement.classList.toggle("__rb_on", !!on);
}