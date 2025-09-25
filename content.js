// Inject styles once
let styleEl = document.createElement("style");
styleEl.id = "__rb_style";
styleEl.textContent = `
  html.__rb_on * { outline: 2px solid red !important; }
`;
document.documentElement.appendChild(styleEl);

// Toggle handler
function toggleBorders() {
  document.documentElement.classList.toggle("__rb_on");
}

// Listen for background messages
chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type === "RB_TOGGLE") toggleBorders();
});