// 1) Add CSS once
const style = document.createElement("style");
style.textContent = `
  html.__rb_on *:not(#__rb_toggle, #__rb_toggle *) { outline: 1px solid red !important; }
  #__rb_toggle {
    position: fixed; bottom: 16px; right: 16px; z-index: 2147483647;
    font: 12px/1.2 system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    padding: 8px 10px; border-radius: 999px; border: 0; cursor: pointer;
    background: rgba(0,0,0,.8); color: #fff; box-shadow: 0 4px 12px rgba(0,0,0,.3);
  }
  #__rb_toggle[aria-pressed="true"] { background: rgba(220, 38, 38, .95); }
`;
document.documentElement.appendChild(style);

// 2) Create button
const btn = document.createElement("button");
btn.id = "__rb_toggle";
btn.type = "button";
btn.textContent = "Borders: off";
btn.setAttribute("aria-pressed", "false");
btn.title = "Toggle red borders";

// 3) Toggle handler
btn.addEventListener("click", () => {
    const on = document.documentElement.classList.toggle("__rb_on");
    btn.textContent = on ? "Borders: on" : "Borders: off";
    btn.setAttribute("aria-pressed", on ? "true" : "false");
});

// 4) Add to page
document.documentElement.appendChild(btn);

// 5) Optional: survive SPA route changes by re-appending if removed
const obs = new MutationObserver(() => {
    if (!document.getElementById("__rb_toggle")) {
        document.documentElement.appendChild(btn);
    }
});
obs.observe(document.documentElement, { childList: true, subtree: true });